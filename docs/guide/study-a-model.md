# Study a model in the Models tab

The Models tab of `naima ui` lets you take an mCRL2 model of your project step by step. You play its environment, fire the steps it accepts, go back, branch, and
replay a recorded path or a counterexample. The state you see is the model's own, computed by the code naima-codegen generates from it. In the same tab you can
change the model, check its properties with mCRL2, replay the counterexample of a property that fails, generate its Rust code and run the program built on it, all
without an agent.

## Every model opens

The tab lists every mCRL2 model of the project, grouped by folder, with no setup. A model is a naima-codegen project (a folder with a `codegen.toml`) or a tracked
`.mcrl2` file that is a whole specification, meaning one with an `init`. Opening one gives the usual cards: the path, what happened and what can happen, paths and
bookmarks, the state, the model's files, its properties with Check, and for a naima-codegen project its code with Generate.

A naima-codegen project is stepped through its generated TypeScript, which runs in a frame of its own with no access to the page or the network. A plain
specification is explored by the server with mCRL2 (`naima model-explore`, under `naima run`) and stepped on the states found. Where the model is nondeterministic,
a step leads to every state its label reaches, and the state card shows each value that differs among them.

The properties listed are the `.mcf` files beside the model or in a `properties` folder next to it, and the property items that name the model or its system. A
counterexample found by Check is saved in the model's `paths` folder and replayed.

A model with more than 20,000 states is shown cut to the first 20,000 found, nearest the start first, and the tab says so. **Explore more** explores again to twice
the bound. On a state at the edge, **Explore from here** explores on from that state. Saving the model or generating its code explores it again, and the path you were
on is replayed on the new states.

## The UI tab

A project that uses the UI stance can declare its app's machines in `stance-ui.json`, with paths relative to that file:

```json
"tab": {
  "models": ["../develop/models/ui"],
  "generated": "src/logic/generated",
  "card": { "page": "dist/uicard.html", "build": ["deno", "task", "build"] },
  "app": { "name": "Naima", "machine": "shell", "parts": { "diary": { "name": "The diary", "says": "The story of the project, a day at a time." } } }
}
```

