# Write a study by hand

A study is what lets the Models tab open an mCRL2 model: a stepper that runs the model, a declaration that names it and, for a picture, an observer and a view.
[Study a model in the Models tab](study-a-model.md) shows how to use one. This page builds one yourself, with no agent, following a small example that ships with
Naima in [`study-example/`](study-example/README.md). Each step names the example's files so you can read them side by side.

The example is a mutual exclusion lock. Three clients share one lock. An idle client asks for it, the lock grants it to the client that has waited longest once it is
free, and the holder lets it go when done. In the tab you play the clients and the lock answers.

You need the mCRL2 toolset at the version `codegen.toml` names, naima-codegen, Rust with the `wasm32-unknown-unknown` target
(`rustup target add wasm32-unknown-unknown`), and Deno.

## 1. Write the model in naima-codegen's form

naima-codegen generates code only from one linear process called `Core`. Every summand has a condition, exactly one action and a recursive call saying which parameters
change. A tag line goes before each summand: `%@input` for what the environment says to the model, and `%@order <level>` for what the model decides itself. Every action
of `Core` starts with `c_`.

Here is the lock, from `model/core.mcrl2`:

```
sort Client = struct c1 | c2 | c3;              % the clients
sort Phase = struct IDLE | WAITING | HOLDING;   % where a client stands

act  c_ask, c_release: Client;                  % inputs, from the clients
     c_grant: Client;                           % the lock's own output

% phase: each client's phase; queue: the clients waiting, the longest first;
% free: nobody holds the lock
proc Core(phase: Client -> Phase, queue: List(Client), free: Bool) =
% ---- inputs: the clients
%@input
    sum c: Client . (phase(c) == IDLE) ->
      c_ask(c) . Core(phase = phase[c -> WAITING], queue = queue <| c)
%@input
  + sum c: Client . (phase(c) == HOLDING) ->
      c_release(c) . Core(phase = phase[c -> IDLE], free = true)

% ---- outputs: the lock's decision
%@order 1
  + sum c: Client . (free && queue != [] && c == head(queue)) ->
      c_grant(c) . Core(phase = phase[c -> HOLDING], queue = tail(queue), free = false)

%@observers
  + delta;
```

The output names its client through the condition `c == head(queue)`, so the generated code never has to choose. When a model leaves a choice open, the policy says how
the code takes it. The lock leaves none, so its `model/policy.toml` only lists the outputs by priority:

```toml
order = ["c_grant"]
```

The rest of the model folder holds what naima-codegen reads besides `core.mcrl2`. `codegen-init.mcrl2` gives the initial state. `env.mcrl2` is the environment, the
clients, written freely with `e_` actions and composed with `Core` so that `c_ask | e_ask` becomes the action `ask`. `instances/three.mcrl2` is the instance the checks
run on, and `observers.mcrl2` states invariants, such as that no two clients hold the lock at once.

`codegen.toml` lists each parameter of `Core` with its role and each action with its kind:

```toml
[project]
backends = ["rust"]
rust_crate = "lock"

# phase is a function over an enumeration (Client), so its role is a table.
[[parameter]]
name = "phase"
role = "table"
```

The full rules of the form are in naima-codegen's `docs/spec.md`, sections 3.5 to 3.7.

## 2. Generate the Rust code

From the example folder:

```sh
naima-codegen generate --project .
naima-codegen check-refinement --project .
```

The first command writes `generated/`, including the Rust crate `generated/rust/lock/`. Never edit what it writes; change the model and generate again. The second checks
that the generated code stays inside the model and that the invariants hold. For the lock it reports that every check holds.

The crate gives you a `State` with `new` and `step`, the events (`Event::Ask(Client)`), the outputs (`Action::Grant(Client)`) and the state's fields. After each input it
takes its own outputs until nothing is left, so one input and its replies are one step.

## 3. Wrap it in the stepper interface

The tab does not know your model. It talks to a WebAssembly module that exports functions with fixed names, the stepper interface, version 1. The wrapper in
`stepper/src/lib.rs` implements them on the generated crate and decides nothing about the lock.

