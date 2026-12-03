# Planned, expected and actual schedules

Every piece of work Naima tracks, such as a feature, a bug or a todo, can carry three schedules on one time axis. The planned schedule is when it was meant to
start and end. The expected schedule is Naima's forecast of when it will really start and end. The actual schedule is when it really started, paused, stalled
and ended. Side by side they show how far each piece drifted from its plan, which pieces ran into each other, and how far the forecasts can be trusted. The
schedule plugin works this out, and the new interface draws it as a Gantt chart.

## The actual schedule

You never enter the actual schedule. Naima reads it from what the project already records:

- a claim on the piece (`naima open` or `naima claim`) starts the work;
- each step a worker posts (`naima claim --step`) and each commit on the claiming branch is a sign of life;
- when no sign of life comes for the stall window, the work counts as stalled until the next one;
- when the claim goes away before the piece lands, the work is paused until someone claims it again;
- the landing that names the piece ends it, and so does its close when it never landed.

The end is the first landing or close after the last claim. A later landing of the same work, such as its line landing on the trunk, leaves the end where it
was. So does the close that follows a landing. A commit or a step after the end does not reopen the piece. Only a new claim does. These rules are a small state
machine, modelled in mCRL2 and checked before it was coded.

The stall window is the option `stallAfter`, in minutes. By default it is the coordination option `silentAfter`, the silence after which `naima claims` flags a
worker as possibly stuck.

## The planned schedule

A piece gets a plan from the project's pace or by hand:

```sh
naima schedule propose features/export                                   # from the project's pace
naima schedule plan features/export --start 2026-11-04 --end 2026-11-05   # dates given
naima schedule plan features/export --start 2026-11-04T09:00Z --end 2026-11-04T15:00Z --basis "half a day, as the import took"
```

A day given to `--start` means its start, and a day given to `--end` means its end. Each plan records who proposed it (the git user, or the name given with
`--by`) and the role of the checkout it was made in. It is one new file in the tracker's `schedules/` folder, committed like a note. A later plan replaces the
one in force, and the first is kept as the baseline, so the chart can still show the plan as first set.

`propose` places the piece after the expected end of whatever it waits on (the items it is linked `blocked-by`), and gives it the median duration of the ended
pieces of the same kind, or eight hours when none has ended.

## The expected schedule

The forecast moves as work happens. A piece that ended is expected where it actually was. A piece under way is expected to end its kind's pace after it started,
and never before now. A piece not started is expected after what it waits on and after its planned start, for the length of its plan corrected by how plans of
that kind turned out: if features have taken 1.5 times their plan so far, a feature planned for four hours is expected to take six.

Each forecast has a confidence: high, medium, low, or none when no work of that kind has finished. It is the share of past pieces of the same kind that ended
within the tolerance of their plan, lowered while there are few of them. The tolerance is the option `tolerance`, in hours. A kind with fewer than three
finished pieces borrows the figures of all kinds together.

## Drift, overlap and prediction quality

For each piece with a plan, the drift says how late or early it started and ended, in hours, and how many times its planned duration it took. While the piece
runs, the end drift is measured against the expected end and marked provisional.

Two kinds of overlap are reported:

- by dependency: a piece that started while one it waits on had not ended, with how long the two ran together;
- by capacity: a day on which more pieces had work going on than the option `capacity` allows. The day-by-day count is the resource histogram, actual up to
  today and forecast after it, and the days above capacity are over-allocated.

The prediction quality is measured per kind of work and for all kinds together, overall and month by month. It gives how many finished pieces had a plan, the
mean error of their end, the mean error of their duration, and the share that ended within the tolerance.

## Seeing it

```sh
naima view schedule                         # every piece with a plan or a record
naima schedule features/export bugs/crash   # some pieces only
naima schedule --json                       # the data
```

The data has the shape written in `src/plugins/schedule/types.ts`. The new interface reads it as the view `schedule`. The roadmap, goals and features screens
draw the same Gantt component, which shows the three schedules with the drift and overlap worked out from them. The chart only shows: moving a planned bar in
the interface is not part of this plugin.

## Options

Set them with `naima plugin set schedule <option>=<value>`.

| Option       | What it is                                                        | Default                               |
| ------------ | ----------------------------------------------------------------- | ------------------------------------- |
| `stallAfter` | minutes without a sign of life after which work counts as stalled | the coordination option `silentAfter` |
| `tolerance`  | hours within which an end counts as on plan                       | 24                                    |
| `capacity`   | the most pieces of work that run at once                          | the coordination option `maxWorkers`  |
