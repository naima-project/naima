# Metrics and budgets

A [metric](glossary.md#metric) is a name together with a command that measures something: how long the tests take, the test coverage, the number of lint
warnings, the size of a build. Any command that prints a number, or that succeeds or fails, can be a metric. So can a file that a benchmark writes, and the
results of a test suite, which Naima also records test by test.

Naima runs the metrics and prints each number next to the one it is compared to. It records the numbers for each [commit](glossary.md#commit) as evidence, holds
each number to a bound, and draws them as a trend, a table or a chart along the commit timeline. A set of code-quality metrics is built in, so you can
[see how your code's quality moves over time](#see-how-your-codes-quality-moves-over-time) without installing anything. The agents run the commands on this page
for you, unless you want to run them yourself.

For example, say the analysis must still run in under ten minutes. That becomes a metric called `analysis-time`, with the command that runs the analysis and a
budget of 600 seconds. A run that takes longer fails, and a release waits until it passes.

## Declare a metric

Metrics are declared in `naima-tracker/naima-data/naima.json`, under the `metrics` plugin's options. The agent writes this once, and you decide the bounds.

```json
"plugins": {
  "metrics": {
    "options": {
      "metrics": {
        "tests": { "says": "tests that pass", "run": ["deno", "task", "test"], "kind": "number", "pattern": "(\\d+) passed", "atLeast": 197, "ratchet": true },
        "test-time": { "run": ["deno", "task", "test"], "kind": "duration", "unit": "s", "atMost": 120, "tolerance": 15 },
        "lint": { "run": ["deno", "lint"] }
      }
    }
  }
}
```

| Key                                                   | What it is                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `preset`                                              | a ready metric to start from (see [built in](#code-quality-metrics-built-in)). Any other key overrides the preset's.                                                                                                                                                                                                                                                                                             |
| `run`                                                 | the command, as a list: the program first, then its arguments. No shell. `{tmp}` in an argument is a fresh temporary path.                                                                                                                                                                                                                                                                                       |
| `prepare`                                             | a command run first, which must succeed, such as the test run a coverage report reads.                                                                                                                                                                                                                                                                                                                           |
| `silence`                                             | how long `run` and `prepare` may print nothing before they are ended, with every process they started: `"30m"`, `"2h"`. Default `20m`.                                                                                                                                                                                                                                                                           |
| `awaits`                                              | with `file`: how long to wait for the file, and for it to be of the checked commit when it holds a `commit`: the suite that writes it may still be running, as in a checkpoint, where the file may be in the checkout of another run of the same checkpoint, and the wait ends at once, saying which run failed, when every other run of the checkpoint has ended without writing it. `"10m"`. Default: no wait. |
| `platform`                                            | the one system the metric is taken on: `"windows"`, `"linux"` or `"macos"`. Elsewhere `metrics run` leaves it out and says so, and a record without it fails no gate, so run it by name on that system. Default: every system.                                                                                                                                                                                   |
| `measure`                                             | instead of `run`: a code measure Naima takes itself from the files.                                                                                                                                                                                                                                                                                                                                              |
| `suite`, `field`                                      | instead of `run`: a number from a [test suite](#record-the-test-suites-test-by-test)'s run, where `field` is `passed`, `failed`, `skipped`, `total` or `seconds`.                                                                                                                                                                                                                                                |
| `file`                                                | instead of `run`: a file, from the project root, that the number is read from as if a command had printed it. See [benchmarks](#benchmarks-and-profiles-that-write-files).                                                                                                                                                                                                                                       |
| `satisfies`                                           | the [requirements](#performance-requirements-are-metrics-with-budgets) the metric measures, by name.                                                                                                                                                                                                                                                                                                             |
| `language`, `include`, `exclude`                      | for a `measure`: the languages it reads (every programming language by default) and the paths it reads or leaves out, such as `"src"` or `"**/*.test.ts"`.                                                                                                                                                                                                                                                       |
| `statistic`                                           | for function size and complexity: `mean` (default), `median`, `p90`, `max` or `sum`.                                                                                                                                                                                                                                                                                                                             |
| `better`                                              | `higher`, `lower` or `neither`: which way is an improvement. Without it, a budget means lower and a floor higher.                                                                                                                                                                                                                                                                                                |
| `kind`                                                | how the number is read from the run (see below). Default `exit`.                                                                                                                                                                                                                                                                                                                                                 |
| `pattern`                                             | for `number`: a regular expression whose first group is the number. For `count`: the lines to count.                                                                                                                                                                                                                                                                                                             |
| `unit`, `says`                                        | how the number is printed, and what it measures.                                                                                                                                                                                                                                                                                                                                                                 |
| `card`, `group`, `label`, `description`, `references` | how the metrics screen of `naima ui` shows the metric: among the key numbers, under which heading, under which name, with which explanation and links. Every preset brings its own.                                                                                                                                                                                                                              |
| `atMost`                                              | a **budget**: the number may not exceed it.                                                                                                                                                                                                                                                                                                                                                                      |
| `atLeast`                                             | a **floor**: the number may not fall below it.                                                                                                                                                                                                                                                                                                                                                                   |
| `equals`                                              | a **baseline**: the number must equal it.                                                                                                                                                                                                                                                                                                                                                                        |
| `ratchet`                                             | a gain fails until the bound follows it: a budget only goes down, a floor only up.                                                                                                                                                                                                                                                                                                                               |
| `tolerance`                                           | the slack around the bound, for a noisy number such as a duration.                                                                                                                                                                                                                                                                                                                                               |
| `because`                                             | the [item](glossary.md#item) that says why the bound was last loosened. `naima metrics bound` writes it.                                                                                                                                                                                                                                                                                                         |

A metric has at most one bound. A metric without a bound is recorded but not held to anything, except for kind `exit`, which must then equal 0. A metric that
reads a file uses kind `number` unless it says otherwise.

### Kinds

| Kind       | The number                                                                                            |
| ---------- | ----------------------------------------------------------------------------------------------------- |
| `exit`     | the command's exit code: 0 is a pass                                                                  |
| `number`   | the first group of `pattern` in the output; without a pattern, the first number                       |
| `count`    | how many lines of the output match `pattern` (every non-blank line without one): warnings, findings   |
| `duration` | how many seconds the command took                                                                     |
| `json`     | the number at `field`, a dotted path, in the JSON the command prints; a list there counts its entries |

A plugin can add a kind through the `metric-kinds` extension point ([reference](../reference/reference.md)).

Declaring a metric allows Naima to start that metric's program, the first word of `run`, and nothing more ([the permissions](install.md#the-permissions)).
`naima runs` lists every program Naima may start, and why.

## Run them

```sh
naima metrics run              # every metric
naima metrics run tests lint   # some
naima metrics run --record     # and write the numbers as evidence
```

Every number is shown with the last number recorded on an earlier commit of this line of history, and the bound.

```
✓ tests: 201 (was 197, +4; floor 197) — a gain the floor 197 has not followed: raise it — naima metrics bound tests 201
✓ test-time: 96.2 s (was 101.5 s, -5.3; budget 120 s) — within the budget
```

The command exits 1 when any metric fails. A metric fails when it is past its bound, when no number could be read, or, for a ratchet, when it has improved and
its bound has not moved to follow. `--record` writes one file per run in `naima-data/metrics/`, named after the commit it measures, and that file is committed
with the work. If the run measured uncommitted changes, the output and the record say so.

## Move a bound

```sh
naima metrics bound tests 201                                  # tighten: a floor up
naima metrics bound test-time 140 --because bugs/slow-ci       # loosen: needs an item
```

Tightening a bound needs no justification. Loosening it (raising a budget, lowering a floor or moving a baseline) is refused unless `--because` names an item
that explains why. `naima check` reports any `because` that names no existing item.

## Record the test suites, test by test

A test suite is a test command whose results Naima reads one test at a time, such as `deno test`, `node --test`, `bun test`, `pytest` or `cargo test`. The
runner writes a machine-readable report, and Naima reads which tests passed, which failed, how long each took and what each failure said. Suites are declared
under `suites`, next to the metrics.

```json
"plugins": {
  "metrics": {
    "options": {
      "suites": {
        "unit": { "preset": "deno", "inputs": ["src", "test", "deno.json"] },
        "engine": { "preset": "cargo", "inputs": ["src", "tests", "Cargo.toml", "Cargo.lock"] }
      }
    }
  }
}
```

| Key        | What it is                                                                                                                                                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `preset`   | a ready suite (below). Any other key overrides the preset's; a `run` of your own also drops the preset's `prepare` and `report`, so name `report` too when your command writes one.                                            |
| `run`      | the command, as a list: the program first, then its arguments. No shell. `{tmp}` in an argument is a fresh temporary directory, removed after the run.                                                                         |
| `prepare`  | a command run first, which must succeed.                                                                                                                                                                                       |
| `format`   | how the report is read: `junit`, `tap` or `libtest-json`.                                                                                                                                                                      |
| `report`   | the file the runner writes its report to, from the project root or under `{tmp}`. Without it, Naima reads the command's output.                                                                                                |
| `inputs`   | the paths or patterns of the files the tests read, such as `"src"` or `"**/*.py"`. Without it, every file of the working tree outside the tracker counts.                                                                      |
| `silence`  | how long the command may print nothing before it is ended, with every process it started, and the run fails saying so: `"30m"`, `"2h"`. Default `20m`.                                                                         |
| `awaits`   | with `file`: how long to wait for the file, and for it to hold the checked commit when it names one; says every 30 s that it waits. `"10m"`. Default: no wait.                                                                 |
| `platform` | the one system the metric is taken on: `"windows"`, `"linux"` or `"macos"`. Elsewhere `metrics run` leaves it out and says so, and a record without it fails no gate, so run it by name on that system. Default: every system. |
| `says`     | what the suite covers.                                                                                                                                                                                                         |

| Format         | Written by                                                                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `junit`        | JUnit XML: `pytest --junit-xml`, `deno test --reporter=junit`, `node --test-reporter=junit`, `bun test --reporter=junit`, and most CI tools |
| `tap`          | TAP 13 or 14, with indented subtests: `deno test --reporter=tap`, `node --test-reporter=tap`                                                |
| `libtest-json` | Rust's test harness with `-- -Z unstable-options --format json`, which needs the nightly toolchain                                          |

| Preset   | The command                                                                      |
| -------- | -------------------------------------------------------------------------------- |
| `deno`   | `deno test -A --reporter=junit --junit-path={tmp}/report.xml`                    |
| `node`   | `node --test --test-reporter=junit --test-reporter-destination={tmp}/report.xml` |
| `bun`    | `bun test --reporter=junit --reporter-outfile={tmp}/report.xml`                  |
| `pytest` | `pytest -q --junit-xml={tmp}/report.xml`                                         |
| `cargo`  | `cargo +nightly test -- -Z unstable-options --format json --report-time`         |

A plugin can add a format through the `test-formats` extension point ([reference](../reference/reference.md)).

Each suite gives three metrics of its own. For a suite called `unit` they are `unit.passed`, `unit.failed` (which must be 0) and `unit.seconds`. They work like
any other metric. To hold one to a bound, declare it under `metrics` with its suite and field:
`"unit.seconds": { "suite": "unit", "field": "seconds", "atMost": 120 }`.

### Run and record them

`naima metrics run` runs every suite its metrics read, once each, and prints the counts and every failing test before the numbers. `naima metrics run unit` runs
one suite and its metrics.

```
✗ suite unit: 211 passed, 1 failed, 3 skipped, in 48.2 s — run
    ✗ export > keeps the alpha channel (./test/export.test.ts): AssertionError: expected 255, got 0
✓ unit.passed: 211 tests (was 209, +2; no bound) — recorded, no bound
✗ unit.failed: 1 tests (was 0, +1; baseline 0 tests) — differs from the baseline 0
```

With `--record`, each suite's run is also written to `naima-data/test-runs/<suite>/`, in a file named after the commit, with the run's log beside it. The record
keeps every test's name, result, duration and failure message, the commit, and a digest of the files the run read. The project's own path is written as
`<root>`, and machine names, home paths and user names are replaced by placeholders, as in any
[evidence](rules.md#no-machine-names-or-private-infrastructure-in-a-repository).

Record at the end of a phase of work, when a branch lands, and in the release run, never after every edit. While working, `naima metrics run` without `--record`
is enough.

### A run is not repeated when nothing it reads has changed

The digest covers the command, the format, where the report is written, and every input file with its contents. When a recorded run has the same digest, Naima
uses that run and says which one. `naima verify` follows the same rule for a property's runs
([prove and close](prove-and-close.md#properties-proven-by-a-tool)).

So it pays to declare `inputs`: a suite that names the files its tests read is reused across commits that only change other files, such as the documentation.
`--force "<reason>"` runs the suites again anyway, for instance to confirm a failure that comes and goes, and the reason is kept in the record. A run whose
report could not be read is never reused.

### Results land on the test items

A [test item](prove-and-close.md#tests-a-suite-runs) names the tests it covers in `testNames`, separated by commas.

```sh
naima set export-keeps testNames="export > keeps the alpha channel,export > keeps the profile"
naima set export-keeps testSuite=unit     # only if the names should match one suite
```

A name matches a test's whole name, its file and name together (`./test/export.test.ts > export > keeps the alpha channel`), or the end of its name after any
`>` or `::`, so `keeps the alpha channel` and `tests::keeps_alpha` work too. A `*` stands for any text. Groups are part of a test's name: a step inside a Deno
test, a `describe` block, or a Rust module. With pytest a test is matched by its function's name, `test_add` or `*test_add*`, and its file is its module, as
`tests.test_calc`. When a name holds a comma, give the list as JSON: `testNames='["test_add", "test_add_negative"]'`.

When `naima metrics run --record` records a run, every test item whose names match one of its tests gets the result:

- its status becomes `passed` when every matched test that ran passed, and `failed` when one failed;
- the matched results are attached to the item, in a file named in `lastTestRun`;
- `evidenceKind` becomes `observation`, unless it was already stronger;
- `redSeen` is set to the day of the failing run when the item passes after a recorded run in which it failed, which is
  [red, then green](rules.md#a-regression-test-is-seen-red-before-it-is-green).

Skipped tests don't count, and an item whose matched tests were all skipped is left as it was. So is an item that the run already speaks for because it was
reused. `naima check` notes a name that matches no test of the suite's last run, which usually means the test was renamed (`test-suites`).

### A gate that says the tests pass

The `suites` gate holds when the latest record of the current commit names a passing run for every suite, made on that commit or reused because its inputs are
unchanged. It names each run it stands on.

```
suites — Every test suite passes: HOLDS
  ✓ backed by naima-tracker/naima-data/test-runs/unit/3f2a….json: 212 passed, 3 skipped, on 3f2a91c04d1e
```

A release or a milestone that needs the tests to pass checks it with `naima gates suites --check`, so its claim rests on the recorded run and not on a commit
message.

## Performance requirements are metrics with budgets

A requirement about performance (how long something takes, how much memory it uses, how much it handles per second, how big it is) gets a metric with a budget.
The metric names the requirement in `satisfies`.

```json
"startup-time": {
  "run": ["deno", "run", "-A", "bench/startup.ts"], "kind": "duration", "unit": "s",
  "atMost": 2, "tolerance": 0.2, "satisfies": ["startup-under-two-seconds"]
}
```

The requirement is then measured on every recorded run and shown over time. `naima check` notes a requirement whose title or page names a time, a memory, a
throughput or a size ("under 2 seconds", "64 MB") when no metric satisfies it (`performance-requirement-has-metric`). It also notes a metric that satisfies a
requirement without a bound, and fails on a `satisfies` that names no item (`metric-satisfies`).

### Benchmarks and profiles that write files

Benchmarks and profilers usually write their results to a file. A metric with `file` reads the number from that file, and its `prepare` runs the benchmark.

```json
"parse-time": {
  "prepare": ["cargo", "bench", "--bench", "parse"],
  "file": "target/criterion/parse/new/estimates.json", "kind": "json", "field": "mean.point_estimate",
  "unit": "ns", "atMost": 50000, "satisfies": ["parsing-stays-fast"]
}
```

## Code-quality metrics, built in

`naima metrics presets` lists the ready-made metrics with what each measures and which way is better. Declare one by naming its preset, and add a bound or
narrow the files if you like:

```json
"metrics": {
  "complexity-max": { "preset": "code.complexity-max", "atMost": 40 },
  "duplication": { "preset": "code.duplication", "atMost": 3 },
  "coverage": { "preset": "deno.coverage", "atLeast": 80, "ratchet": true }
}
```

The presets cover lines, files, functions, function size, complexity, duplication, TODO markers, dependencies, lint, type errors, test counts, test time and
coverage. A new project already has the `code.*` ones that fit its languages, with no bounds, so quality is recorded from the first commit (`naima init`
declares them, and `naima update` does so once for a project that never declared any). No preset that runs the tests is declared, since each recording would run
the whole suite. To remove them, delete them from `plugins.metrics.options.metrics` and leave it as `{}`: an empty list is never filled again.

Naima measures the `code.*` metrics itself by reading the files, so there is nothing to install. Lines and files work for every language Naima knows. Functions
and complexity are found in TypeScript, JavaScript and Rust by a small estimator: each function's complexity is its decision points (`if`, loops, `case`,
`catch`, `&&`, `||`, `??`, `? :`, and in Rust `match` arms after the first and `?`) plus one. It is an estimate and not a parser, which is good enough to watch
a trend. A plugin can add a function finder for another language (`code-languages`) or a new measure (`code-measures`), as the
[reference](../reference/reference.md) describes.

The `deno.*` and `node.*` metrics run the tool itself. If your project runs its tests differently, for instance with `["deno", "task", "test"]`, change `run` to
match. Metrics that run the same command share one run.

## See how your code's quality moves over time

Every recorded run is a point on the commit timeline. You can read them in the terminal.

```sh
naima metrics trend complexity            # one metric, as a line of text
naima metrics history                     # every metric, one row per commit
naima metrics history --csv > quality.csv # for a spreadsheet; --json for a program
naima metrics plot coverage complexity --out quality.svg   # a chart
naima metrics plot --html --out quality.html               # a chart and a table, for a browser
```

```
complexity (no bound): ▃▄▄▅▃▂  3.12 → 2.98
  3f2a…  2026-09-28  3.12
  9c1b…  2026-09-29  3.2, +0.08
  ...
```

The chart has one panel per metric, with commit dates along the bottom, the value up the side, and the bound as a dashed line. Hovering over a point shows its
commit. `--last 50` keeps only the last fifty recorded commits. Without `--out` the chart is printed, so `> quality.svg` works too. The timeline follows the
history of the current commit, so a record made on another branch shows up once that branch is merged.

A project that has only just declared its metrics has no records yet. `naima metrics backfill` measures past commits and records each one:

```sh
naima metrics backfill                    # the last 30 commits of the main line
naima metrics backfill --last 50 --every 5
```

Backfilling never touches your files. The `code.*` metrics read each past commit straight from git, and metrics that run a command run it in a temporary copy of
the repository, which is removed at the end. A commit that is already recorded is skipped. A project with a git submodule is measured at the submodule commit
that each past commit records. If that submodule was never fetched, or lacks the commit, that commit counts as having no files, and Naima says so once.

You can also ask an agent: "plot coverage and complexity over the last 50 commits". It backfills what is missing, writes the chart and shows it to you.

## Beside the work

`naima summary` has a metrics section, and `naima board` and `naima queue` show it at the bottom. For each metric it gives the last number, the one before,
whether that is better or worse, the bound and a small trend.

```
── metrics
  ✓ complexity      2.98 (was 3.2, better; no bound)  ▃▄▄▅▃▂
  ✗ coverage        78.1 % (was 81.4 %, worse; floor 80 %)  ▅▆▇▆▃
```

## As a gate

The `metrics` [gate](glossary.md#gate) holds when, in the latest record of the current commit, every metric is within its bound. `naima gates metrics --check`
is therefore the release condition "no number got worse". When it fails, it says which number failed and by how much.

```
metrics — The project's metrics: BLOCKED by 0
  ✗ coverage: 78.1 %, past the floor 80
```

Run `naima metrics run --record` first, so that there is a record for the commit. The gate names the record it read. The `suites` gate does the same for the
test suites ([above](#a-gate-that-says-the-tests-pass)).