A function that answers writes JSON into one output buffer and returns 1 on success, 0 otherwise. The host reads the buffer with `naima_out_ptr` and `naima_out_len`. To pass
an argument, it gets a buffer from `naima_alloc(len)`, writes into it, and returns it with `naima_free(ptr, len)`.

- `naima_abi()` returns 1, the interface version.
- `naima_describe()` answers the inputs, outputs, environment actions, configuration and the state's parameters with their sorts. The lock has no configuration or
  environment action such as time, so those lists are empty.
- `naima_init(ptr, len)` makes the initial state from the configuration, a JSON object. It answers `{"ok":true,"outputs":[…]}` with the outputs taken at once.
- `naima_step(ptr, len, dry)` takes an input given by its label, such as `ask(c1)`. With `dry` set it works on a copy, which is how the tab asks whether a step is allowed.
  It answers the labels of the outputs, or `{"ok":false,"refused":true,"why":"…"}` when the guards say no. `refused` is false when the step failed for another reason, such as
  a label that does not parse.
- `naima_state()` answers the state as JSON.
- `naima_candidates()` answers the inputs worth trying now. The tab dry-runs each, and the ones that pass are the steps it offers.
- `naima_save()`, `naima_load(h)` and `naima_drop(h)` keep a copy of the state under a handle, make it current again, and let it go, so the tab can move along a path
  without replaying it.

Labels are written as mCRL2 writes the actions of the composed system, `ask(c1)` and `grant(c3)`, not `c_ask`, so a trace from the model checker reads like a path in the tab.
`naima_step` in the example's `lib.rs` is the model for all of these.

The state is one JSON object with one member per parameter of `Core`. A value is written according to its sort. A `Bool` is `true` or `false`, a number is a
number, a list is an array, and a value of a structured sort is a string, written as mCRL2 prints it (`"c1"`, `"HOLDING"`). A function such as
`phase: Client -> Phase` is its default and the keys whose value differs from it. After `ask(c1)`, `ask(c3)` and `ask(c2)` the lock's state is

```json
{ "phase": { "default": "IDLE", "at": { "c1": "HOLDING", "c2": "WAITING", "c3": "WAITING" } }, "queue": ["c3", "c2"], "free": false }
```

Candidates matter when inputs carry data from an unbounded sort, since the tab cannot try every value. The stepper then proposes the values the guards could plausibly accept,
such as each id that exists now. The lock has three clients and two inputs, so it proposes all six labels:

```rust
#[unsafe(no_mangle)]
pub extern "C" fn naima_candidates() -> i32 {
    let mut labels = Vec::new();
    for c in ["c1", "c2", "c3"] {
        labels.push(format!("ask({c})"));
        labels.push(format!("release({c})"));
    }
    answer(json_array(&labels), true)
}
```

`stepper/Cargo.toml` depends on the generated crate by path, builds a `cdylib` (the .wasm) and an `rlib` (for tests), and declares its own `[workspace]` so no enclosing Cargo
workspace claims it. The tests at the end of `lib.rs` run with `cargo test --manifest-path stepper/Cargo.toml`.

## 4. Build stepper.wasm

```sh
cargo build --manifest-path stepper/Cargo.toml --release --target wasm32-unknown-unknown --lib
cp stepper/target/wasm32-unknown-unknown/release/lock_stepper.wasm build/stepper.wasm
```

The tab instantiates the module with no imports, so it can compute and nothing else. A module that imports anything is refused. Plain Rust with the standard library builds
this way.

## 5. Declare the study

The declaration sits in comments in an mCRL2 file next to the model, so it travels with the model. The example's `study.mcrl2` holds only comments:

```
%@ui begin
% title     A lock shared by three clients
% says      Be the clients: ask for the lock and let it go, and watch who gets it and how long the others wait.
% model     model/core.mcrl2
% stepper   build/stepper.wasm
% observer  build/observer.js
% view      build/view.js
% diagrams  uml-state-machine: each client's phase, idle, waiting or holding; uml-sequence: the clients and the lock, each step a message
% paths      paths
% properties properties
% system     generated/model/systems/small-refined.mcrl2
% build      sh build.sh
% build-windows build.cmd
% run        cargo run --quiet --manifest-path driver/Cargo.toml
%@ui end
```