The UI tab then shows the app as one thing. An entry named after it (`app.name`, the project's folder name if left out) opens the machine that routes between the
screens (`app.machine`, `shell` if left out) with the app at full size. Under it are the app's parts, the other naima-codegen projects under those folders, each with
the name and line `app.parts` gives it. A part opens like any model, with one more card: the app itself in the state the machine is in. The card is the page the
project builds for it. That page mounts the app on recorded data and walks the machine along the path from its start, so it shows what the real code does in that
state. Its controls work, and a step taken there is added to the path. If the app asks for a step the model refuses in that state, the card says so above the app until
you dismiss it. The card's page may connect nowhere, so its data is bundled into it. A machine with no generated app code opens without the app.

If the page is not built yet, the card says so and offers **Build**, which runs the build the declaration names as a job of the study. The card **Every state**,
closed at first, draws each state the machine rests in as a small picture of the app, nearest the start first, so that states that look alike, or wrong, can be seen
side by side. A click on a picture goes to that state.

A step the model does not explain with a `%@say` line is named by what offers it in the app, such as "← Home, on the river's own page" instead of `back`, when the
project keeps the stance's registry of transitions. The card's runtime, which walks the app and draws the pictures, is the UI stance's (`src/lib/uicard/`).

## A study of your own

A model can have a declared study: a WebAssembly stepper built from its generated Rust code and, for a picture of it, a view. The declaration sits in comments in an
mCRL2 file next to the model and replaces the model's default study. The same file holds a one-line explanation of each kind of step, which the tab shows with every
step.

```
%@say dispatch(x, n): "run this job" | "A worker is free and {x} is the oldest in the queue: it goes to the worker."
```

An agent writes the stepper's wrapper, the observer and the view, following the workshop's `develop/models-tab.md`. A line that does not match the model is listed
under the study with the reason and not used. To build a study yourself, see [Write a study by hand](write-a-study-by-hand.md), which also lists every key of the
declaration.

## Using the tab

- Open `naima ui`, then **Models**, beside the date on Home or in the menu of Home's list. Pick a study. A one-line note at the top says where to start, with an
  **(i)** for more. Each card says at most one short line in its body: the (i) in its header explains what the card is for
  and how to use it.
- The study fills the window with cards and the page never scrolls. Drag the gap between two cards to give one more room. Drag a card by its title onto another card:
  onto its middle to swap them, onto an edge to place it beside. A card's handle, maximise and close show when the pointer or keyboard focus is on it. A closed card
  waits in the **Layout** menu above the mosaic, which reopens it and resets the layout. Maximise shows a card over the whole mosaic, and Escape restores it. The
  arrangement is kept per study. The arrow keys do all of this too: on a gap they move it, on a card's title they swap it with its neighbour.
- **Timeline**: the states taken on a line, the past fading to the left, the current state as the orange disc, the steps possible now on the right. Click one of those
  to take it, or a past state to go back to it.
- **State machine explored**: every state reached on any road, once each, as a UML state machine diagram. The road you are on is solid, the roads you went back from
  are faded, dashed and drawn below, and the steps possible now are dotted. Click a state to go there. The pin keeps a state from fading and the star bookmarks it.
  Layout, zoom and fit tools appear over the drawing's corner when the pointer or focus is on it.
- **What happened** explains the last step and the model's own replies, and lists your bookmarks. **What may happen now** lists every step the model accepts here.
  **The state** shows every variable of the model as the model has it.
- **The model's view**, when it has one, is one card or several, and fires steps the same way. When it draws a standard diagram, such as a UML sequence diagram, it says
  so and uses that standard's notation.
- **Back** and **Forward**, the chevrons beside the step count on the path card, move along the road. Firing from a past state starts a new road and keeps the old
  one. The card's menu (three dots) holds the rest: **The state seen before** and **The state seen next** move over the states you visited on any road; **Undo the
  last step** removes your last step; **Begin again** starts a new road from the start; with several roads, the menu lists them to switch between. Every road but the
  first has a × at the end of its row. Pointing at the row or reaching it with Tab shows it, and Delete or Backspace on the row removes it, with no question. The first
  road, the study's own path, and your bookmarks stay. A counterexample that a check found is removed the same way and found again by the next check. Steps recorded
  from a real run can be branched from but never undone.
- **Copy the path**, in the same menu, copies the road. **Load a path** takes one back, or a trace from the model checker, one step per line. It loads up to the first step
  the model does not accept, and the tab says which step and why. A path that is already one of your roads is shown on that road, not added again.
- An action you cannot use now is dimmed, and says why when you point at it or reach it with the keyboard.

## A guided tour

A tour explains a project's models one step at a time, on the tab's own cards. It is a file `<name>.tour.json` anywhere in the project: a title, then slides,
each with a title, its text, the study it is about, the cards to show and its beats, one per press of Next, each with the steps it takes and what it says.
The tab lists the project's tours above its models, with **Play**. The bar beside the cards says the slide and its steps, with **Back**, **Next** and **Leave**, and the arrow keys and the space bar move it; the tab opens
each slide's study, walks its path to the slide's state, and lights up in the views what the slide points at. Take a step of your own and the tour waits;
**Return to the tour** puts the tab back where it was. Leaving keeps every road you made. A tour the tab cannot read is listed with what is wrong in it, and a
step the model refuses is said in the bar. The format, with an example, is in the workshop's `develop/models-tab.md`, §16.

## Changing, checking and running the model

Three cards wait in the **Layout** menu: **The model's files**, **Properties** and **Code**.

- **The model's files** lists the study's files: the sources its `% sources` line names, the mCRL2 specification, its own file, the other mCRL2 files, `codegen.toml`, the property formulas and the Rust code.
  Pick one to edit it with highlighting. Press **Save** (Ctrl-S, or Cmd-S on a Mac) and the tab reads the study again. **Revert** goes back to the saved file. Files that
  tools write (generated code, builds, saved paths, and any file whose first lines say it is generated and not to be edited) are not listed.
- **Properties** shows each property as a sentence, then its formula. The sentence is the `says` of the property item that names the file, or else the comment
  at the top of the file; a property with neither is flagged in red. In the formula, actions and values are underlined: point at an action to light its steps in the
  path and in the model's views, and at a value to see which part of the state holds it now.
- On a model the tab explored, every property is evaluated on every state, in the background, as soon as the model opens. Each row says whether the property
  **holds here** or is **violated here**, from the state you stand on, and changes as you step, with no button to press; the path marks in red the states a
  property fails from. Each evaluation is a job: queued, running (with its rounds of iteration), done, stopped or failed. **Start all**, **Stop all** and each
  row's own button start and stop them, one or all, while you keep stepping. An edit of the model marks them stale; a save starts again those that were waiting or
  running. On a space cut at its bound, a verdict that depends on states not explored says **not known here**. A formula the tab cannot evaluate on each state
  (a fixpoint with data parameters, time, a comparison on a value no step carries, a bag) says why, and keeps mCRL2's verdict from the start.
- **Check all** checks each property with mCRL2 from the start, in turn, and a property's own button checks it alone. For a violated property, mCRL2's
  counterexample is saved as a path in the study's `paths` folder, with a first line `% origin:` saying where it comes from, replayed at once on the path card, and
  explained in the property's row: each step with the part of the formula it matches, the step where the property becomes violated, or, for a property that waits
  for something, the loop that never meets it or the dead end. Where the saved path stops short of the failure, the steps the failure takes from there are added
  and marked as such. The path stays in **Paths and bookmarks**.
- **Check from here** on a property's row asks mCRL2, on the server, whether the property holds from the state you stand on (from the start on a study with
  its own stepper): the model is linearised with that state as its start, as **Explore from here** does, and solved on the fly, stopping as soon as the
  verdict is known, which on a large model can be long before the whole game is built. It is a job like the others: queued, solving (with the equations
  generated so far), done, stopped or failed, with **Stop** beside it while it runs; an edit makes its verdict stale and a save runs it again if it was
  running. The row says the verdict with the state it was asked from, and whether you still stand there. **Symbolic** makes these checks use mCRL2's symbolic
  solver, for models whose states are too many to explore one by one.
- **Code** has **Generate Rust**, which runs naima-codegen on the study and then its build command (only the build, on a study with no `codegen.toml` that
  declares one, which each check then runs first too), and **Run the program**, which shows what the program prints as it
  prints it. **Stop** ends a job that runs too long.

Checks, generations and runs work on the files as saved, one at a time. While the editor holds changes or a job runs, they wait, and their buttons say so. The tab's own
model is in the workshop's `develop/models/ui/study/`. Outside the tab, `naima model-check <specification> <property.mcf>... --paths <folder>` runs the same checks, and
`naima model-check-from <specification> --formula <property.mcf> --out <verdict.json> [--from <state.json>] [--solver on-the-fly|full|symbolic]` the check from
a state.
