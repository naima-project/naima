# The Naima window

`naima ui` opens a window onto the project. It starts a small web server on your own machine, on a free port it picks each time, and shows the page in your
system's own webview: WebKit on macOS, WebKitGTK on Linux, WebView2 on Windows. Nothing is built or installed. The webview library's small native part is
fetched once into Deno's cache the first time. Closing the window leaves the server running, and Ctrl-C in the terminal stops it.

```sh
naima ui                     # a window of the system's webview on the project (the desktop app, when it is installed)
naima ui --browser           # the default browser instead
naima ui --no-open           # print the address, with its token, and serve until Ctrl-C
naima ui --install-desktop   # build the desktop app and install it, on macOS
```

Ask your agent "open Naima's dashboard", or type `naima ui`. `naima hello` does not open it, but its greeting says that `naima ui` does. To open the window at
every session start, run `naima plugin set ui atStart=true` for one project, or put `{"atStart": true}` in `ui.json` in your Naima config folder
(`~/.config/naima/` on macOS and Linux) for all projects. It then opens in the background and the greeting gives the address. It stays closed on CI, when
`NAIMA_NO_UI` or `NAIMA_DATA` is set, and in any worktree other than the main checkout, so agents never open one. `{"atStart": false}` in `ui.json` keeps it
closed everywhere.

When no window can be opened, `naima ui` opens your default browser and says why. On Linux the window needs WebKitGTK, which most desktops have. On an older
system such as Ubuntu 20.04 or 22.04, Naima uses its own GTK 3 builds, and if none runs it tries Chrome, Chromium, Edge or Brave in app mode before the browser.
A machine with no display, such as a server reached with ssh, has no window to open. Use the ssh steps below.

### The desktop app