Each line between the markers is `% <key> <value>`.

- `title` and `says` are what the study's card in the Models tab shows.
- `model` names the model, only to show it.
- `stepper` is the module of step 4. It is required.
- `observer` and `view` are the modules of steps 6 and 7. Without them the tab still shows the state, the steps and the path.
- `config` gives the stepper's configuration as `name=value` pairs separated by spaces, such as `w=2 r=4`. Missing ones take the stepper's defaults. The lock has none.
- `diagrams` names the standard diagrams the view draws (step 8).
- `preview` is the picture of the study's card in the Models tab: one of the view's `parts` by its id, such as `% preview chor`, which the view draws
  at the model's first state, or a picture file in the study's folder (`.svg`, `.png`, `.jpg` or `.webp`), such as `% preview preview.svg`. Without it the card
  draws the first states Naima explored, as a small graph. A value that names neither is a problem of the study.
- `properties` is a folder of `.mcf` files, each a modal mu-calculus formula, and `paths` the folder where counterexamples and recorded paths are saved.
- `system` is the mCRL2 specification the properties are checked on. For a naima-codegen model it is one of the systems it generates, which the tab generates again before
  each check, so the check sees the model as you saved it.
- `build` builds the study again after a generation (the stepper and the view), and `run` runs its program. `build-windows` and `run-windows`, when given, replace them on
  Windows. The commands run in the study's folder. In a folder with no `codegen.toml`, the build is the generation: **Generate** runs it alone, and each check runs it
  first, so a study whose specification is generated from a source in another language is checked on that source as saved. The tab's editor leaves out any file
  whose first five lines say `generated` and then `do not edit`, such as `% Generated by gen.ts from s.src; do not edit.`: the build writes it again.
- `sources` names the files the build generates the rest from, separated by spaces, such as `% sources s.src`. The editor lists them first, whatever their kind, and
  saves them. Like every path, they stay inside the declaring file's folder.

Paths are relative to the declaring file and must stay inside its folder. A block with an unknown key, no `stepper`, or a path that leaves the folder is listed with the
reason and not opened. The tab finds every `.mcrl2` file that git tracks and that holds a `%@ui begin` line, so add the file to git before you look for it. Checking from
the tab needs the `verifier-mcrl2` plugin on in `naima.json` and the mCRL2 tools (`naima tools install mcrl2`). Generating needs naima-codegen on your `PATH`, or named by
`NAIMA_CODEGEN`.

The same file explains each kind of step, one `%@say` line per kind:

```
%@say ask(c): "ask for the lock" | "{c} asks for the lock. If the lock is free and nobody waits, {c} gets it at once; otherwise it joins the end of the queue."
%@say release(c): "let the lock go" | "{c} lets the lock go. The lock is free again, and the client that has waited longest gets it."
%@say grant(c): "the lock is granted" | "The lock is free and {c} has waited longest: {c} now holds it."
```

The head is an action and its arguments. An argument is either a variable, which takes the step's value at that position, or a value the step must carry, such as `c1` or
`true`. A line with no parentheses matches the action whatever its arguments. The phrase before `|` is a few words for lists and the timeline, and the explanation after it
is shown with the step. `{c}` is replaced by the value bound to `c`, as mCRL2 writes it. A step takes the first line, in file order, whose head matches it, so put a line
about one client before the general one:

```
%@say ask(c1): "the first client asks" | "c1 asks for the lock."
%@say ask(c): "ask for the lock" | "{c} asks for the lock."
```

## 6. Write the observer

The observer is what the view remembers about the path, such as how long each client has waited. It is a module with two functions. `init` makes the memory from the
configuration and the initial state. `on` takes the memory and one entry of the path (the input, the outputs it caused, the state before and after, and whether it was
recorded from a real run) and returns the next memory.

`on` must be pure: it reads only its arguments, returns a new memory and keeps nothing between calls. Then the memory at any point of the path is the same however it is
computed, so the tab can keep copies along the path and fold from the nearest one when you move back and forth. The memory must be plain data that `structuredClone` copies.

