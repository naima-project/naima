# Long work: run it, wait for it, clean up after it

Some work outlasts a conversation with an agent, such as a benchmark, a batch of model-checking jobs or a build that takes an hour. Naima starts that work,
keeps it within limits, tells you how far along it is and removes what it leaves behind. The agents run the commands below for you, and you can run them
yourself.

## Start a run

```sh
naima run bench --budget-time 2h --budget-disk 20G --creates /tmp/bench-stores -- 'deno task bench > results.csv'
```

- `bench` is the run's name: lowercase letters, digits, `.`, `_`, `-`.
- `--budget-time` is how long the run may last. It is required. When the time is up, the command and everything it started are ended.
- `--budget-disk` goes with `--creates`. What the run creates (stores, temporary folders) may not grow past this size, or the run is ended. The declared paths
  are also what `naima run clean` removes. Naima refuses a path that is your repository, a folder above it, your home folder, or a folder holding a file that
  git tracks.
- After `--` comes the command. A single argument is a command line for the shell, so pipes and `>` work. Several arguments are a program and its arguments, run
  exactly as given.

The command runs detached, in the folder you start it from and with your environment, so closing the session does not stop it. The variables the launcher sets
for Naima alone are left out, so a Naima the command starts behaves as if you had started it from your shell. Its output goes to a log. `naima run` returns once
it has seen the command running. If the command never starts, because the program does not exist or the host cannot be reached, it says why and exits 1 within
seconds.

## Say how far it is