On macOS, `naima ui --install-desktop` builds the desktop app on your machine and installs it as `Naima.app` in the Applications folder of your home folder,
which needs no administrator. It needs Rust (from [rustup.rs](https://rustup.rs)). The first build takes some minutes and reports its progress. Later builds
compile only what changed, and the build's output is in `build.log` in `~/Library/Caches/naima/desktop`. Run the command again after updating Naima to install
the app that goes with it.

When the app is installed, `naima ui` opens it on the project, or brings its window to the front if one is already open. `open -a Naima --args <project folder>`
opens it on a project from the Finder's side. Started from the Dock or the Finder with no project named, the app shows a chooser instead: the projects
Naima knows on this computer, the most recently opened first, and a field for the folder of any other project. Choosing one opens it in the window. If the
project cannot be opened, the chooser says why and you can choose again.

Each project has a window of its own. Its title is the project's name, and its icon in the Dock or taskbar carries a round badge with the project's initial on
a colour taken from the name. On macOS the window has no separate title bar: the close, minimise and zoom buttons sit at the left end of the window's top row,
and you drag the window by any empty part of that row. Cmd+R on macOS, or Ctrl+R or F5 elsewhere, reloads the page. The address holds the state of the window, so a reload brings you back
to the same place.

### Testing the window while it is being changed

`naima ui --watch` is for whoever changes the interface. The window reloads by itself each time the interface is rebuilt (`deno task ui build` in the workshop
rewrites `ui/dist`), keeps the screen and the scroll place, and says "Updated" for a moment. With the desktop app installed, `--watch` opens the app on the
Naima that runs the command instead of the one the project pins, so a branch that has not landed shows in it. With `--browser` or `--no-open`, or without the
app, it serves the page in the browser and tells it to reload.

### What agents use

An agent reaches Naima through two MCP servers. `naima ui --mcp` (named `naima-ui` in an agent's client) is the window as a person uses it. The agent shows you a
place, reads what the window shows, takes its picture and moves the window's state through the same steps your clicks use. `naima ui --mcp-tracker` (named
`naima-tracker`) never touches the window. It reads the items, gates, lines, history, work and metrics from the project and runs the window's short list of
actions. [Showing the owner](../agents/showing-the-owner.md) lists which tool is on which server and how to add them.

## The token in the address

The address `naima ui` opens looks like `http://127.0.0.1:53817/?token=9f3c…`. The long string at the end is the token. `naima ui` makes a new one at random
every time it starts, and the server answers only requests that carry it. The first page stores it in a cookie, so only the first address needs it. When you
stop and start `naima ui` again, you get a new port and a new token, and the old address stops working.

The server listens only on the loopback interface, 127.0.0.1, so no other computer can reach it. Other programs on your own machine could, and so could a web page
open in another tab of your browser. Without the token, any of them could read your project and run the window's actions. The token stops them. Actions have a
second guard: the server runs one only when the request comes from the window's own page.

The token does not protect against someone who can see the address. It is printed in your terminal and kept in the browser's history, so treat it like a password
while the run lasts. The desktop app needs no token. It talks to its own copy of Naima through standard input and output, so there is no port to reach.

Pages that a plugin shows in a tab run in a sandbox with no access to the window, its data or its token.

## Using the window from another machine, over ssh

When the project is on another machine that you reach with ssh, run `naima ui` there and look at the window in the browser in front of you. ssh carries your
browser's requests to the server.

1. On the other machine, in the project's folder, start the server without opening a browser:

   ```sh
   naima ui --no-open
   ```

   It prints a line such as `naima ui: serving http://127.0.0.1:53817/?token=9f3c… — open it in a browser; Ctrl-C stops it`. Note the port, 53817 here, and leave
   it running.

2. On your own machine, in another terminal, forward the same port to it:

   ```sh
   ssh -N -L 53817:127.0.0.1:53817 <user>@<host>
   ```

   `-L` connects port 53817 on your machine to port 53817 on the other machine's loopback interface, and `-N` tells ssh not to open a shell. Leave it running too.

3. Open the printed address, token included, in your browser.

The port changes with every run, so forward it again whenever you restart `naima ui`. If the port is already in use on your machine, forward another one, for
instance `-L 8080:127.0.0.1:53817`, and change only the port in the address. The token stays the same. Do not add `-g` to the ssh command, since that would open
the forwarded port to your network. When you are done, press Ctrl-C in both terminals.

## What the window shows

The window opens on the rail, a thin band at the top with the newest stretch of the project's metro map and what is still ahead. Under it are the screens: Home,
Waiting,
Bugs, Features, Tests, Properties, History, Metrics and Models. Find (`/`) opens every other view. On the screens with a list only the list scrolls, and what stands above it stays in view. In a window too low for that the whole
screen scrolls.

The top of the window is one row: the name naima (a click goes Home), the project and where its data stands, the tabs of the screens, then Back, Forward and
the theme. On a narrow window the tabs move to a row of their own, which scrolls sideways. Each screen starts with one more row: its title with a short line
on what it is for, the day at the end, and the rest of the explanation behind an (i).

### One window for each project

A Naima works only on its own project, so the name at the top opens nothing. To see another project, run `naima ui` in its folder: it opens in a window of its
own.

### The rail

Closed, the rail is the metro map drawn small, over the newest 24 commits. Main and the open lines are drawn in their colours, with the robots on the worker
branches and you on your line. Past the last commit, main and every line go on dashed, with a tick for each goal and each step of a goal still open. Point at the
rail, reach it with Tab or press "Open the map" to open it over the page as the whole map.

Only goals are drawn ahead. A gate is a goal when it has a version, a due date or steps, or when it is ordered with other gates. A gate with none of these is
not drawn.

On the open map, main runs across the middle and every open line above it. Other branches run on lanes of their own. Each robot has a badge for its status:
a gear while it works, a flask while it tests, a question mark when it waits for an answer, a pause when it is idle or silent, and a check when it is done and
waits to land. The people of the project stand on the map under their own names, and a small pin marks the commit that the main checkout and each worktree stand on.

You can name a commit with `naima name-stop <commit> "<name>"`, or in the window: choose a commit with the map open, type a name in the field under the map and press
Name. The name appears under its station. Names are kept in the tracker's `stops/` folder, one file per commit.

Choosing a commit shows every screen as the project was at that commit. Choosing a mark ahead shows that goal, step or landing on Home. The left and right arrow keys
step from commit to commit. Escape, or the "Back to live" button beside the moment, returns to Live.

The window the timeline shows is also the time filter. Zoom in or move it, and the screens show only the days it covers. History says which ones, for example
"Showing Mon 3 – Sun 9 Nov", with an All time button beside it.

### Search and filter

Waiting, Bugs, Features, Tests, Properties, History, Metrics and Models have the same bar over their entries. The search narrows them as you type. The Filter button, or the key `f`,
opens a menu of what the screen can be filtered by, such as status, goal, agent or date. Type in the menu to find a value directly, for example the name of a goal.
Each value says how many entries have it. Dates are picked as a period (today, the last 7, 30 or 90 days) or on a small calendar, where the first press starts the
span and the second ends it.

Each choice shows as a chip beside the button. Click the chip to change it or its cross to take it off, and Clear takes everything off. The end of the bar says how
many entries are shown of how many. Bugs and Features also have their order there, and History saves what it shows as a CSV file.

The tables of Workers, Triage and the other pages have a search and an Adjust button, which holds their grouping, sort, columns and filters.

The window remembers the choice of a screen, and for most screens the address carries it too, as in `#bugs?q=slow&cat=now`, so a link opens the screen filtered the
same way. An agent sets the same choice through the `naima-ui` server.

### Lists, links and the item drawer

Bugs and Features open on one sentence, such as how many bugs are to fix now, and the list under it. A feature built and not yet landed on the main line is listed
as built and waiting to land, as a fixed bug is. Features lists every feature, open, shipped or withdrawn, under the name of its release, with No release for those on no
release gate, and Open, Asked and Built each list the features they count.

A click on a row of Waiting, Bugs, Features, Tests or Properties unfolds the item under it, and its arrow turns: what it is about, its history, its release and
dates, and what you can do with it. A second click or Escape folds it. "Open page" shows the item alone, and Back returns to the list where you left it.
Elsewhere a row opens its item in a drawer on the right, with "Open its page" at the top. Every item has the address `#item/<type>/<slug>`. A release or goal named in a row opens the Plan with What's left on that goal
unfolded. A worker holding an item opens Workers. An item named by its reference in a note, such as `bugs/<slug>`, opens in the drawer.

### Bringing anything to the chat

Anything in the window can be brought to the chat you have with your agent: an item, a count such as the bugs waiting for you, a goal, a day, the diary, a study
on Models, or a few words you selected. Right-click it (on a touch screen press and hold, from the keyboard use the menu key). A strip at the foot of the window
says what will be brought, for example "Bring to the chat: the item bugs/login-fails", and its button sends it. The message says what the thing is, its reference,
the screen you were on and a short text, so the agent need not ask which one you meant.

The strip then says how it went. "Sent to the chat" means your chat session took the message, and "In the chat" means the agent has it. When no chat session is
listening, which is the case when your chat is the Claude desktop app, the window copies the message and the strip says "Copied — paste it in your chat". It offers
the same copy when the agent has not taken the message within about five seconds.

The message travels through Claude Code's channels. They work in Claude Code's terminal app, not yet in the desktop app. While channels are a research preview, a
channel that is not on Anthropic's list is turned on for one session at its start. Start Claude Code in the project's folder with the name its MCP settings give
`naima ui --mcp` (often `naima` or `naima-ui`):

```sh
claude --dangerously-load-development-channels server:naima
```

Claude Code asks you once to confirm. A session started without the flag still works, and the window offers the copy.

### Days, on the left of every screen

The Days button at the top left opens a time panel down the left side. It is a table of contents of the project's time for the screen you are on, drawn as a metro
line with a station for each day, newest first, and the moments of note under each day. On Home and the Diary they are the diary's moments. On Bugs they are the bugs
filed and fixed that day, and on Metrics the recorded runs. At the top is Now, and under it each helper at work as a small robot, with what it works on and whether
it is working, asking you, idle or done. A click on a robot lists what it holds on the goal open there, or opens its lane on Workers.

Click a station to go there. "See it then", beside a day, shows the project as it was at the end of that day, and "Back to now" returns. Expand turns the panel into a
vertical metro map with one colour for each line of work, and Collapse goes back to the list. The panel follows the time filter.

### Home

Home fits one screen and shows three things.

**The main goal.** Its name, how much is done, the day it is expected and the day it is due, and how many days late it is when it is. A click on the name opens Goal
progress at that goal. There every goal, development line and milestone says where it stands, and "Set as main goal" chooses which one Home follows. The choice is
kept for the project in this browser.

**The timeline.** One line covers the next three months from today, with a mark for each goal or release at its expected day, or at its due day when it has no
forecast. The main goal is filled in and a late one is red. A click on a mark opens the goal. "2 later" at the end of the line opens the goals that fall after it.

**What waits for you.** The top of the Waiting tab's list, as many rows as fit; the box scrolls to the rest. A click on a row goes to the Waiting tab with that
entry open, and the box's heading goes to the whole list.

### Waiting

Waiting lists everything that needs you, in order of priority: what to decide, what to look at (an approval, a test only you can make, an agent gone quiet), then the newly filed items to triage. In each part the longest waiting comes first. At the top are how many entries wait, how many items they hold up and how
long the oldest has waited. A row unfolds with why it waits and "Bring it to the chat", which hands it to your agent. A question also has Decide, which opens it
with the choices written on its page. An item to triage unfolds with its decision: Accept, Decline, Merge or Snooze.

**Triage.** Triage, which Find opens, shows the newly filed items one at a time, oldest first. The first one takes one decision: the key a accepts it into the goal or release shown
(with the priority next), d declines it with a reason, m merges it into another item and s snoozes it until a day, a week away unless you pick another. Decline, merge and
snooze open a small form under the row, which Enter sends and Escape gives up. Each decision is a change of the tracker made in your name: accepting is `naima triage set <item>
gate=<gate> priority=next`, declining and merging close the item as won't fix (a merge names the item it went into), and snoozing sets `snoozedUntil`, the day the item is in
the queue again. An agent triages through the UI's MCP tools with the same transitions of the machine `triage`: `accept`, `decline`, `merge` and `snooze`, or the
steps `askDecline`, `askMerge`, `askSnooze`, `commit` and `cancel`. `naima view queue` lists the queue in a terminal.

### An item's actions

Under an item of the tracker is a row of actions. On the pages of Bugs, Features and Tests an action the item does not allow is
greyed, and pointing at it says why. The page that Home and History open shows only what can be done.

- **It passes** and **It fails** record the result of a check only you can make.
- **Start** puts it on the queue the coordinator starts first (`naima start`).
- **Move** puts it on another open goal or release.
- **Decide** or **Approve** settles the open question, or confirms a proposed requirement.
- **Comment** adds a note in your name.
- **Won't fix** asks why, then closes it (`naima close --wont-fix`).

Each change runs as a command in your name, and the row says how it ended.

The Home tab takes you back to Home from every screen, and so do the key H and pressing Escape twice.

### Plan

The Plan draws every goal with a date or a forecast on one time axis. A goal has one expected date, the same on Home, the Plan and in What's left, with how sure it is: "Expected Fri 4 Dec,
85 % sure by Mon 14 Dec". The date is the day by which half of many replays of the last four weeks' pace would have finished what is left, and the second day is when most would have.
"How this date is worked out" says so in What's left.

A click on a goal unfolds What's left under the chart. It opens with a summary of how many items are left, still to do, held by an agent, and done but waiting for their proof, then one row for each
kind of item. Every number links to the list it counts. Under the summary are the items that matter first, each group shown only when it has items: what only you can do or prove, what was marked
fixed but fails its proof, what agents hold, what is urgent, and what an agent could do that no agent holds yet. Then comes the chain of items waiting on each other that decides the date. The List
button shows every item left.

### The calm pages

The top bar is one row. The project stands at its start as a tile with its initial and its name; a dot on the tile says its data is live, and a chip after the name appears only on another line or branch or on a past day. It opens nothing. The pages are one segmented control in the middle, centred on the window, with the page shown raised; below 840 px it scrolls sideways. At the end are Find (⌘K or Ctrl K), Back, Forward and the theme. The theme is light until you choose dark or the system's own. Home, Waiting, Bugs, Features, Tests, Properties, History, Metrics and Models have a fixed tab each, on every page. A press on the tab of the page shown goes back to its start. The pages keep their own
addresses (`#waiting`, `#bugs`, `#failed_tests`, `#metrics`, `#diary`). An agent shows one by name, for example `show` with the screen `metrics`. Every screen speaks for itself with scarce text: no
heading is a question, a heading is a short noun, help sits behind an (i), and outside what the project holds (titles, counts, verdicts, dates) a screen at rest
shows at most 25 words. Bugs and Tests open with their key numbers; History opens with its switch of what to show. Only what waits for you is orange. The list under them is the same list as everywhere else.

- Bugs lists every bug by where it stands: what needs you, what to fix now, next, not sorted yet and later, then what is fixed and waiting to land or proven.
- Tests lists every test, failing, waiting for you, passed or withdrawn, and the properties that fail, under the name of its release: the most failing first, the
  releases reached after the others, the newest first, and No release for the tests on no release gate. Failing and Passing each list the tests they count,
  and Holding links to Properties. A test opened from the list says since when it fails and when it last passed.
- History is the project's journal, newest first, a day to a heading and each moment one line: its hour, its mark and its text. A decision
  taken with you says With you, and an item finished says Finished, in green, and opens the item's page. A switch at the top
  shows All, only what was decided With you or only what was Finished, each of the two with how many there are. Each day ends with one
  quiet line, such as "and 7 routine changes", that unfolds in place to say what they were: the items filed, what was set aside, the
  work landed, and the items finished past the first five of the day.
- Metrics is the metrics page, described next.
- Properties, the fourth tab under Work beside Bugs, Features and Failed tests (`#properties`), answers what the project claims and what
  proves it. Holding, Failing and Not yet verified are counted at the top. A property holds when every check of it holds,
  fails when one fails, and is not yet verified otherwise; a check is a test or a properties item that verifies it, and its method is the
  verifier that runs it, or its type. The list goes release by release, the most failing first; a row shows its verdict and a small mark for each
  method. "Verified by" filters the list by one method, and the address keeps the choice (`#properties?method=mcrl2`). A
  property opens as a page in the centre, as a bug does, and is a page to read, with no cards. Under its title, its verdict is one line
  with the method and the day of its last check. The row of actions follows: Check again, which runs `naima verify` on the checks Naima can
  run, shows its progress, and reads the verdicts again when it ends (a check that needs hands, a test a person runs, is named, never
  run), Open in Models, and Comment. Then what the property means (its `says`, and its own comment folded to one line) and its run,
  drawn by the view the property names in its `runView`: `sequence`, a sequence chart where each step is a message from its first
  argument to the first member of its set (`{x}`) or to its second argument; `steps`, the steps numbered; or `none`. A property that
  names none shows its steps when a run is recorded or it fails, and nothing otherwise. Only a counterexample the verifier recorded is
  drawn, and when the view asks for a run and none was kept, the page says "No run recorded". The formula comes next, folded: laid out
  a conjunct to a block and highlighted, the part the failing run's last step names marked, with its recorded glosses, its file, its
  model, its last run, Open in Models and Copy the formula. At the foot, in two columns, its checks by method, when other items verify
  it, and the related properties (those it is linked to and those on the same model), then its history and details. A property is what
  the project wants to know, and a formula is one way of checking it, so Specs has no Properties tab of its own.

  The page can be explained, by a person with the marks beside the verdict, the run and the formula, and by an agent with the same
  transitions of the machine `propertyGuide` in the `naima-ui` server (`explain`, `showRun`, `next`, `previous`, `showFormula`, `rest`).
  Everything said comes from the property's recorded facts alone: its verdict, its sentence, the formula's parts, the runs the verifier
  kept and the model it constrains. Each answer lists the facts it rests on. A run that was not recorded is never shown or described,
  and a step the run does not have is never said. Walking the run marks each step on the page, and the last one points at the part of
  the formula it names.

### Formal models and UI design

Two more pages show the project's stances, each opened from Find (`/`).

Formal models lists every machine the project models in mCRL2, with how many of its properties are proven, owed or refuted and, where a run recorded it, how many states it has. A click on a machine
opens what it models and what it leaves out, and each property in the sentence its author recorded with `naima explain`. "Draw it and step through it" opens the machine in Specs, Models.

UI design shows how the app is built: the UI stance and the commit it is pinned at, its mood board, its tokens, the two rules the look is held to, the widgets, and the stance's checks as they last ran.

### Metrics

Metrics shows the project's [metrics](metrics-and-budgets.md) at the moment the window shows, as one table with a line for each metric. Beside the title it says whether every
target is met and how many metrics got worse since the first day the table shows, and under it how old the numbers are and how many changes to the code came after them. Record
metrics runs `naima metrics run --record` on the commit checked out, under `naima run` with a budget of two hours.

The metrics stand in four groups: tests, code size, code quality, process and UI. A declaration chooses its group with `"group"`. Each line shows the metric's value now, its change
since the day at the top of the column, its history in a frame with its highest and lowest value, its target and a verdict. A metric with a budget or a floor is on target or misses
it. One that has a better way to go is better, worse or steady. The others, such as the lines of code, get no verdict. A group of more than twelve metrics starts folded and still
shows those that miss their target. The search keeps the lines that have the words typed.

A click on a line unfolds the metric under it, with one large chart in the metric's own unit and a faint band where its bound is not met. Clicking a point selects its commit, so the
whole window shows that moment, and opens the record of the run that measured it under the chart: the value, whether it kept its bound, when it was recorded and how it was taken.
"How it is measured" says what the metric means, how it is taken, its bound and its further reading. The range picks every commit or the last 500 or 100. A second click on
the line folds it.

The screen names a metric by its `"label"`, or else by its declared name written as words.

The views of the earlier window are tabs: the summary, the gates, what is next, the claims, the boards, the session notes and each item with its evidence. Each view shows the same data as the matching command's `--json`.

## Tabs from plugins

Beside the screens are the tabs that the project's plugins add, with subtabs when they have some. The UI stance, for instance, adds a Design tab with a subtab for each step of its design method.
The stance finds the design record through `design` in the app's `stance-ui.json` (the stance's README says how).

Tabs wait behind More, which lists every tab with what it shows. A tab opens from More or from another tab, never straight from a screen. A tab keeps the moment the window shows, and Live stays one step away.

A tab shows either data, which the window draws with its own components, or a page of its own that runs in a sandboxed frame cut off from the window. How a plugin adds a tab is in
[the plugin contract](../reference/plugin-contract.md#tabs-of-the-window).

## Live, and the past

The window follows the project as it changes. Naima looks at it every second: a new commit, a branch or tag that moved, a file of the tracker written. When something changed and has settled, the window
reads its data again while it shows Live. While it shows a commit of the past, nothing moves until you go back to Live. New cards, rows and stations fade in, and what went away fades out.

What the window last read is kept in Naima's folder inside the project's git directory (or the folder `NAIMA_VIEW_CACHE` names), so a reopened window draws at once and then shows what changed
meanwhile. Any view can also be read as a commit had it, by hash or by a name git knows such as `HEAD~3`. A commit no local branch reaches is refused with a plain message.

A worker's status on the rail comes from the records Naima keeps of its branch, never from the words of its step. While the branch holds a claim, the first of these that applies is its status:

- **question**: a discussion on one of its items is still open;
- **testing**: a run started from its worktree is still going;
- **idle**: no record for longer than the coordination option `silentAfter` since its last sign of life;
- **working**: otherwise.

With no live claim, a branch that has commits its base lacks is **done, waiting to land**.

## Actions

The window can run a few naima commands for you: `decide`, `note`, `gate step` (closing a step, not adding or removing one), `claim`, `release`, `name-stop`, and `meeting take`, `meeting raise` and
`meeting date`. Each runs as a run of `naima run` exactly as if you typed it, on the data the window shows, so every rule and check applies. None rewrites history. Another page in your browser cannot
run one.

## How it is built

The interface is a Svelte app that ships with Naima, already built, so it needs no npm package and no network. It is built with the [UI stance](stances.md), and everything it reads and does goes through
the stance's bridge, which is a set of commands of Naima's own. Its logic is generated from a model written in mCRL2 and checked with its properties. The Inter typeface comes with it under the SIL Open
Font License. The interface's state machines are studied in the UI tab of the workshop ([studying a model](study-a-model.md#the-ui-tab)), which `/#explorer` opens.