`view/src/observer.svelte.ts` is the example. The lock counts time in steps, one path entry being one step. A model with time of its own has an environment action such as
`tick`, and its observer counts those.

## 7. Write the view

The view is a Svelte component, `View.svelte`, mounted by `view.ts`, which exports `mount(target, host)` and returns `{ destroy }`. It runs in a sandboxed frame and sees only
what the host gives it.

- `host.data` is the latest data, or null before the first. It holds `state`, `allowed` (the inputs allowed now, each with its label, action, arguments, explanation and the
  outputs it would cause), `memory` (the observer's), `current` (whether that memory is for the place you stand), `last` (the entry that led here), and `position`, `length`
  and `real`.
- `host.subscribe(fn)` calls `fn` with each new data. Keep it in the component's own `$state`.
- `host.fire(label)` takes a step. The tab checks it like any other, so a refused step changes nothing and the answer says why.
- `host.can(label)` dry-runs any input without taking it.
- `host.say(label)` gives the `%@say` phrase and explanation of a label.

The view never sees the path or the stepper. What it must remember across a move of the cursor belongs in the observer's memory. A hover or a selection is its own.

The example's `View.svelte` subscribes to the data and disables a button the model does not allow:

```svelte
<button disabled={!allowed(`ask(${c})`)} title={host.say(`ask(${c})`)?.text} onclick={() => fire(`ask(${c})`)}>ask</button>
```

The frame receives Naima's design tokens as CSS custom properties, such as `--color-accent`, `--color-text`, `--color-text-muted`, `--color-border-strong`, `--color-danger`
and `--font-family-body`. They follow the light and dark themes.

The tab's own widgets are a library your view can import as `@naima/study/…`: `Mosaic.svelte` (cards tiling the window; a view declared in parts needs no layout of its
own), `Graph.svelte` (a graph laid out by itself), `Timeline.svelte` and `Sequence.svelte` (a UML sequence diagram), and `Info.svelte`, the explanation behind an (i) button. They are the UI stance's widgets, shipped at
`naima-tracker/naima/src/plugins/verifier-mcrl2/widgets/study/` in your project. The build finds them through the `@naima/study` alias in `view/vite.config.ts`, which also injects the styles into `view.js` and shares one copy of `svelte`. The example lives
inside Naima, so its alias points four folders up; in your project, point it at the Naima you use.

`view/vite.config.ts` builds `src/view.ts` and `src/observer.svelte.ts` as two ES modules into `../build/`, with what they share in `shared.js`.

## 7a. Explain the view to the person using it

A view is read by someone who does not know the model. Each part says in plain words what it is and what is happening now, so the person is never left guessing whether
something is stuck. Follow these rules whoever writes the view.

1. Open every part with at most one short line, in the model's own vocabulary and not in mCRL2's. Put what the part shows and what the person does with it behind an
   `Info` beside the part's title: `<Info label="About the hubs">…</Info>`, imported as `import Info from "@naima/study/Info.svelte"`. It is a small (i) button
   that shows its text under it and hides it again, with a click, Enter or Space; Escape or a press outside hides it. It takes the frame's theme variables, so it
   follows light and dark.
2. Under it, say what is happening now, computed from the state, one line per thing that matters: what is waiting, on whom, and what the person can do. When the model
   waits for the person, name the steps that move it on. When nothing can happen, say why.
3. Explain every status the part draws, the first time it can appear and in the legend. In the scheduler, "in the store?" is a question the store has not answered yet,
   "restoring" is a value coming back from the store, and "computing" is a kernel on a worker.
