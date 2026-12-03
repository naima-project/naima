// A Windows job object that holds a run's whole tree: every process the command starts, at any depth, belongs to it
// from the moment it is created, and all of them end when the job is closed. Windows has no process group: a tree ended
// through its root (taskkill /T) misses a process whose parent has already gone, so what a hung test leaves behind
// outlived its run. The job is held by a small PowerShell process of its own, created with the "kill on close" limit; the
// supervisor assigns the command to it as it starts and ends the holder when the run ends, which ends everything in the job.
// Of the core it imports nothing: the supervisor is started on its own.

import { type ChildProcess, spawn, spawnSync } from "node:child_process"
import { Buffer } from "node:buffer"

/** The holder's program: makes the job, then assigns each process id read from its input, with what is below it, until the input closes. */
export const JOB_HOLDER_SCRIPT = `
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public static class NaimaJob {
  [DllImport("kernel32.dll", CharSet = CharSet.Unicode)] static extern IntPtr CreateJobObject(IntPtr attributes, string name);
  [DllImport("kernel32.dll")] static extern bool SetInformationJobObject(IntPtr job, int kind, IntPtr info, uint length);
  [DllImport("kernel32.dll")] static extern bool AssignProcessToJobObject(IntPtr job, IntPtr process);
  static IntPtr job;
  public static void Make() {
    job = CreateJobObject(IntPtr.Zero, null);
    if (job == IntPtr.Zero) throw new Exception("no job");
    int size = IntPtr.Size == 8 ? 144 : 112;
    IntPtr info = Marshal.AllocHGlobal(size);
    for (int i = 0; i < size; i++) Marshal.WriteByte(info, i, 0);
    Marshal.WriteInt32(info, 16, 0x2000);
    if (!SetInformationJobObject(job, 9, info, (uint)size)) throw new Exception("no limit");
  }
  public static bool Assign(IntPtr process) { return AssignProcessToJobObject(job, process); }
}
"@
[NaimaJob]::Make()
function Below($root) {
  $all = Get-CimInstance Win32_Process
  $found = @($root)
  for ($i = 0; $i -lt $found.Count; $i++) {
    foreach ($p in $all) { if ($p.ParentProcessId -eq $found[$i] -and $found -notcontains [int]$p.ProcessId) { $found += [int]$p.ProcessId } }
  }
  $found
}
[Console]::Out.WriteLine('ready'); [Console]::Out.Flush()
while ($true) {
  $line = [Console]::In.ReadLine()
  if ($null -eq $line) { break }
  if ($line -notmatch '^\\d+$') { continue }
  $root = [int]$line
  $ok = $false
  try { $ok = [NaimaJob]::Assign([System.Diagnostics.Process]::GetProcessById($root).Handle) } catch {}
  foreach ($id in (Below $root)) {
    if ($id -ne $root) { try { [void][NaimaJob]::Assign([System.Diagnostics.Process]::GetProcessById($id).Handle) } catch {} }
  }
  [Console]::Out.WriteLine($(if ($ok) { 'assigned' } else { 'refused' })); [Console]::Out.Flush()
}
`

/** A job being held: assign a process to it; close it to end everything in it. */
export interface Job {
  /** Put the process, and what is below it now, in the job; whether the process itself went in. */
  assign(pid: number): Promise<boolean>
  /** End the job: every process in it ends. Safe to call again. */
  close(): void
}

const encoded = (script: string): string => Buffer.from(script, "utf16le").toString("base64")

/**
 * Start the holder and wait until its job exists: null when it cannot be made (no PowerShell, the type did not compile,
 * no answer within `waitMs`), in which case the run is ended through its root alone.
 */
export function startJob(waitMs: number = 30_000, program: string = "powershell.exe"): Promise<Job | null> {
  return new Promise((resolve) => {
    let holder: ChildProcess
    try {
      holder = spawn(program, ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded(JOB_HOLDER_SCRIPT)], {
        stdio: ["pipe", "pipe", "ignore"],
        windowsHide: true,
      })
    } catch {
      return resolve(null)
    }
    let said = ""
    let ready = false
    const waiting: Array<(ok: boolean) => void> = []
    const closed = (): void => {
      for (const w of waiting.splice(0)) w(false)
      if (!ready) done(null)
    }
    holder.on("error", closed)
    holder.on("exit", closed)
    holder.stdin?.on("error", () => {})
    holder.stdout?.on("data", (chunk: Buffer) => {
      said += String(chunk)
      for (let nl = said.indexOf("\n"); nl >= 0; nl = said.indexOf("\n")) {
        const line = said.slice(0, nl).trim()
        said = said.slice(nl + 1)
        if (line === "ready") {
          ready = true
          done(job)
        } else if (line === "assigned" || line === "refused") waiting.shift()?.(line === "assigned")
      }
    })
    let finished = false
    const done = (j: Job | null): void => {
      if (finished) return
      finished = true
      clearTimeout(timer)
      resolve(j)
    }
    const timer = setTimeout(() => {
      if (!ready) {
        end()
        done(null)
      }
    }, waitMs)
    const end = (): void => {
      if (holder.pid === undefined) return
      spawnSync("taskkill", ["/pid", String(holder.pid), "/F"], { stdio: "ignore", windowsHide: true })
    }
    const job: Job = {
      assign: (pid) =>
        new Promise((answer) => {
          if (holder.exitCode !== null || !holder.stdin?.writable) return answer(false)
          waiting.push(answer)
          holder.stdin.write(`${pid}\n`)
          setTimeout(() => answer(false), 20_000).unref()
        }),
      close: end,
    }
  })
}