Long work has to report its progress, because that is [a rule](rules.md#long-work-reports-its-progress-or-says-why-it-cannot-and-what-it-reports-instead). The
command appends one line at a time to the file named by `$NAIMA_RUN_PROGRESS`, and only the last line counts. A JSON object is read field by field, and every
field is optional.

```sh
echo '{"stage":"render","done":12,"total":40,"unit":"frames"}' >> "$NAIMA_RUN_PROGRESS"
```

- `stage` is what the command is doing now. `done`, `total` and `unit` say how much is done, out of how much, counted in what.
- `estimate`, set to `true`, says the total is only a guess. It is shown with a `~`, as `12/~40 frames (~30%) · ETA ~14s`, and when the work goes past it the
  total grows instead of passing 100%.
- `note` is for anything else worth saying.
- `overall` takes `{ "done", "total", "unit" }` for the larger piece of work the stage belongs to, such as scenes around frames.

Any other line is shown as it is. Naima works out the rate and, when the total is known, the time left: `render: 12/40 frames (30%) · 2/s · ETA 14s`.
`naima verify`, `naima metrics run` and `naima tools install` write these lines themselves inside `naima run`, and print them on the terminal otherwise. The
mCRL2 tools never say how many states there will be, so `naima verify` keeps the count each step ended on. The next run of the same property, model and options
shows that count as an estimated total.

A command that cannot say how far along it is, such as a solver that prints nothing while it works, is started with the reason and with `--stale`, how long it
can normally stay silent:

```sh
naima run solve --budget-time 12h --stale 15m --no-progress "the solver prints nothing until it ends" -- ./solve.sh
```

`naima run` refuses `--no-progress` without `--stale`, because only whoever starts the command knows how long its silence is normal. A run that reports progress
keeps the one-minute default. It is shown with its elapsed time, the last line of its log and the reason.

## Wait for it, see it, stop it

```sh
naima wait bench --timeout 50s    # blocks until it ends, or 50 seconds pass; asked again until it ends
naima run list                    # every run: state, time and disk against the budgets, progress
naima run status bench --tail 50  # one run, with the end of its log
naima run stop bench              # end it now
```

While it waits, `naima wait` prints how long the run has been going and its progress, at once and then every 30 seconds (`--report`). When the run ends, it
prints how it ended (succeeded, failed with its exit code, killed by a budget, or stopped) with the end of its log, and exits 0 only if the run succeeded. If
the run is still going at the timeout, it says so and exits 1, so waiting again is a deliberate choice. A run whose command has not been seen alive after 10
seconds ends the wait with "has not started", and a run that should report progress and has written none after 10 seconds is said to show no progress.

A foreground command never gets a tool timeout over 60 seconds. A command that may last longer goes through `naima run` and is waited on with `naima wait` in
turns of less than a minute. For a tool that has hooks, `naima update` installs a hook that refuses other long shell calls, with the reason, and `naima check`
fails (`foreground-timeouts`) on any found in the agents' transcripts since the last session note.

Naima watches every run, and `naima wait`, `naima run list` and `naima claims` show what it finds:

- A **STUCK** run is still running but has written neither a log line nor a progress line for its `--stale` window (one minute by default). `naima wait` stops
  waiting and says so, so you can look at the log and decide whether to stop it.
- A run is **not advancing** when its log keeps growing but its progress has not moved for the same window. That is a warning only. A run started with
  `--no-progress` is never "not advancing", only stuck when its log goes quiet.
- A **CRASHED** run is one whose supervisor is gone without recording how the run ended, because it was killed or the machine restarted. Naima sees this within
  seconds and never shows such a run as running.

## When a long run is due

Some work is too long for any landing, such as all the properties of a large model or a benchmark that takes a night. Naima never starts it on its own, because
a run nobody watches competes with everything else on the machine ([the rule](rules.md#nothing-runs-unattended)). It tells you when such a run is due, and you
decide when it starts.

The full suite, every gate a release gate waits for, is a long run named `full-suite` without any setup. Other long runs are declared once in `naima.json`, each
with its command, its time budget and what makes it due:

```json
"long-work": { "options": { "longRuns": {
  "full-suite": { "fullSuite": true, "within": "7d", "budgetTime": "8h", "host": "lab",
    "command": "naima verify --all && naima metrics run --record" },
  "lift-model": { "model": "models/lift.mcrl2", "budgetTime": "2d",
    "command": "naima verify --all", "noProgress": "the solver reports nothing" } } } }
```

A long run is due when something it covers is no longer current, or when it has not succeeded within `within`, counted from the start of its last successful run
here. What it covers is a property whose model changed since its last run, a property never verified, or a test suite with no recorded run of the current
commit. `fullSuite` covers every gate of the full suite, `gates` the gates you name, `model` every property verified on that model, and `items` the items you
name. A property whose current run refutes it does not make a run due, since running it again gives the same answer. A run already going is not due either.

`naima hello` and `naima summary` say each due run in one line:

```text
Long run lift-model is due: not current: properties/doors-close. Ask the owner before starting it: naima run lift-model.
```

`naima run due` files each due run as a todo, linked to the items it covers that are not current. It files one todo per run, so running it again adds nothing,
and it marks the todo done once the run is current again. When you say yes, the agent starts the run by its name, `naima run lift-model`. That is an ordinary
run with the budgets the declaration gives it. A finished record of the same name is cleaned first, and Naima remembers when a run succeeded even after its
record is cleaned.

## Clean up

```sh
naima run clean bench
```

This removes the paths the run declared with `--creates`, and then the run's record. It refuses while the run is still going, and never removes a file that git
tracks.

## On another machine

Declare another machine once, in `naima.json`:

```json
"long-work": { "options": { "hosts": {
  "lab": { "ssh": "me@lab.example.org", "dir": "/home/me/project" } } } }
```

`naima.json` is committed, so the machine's address ends up in the repository. To keep a private machine out of it, declare the host in `hosts.json` in your own
Naima config folder: `~/.config/naima/hosts.json` (or under `$XDG_CONFIG_HOME`), `%APPDATA%\naima\hosts.json` on Windows. That folder also holds the
[private word list](rules.md#no-machine-names-or-private-infrastructure-in-a-repository). The file holds the same object as the `hosts` option. Its hosts are
added to the committed ones, and a host declared in both is taken from the private file. Each machine it names also counts as a private word, so a tracker write
that mentions it is refused.

```json
{ "lab": { "ssh": "me@lab.example.org", "dir": "/home/me/project" } }
```

Then `naima run bench --host lab --budget-time 6h -- 'deno task bench'` runs the work on that machine, using the copy of Naima it already has for the project,
and `wait`, `run list`, `run status`, `run stop` and `run clean` ask it over ssh. A run there must not change any file the repository tracks. If it does, the
run is reported as failed and the report names the files. If the run cannot start there, `naima run` says so with the host's own line, such as
`could not start: spawn echo ENOENT`, and records nothing here. (On Windows `echo` is built into cmd and is no program. A command given as one quoted string is
run by the shell, which knows it.) If the host's Naima has no `run` command, `naima run` says the host needs the long-work plugin.

`--budget-disk` and `--creates` work there as here, in the host's checkout. A run started on the machine itself, from a session there, has no record here, so
give `naima wait bench --host lab --timeout 1h` the host. If the host does not know the run, `wait` says so and exits 1 at once. A run started from here with
`--host` is found without it.

A property is not verified with `naima run --host`, since `naima verify` writes the property's item. Use `naima verify <property> --host lab`: the commit this
checkout is at is sent to the host, the verifier runs in a checkout of it made there, and the run is attached here
([proving a property on another machine](prove-and-close.md#properties-proven-by-a-tool)).

Naima quotes what it sends for the shell the machine's ssh server uses, a POSIX shell unless you say otherwise. The ssh server that comes with Windows uses cmd,
so for a Windows machine add `"shell": "cmd"`:

```json
"long-work": { "options": { "hosts": {
  "win": { "ssh": "me@win.example.org", "dir": "D:\\work\\project", "shell": "cmd" } } } }
```

## Where the records are

Each run has a folder `naima-tracker/.runs/<name>/` with what was asked for (`run.json`), the state (`status.json`), the `log` and the `progress`. The folder
tells git to ignore it, so none of it is committed.

Everything above works on macOS, Linux and Windows. On Windows a run is ended with `taskkill`, and the supervisor starts through WMI, so a run started from an
ssh session keeps going after the session ends. Agents must use these commands ([the rule](rules.md#long-work-goes-through-naima-run-and-naima-wait)), and
report progress ([the rule](rules.md#long-work-reports-its-progress-or-says-why-it-cannot-and-what-it-reports-instead)).