4. Say why things appear and disappear. A new line, node or state is never silent: the situation line says what made it.
5. Put each action where the thing it acts on is drawn, labelled in words, and only when the model accepts it.
6. Use the widget set for every control (`Action`, `Segmented`, the graph's toolbar), each with a hint and, when disabled, a reason.
7. Fit the card: controls never leave it, and only what cannot fit scrolls inside it.
8. Describe the state: give each parameter of the process a comment beside it, or a `%@state <name>: "<what it is>"` line in the study's file. The tab shows them in its
   state card.

The scheduler's view (in VoxLogicA, `model/frames/study/view/src/View.svelte`) does all of this; its `INTRO` table and `situation` function are the place to
start reading.

## 7b. Words and a view for a model without a stepper

A model with no generated code opens in a default study: the tab explores its states and you walk through them. Such a model can still say what it is and what a state
means, and can have a view. Put a `%@ui` block in its `.mcrl2` file (or in the `core.mcrl2` of a naima-codegen project) and leave out `stepper`. These keys are read:

- `title` and `says` as for any study.
- `model` names the model the words are for, when the block is in a file of its own. The model must be a whole specification, and the block's file then holds the `%@say`,
  `%@state` and `%@situation` lines too.
- `intro` is two or three sentences shown as the study's opening line. A person closes it, and it comes back from the row above the cards. The key may be repeated, and the
  lines join.
- `observer`, `view`, `parts`, `preview` and `diagrams` as in steps 5 and 6, with paths relative to the model file's folder. The observer folds the steps the default study takes. Each
  step carries its label as mCRL2 prints it (`ask(c1)`), its action and its arguments, and state values are what mCRL2 prints, such as `true`, `[c1, c2]` or `{m1}`. A plain
  model has only inputs, so an entry has no outputs.

Situation lines say what the state reached means, in the same file:

```
%@situation phase = filed: "The item is filed. Next comes the fix."
%@situation queue != [] and free = true: "{queue} wait for a lock nobody holds."
%@situation after cut: "A candidate was cut from the branch."
```

The text before the colon is a condition whose clauses are joined by `and`. `name = value` and `name != value` compare a parameter with the value as the state shows it, `name has
value` asks whether a list or set holds an element, and `after action` holds just after a step of that action. A name in braces in the text shows that parameter's value. Every
line whose condition holds is shown at the top of the card What happened, in the file's order.

## 8. Name the diagrams you draw

When a view draws what a reader knows as a standard diagram, call it by its name and draw the notation as the standard defines it, so that anyone who knows UML or BPMN reads
it without a legend. A UML state machine has rounded states, a filled dot for the initial state and open arrowheads. A sequence diagram has one lifeline per participant and
messages from top to bottom. A picture that is no standard is a directed graph, and naming it so keeps it from being mistaken for one.

The lock's view draws two. Each client is a UML state machine, idle, waiting and holding, with the state it is in now highlighted:

```svelte
<Graph label="the state machine of client {c}" notation="uml-state-machine" autofit nodes={machine(c)} edges={EDGES} />
```

The conversation is a UML sequence diagram, one lifeline per client and one for the lock, each step a message:

```svelte
<Sequence label="the clients and the lock, each step a message" {lifelines} messages={memory?.messages ?? []} />
```

Declare what you draw in the `%@ui` block, each name followed by what it maps, separated by semicolons, as the `diagrams` line in step 5 does. The names Naima knows are
`uml-state-machine`, `uml-sequence`, `uml-communication`, `uml-activity`, `uml-timing`, `bpmn-process` and `directed-graph`.

## 9. Build it and open it

`build.sh` (or `build.cmd` on Windows) runs every step above from the model. It finds naima-codegen as `NAIMA_CODEGEN`, or as `naima-codegen` on your `PATH`.

```sh
sh build.sh
```

It writes `build/stepper.wasm`, `build/view.js`, `build/observer.js` and `build/shared.js`. The first view build downloads the view's npm packages into `view/node_modules/`.

Run `naima ui`, choose Models from Home's list and pick the study. Ask for the lock as `c1`, then as `c3` and `c2`, then let `c1` release it. `c3` gets it, because it asked first.

## 10. Check it

When the study opens, the tab checks the declaration against the stepper's description. Each `%@say` line must name an action among the inputs, outputs or environment actions
with the right number of arguments, every `{var}` must be a variable of its head, and every value must parse. Each name under `diagrams` must be one Naima knows. A line that
fails is listed with the study's problems and the reason, and is not used; the rest of the study opens. Read that list after every change to the model or to `study.mcrl2`.

The stepper has its own tests, `cargo test --manifest-path stepper/Cargo.toml`. To see that the module imports nothing, load it in Node and print `WebAssembly.Module.imports`
of it. For the example the list is empty.
