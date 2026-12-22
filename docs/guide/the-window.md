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
Diary, Bugs, Features, Failed tests and Metrics, then More, which lists the views that plugins add. The strip with the project and the moment stays in view while a
screen scrolls.

The top of the window is one row: the name naima (a click goes Home), the project and where its data stands, the tabs of the screens, then Back, Forward and
the theme. On a narrow window the tabs move to a row of their own, which scrolls sideways. Each screen starts with one more row: its title with a short line
on what it is for, the day at the end, and the rest of the explanation behind an (i).

### Switching project

Click the project's name at the top to see the projects you opened recently, newest first, and pick one. The same window then shows that project. The list is
`projects.json` in your standard config folder: `~/Library/Application Support/Naima` on macOS, `%APPDATA%\Naima` on Windows, and `$XDG_CONFIG_HOME/naima` (or
`~/.config/naima`) on Linux. A project whose folder is gone is dropped.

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

The window the timeline shows is also the time filter. Zoom in or move it, and the screens show only the days it covers. The Diary says which ones, for example
"Showing Mon 3 – Sun 9 Nov", with an All time button beside it.

### Adjust, the one filter

Every list has an Adjust button beside its search, under a quiet line that says what the list shows, for example "12 of 87 · to fix now · grouped by category · as
listed". Adjust opens one sheet with the grouping, the sort, the columns and the filters. A filter is a value that entries differ by, such as the kind of item, its
state, its priority, its goal, who holds it or a tag, with how many entries it would keep. Filters also cover days: when an entry was filed or closed, and the time
window (any time, or the last 7, 30 or 90 days). Clear filters removes every choice except the time window, which belongs to the timeline.

Each screen keeps its own search and filters, and the window remembers them. The address carries them too, as in `#bugs?gate=Release%202&priority=now&q=slow`, so a
link opens the screen filtered the same way. An agent sets the same choice through the `naima-ui` server.

### Lists, links and the item drawer

Bugs and Features open on one sentence, such as how many bugs are to fix now, and the list under it. A feature built and not yet landed on the main line is listed
as built and waiting to land, as a fixed bug is. Features lists every feature, open, shipped or withdrawn, in a card a release, with No release for those on no
release gate, and Open, Asked and Built each list the features they count.

A row opens its item in a drawer on the right: what it is and where it stands, its release, priority and dates, why it waits, what it is about, its links and its
history, with "Open its page" at the top. Every item has the address `#item/<type>/<slug>`. A release or goal named in a row opens the Plan with What's left on that goal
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

Home is one board with little text, about what matters now. It fits the window and does not scroll. It has three parts: the top (the goal), the river (time) and the
stage (details).

**The top.** It shows the day, or "As it was on" a past day with "Back to today". Beside the day, quiet words open the other pages: Models, UI (when the project
declares it), Bugs, Tests, Metrics and History. Then comes the goal nearest its expected date that still has work left. It is a ring with how much is done, the goal's
title, and one line such as "Expected 2 January · 85% sure by 17 January". A green dot stands for each agent at work. Under them are three numbers: the items left to
do, the items the agents hold, and how many items closed a day lately. A click on the number left to do opens What's left in the stage.

When the goal has a development line, items already fixed on it are not counted as left. A line such as "195 fixed on the line · closes at the release" says how many,
since they close on main only when the line lands.

To show another goal, use "Change goal" beside the goal's name at the top of Home, or "Current goal" under the river: both open the same menu. It lists the goals that still have work left, in river order, and the choice is kept for the project in this
browser. Dragging the focus line or pointing at a goal on the map changes Home only while you look.

A click on the ring turns the board over to a chart of how much of the goal was done over time, with a faint band ahead from the percent now to 100% at the expected
date. It shares the river's time axis. A click, Escape or Back turns it over again.

The top can show other faces, one at a time: Activity (landings on main), Decisions (decisions taken with you, as orange stars) and Pace (items closed a day). Swipe
sideways, use the left and right arrow keys, or pick a name on the hairline under it. The "+" at the end of the hairline opens a gallery of every metric Home can draw,
including the goals with work left and Flow (your work by state: done, waiting for proof, in progress, to do). Home shows at most four faces, and the browser remembers
your choice for each project.

**What needs you.** Under a hairline, one sentence says what needs you: "Nothing needs you.", or for example "Three decisions need you.". It links to
[Waiting for you](discussions-and-meetings.md#waiting-for-you). The key d takes the decisions one at a time.
Beside it, a quiet line such as "3 to triage" counts the items filed in the last 14 days and not yet triaged, and opens Triage.

**Triage.** The newly filed items wait here one at a time, oldest first, under Now. The first one takes one decision: the key a accepts it into the goal or release shown
(with the priority next), d declines it with a reason, m merges it into another item and s snoozes it until a day, a week away unless you pick another. Decline, merge and
snooze open a small form under the row, which Enter sends and Escape gives up. Each decision is a change of the tracker made in your name: accepting is `naima triage set <item>
gate=<gate> priority=next`, declining and merging close the item as won't fix (a merge names the item it went into), and snoozing sets `snoozedUntil`, the day the item is in
the queue again. An agent triages through the UI's MCP tools with the same transitions of the machine `triage`: `accept`, `decline`, `merge` and `snooze`, or the
steps `askDecline`, `askMerge`, `askSnooze`, `commit` and `cancel`. `naima view queue` lists the queue in a terminal.

**The river.** It shows time, with today near the left edge and the goals ahead drawn as rings with their dates, for example "1.2" over "26 Dec · in 5 weeks". A due date
is a ring with a dot at its heart, a forecast date a dashed ring, and a date projected at the present pace a dotted ring. Long empty stretches are drawn shorter, with two
small slashes. A missed goal has a red ring, named "overdue since 17 Nov". A closed goal is a small grey crown on the day it was released. Under the river you choose how much
of the future it shows (a week, a month, a quarter, up to the next deadline or everything). Ctrl or Cmd with the wheel, a pinch, a double-click, or the − and + beside the dates under it zoom, and a zoom never moves the start of the window: it opens at today and stays
there, and a window you moved keeps the start you gave it. Dragging moves sideways through time, and up or down to zoom. Only that sideways drag, the marker of the goals
missed or a window you choose changes where the window starts. Goals ahead stay in full colour unless the board shows a moment of the past.
A click on a goal on the river shows its detail, with the goal's name; a second click on the same goal leaves it shown. The detail closes with its Close button or Escape.

Commits on main are grey dots on one line, larger when they changed more lines. Each green lane under the line leads from today to the goal whose work the agents hold, named
for example "4 agents towards 1.2". Meetings with a date stand on the river as two small rings. A click on one holds the meeting in the stage, one question at a time, and a
click on a question brings it into the chat. You can drag a meeting along the river to change its date, or off the river to remove it. This runs `naima meeting date`.

Dated things say how urgent they are. They turn amber when they are at risk (the forecast passes the due day, or the due day is two days away or less with work left) and red
when they are late.

The river carries development lines beside main. The line Home follows runs under main as a tributary, with its commits and agents, and leads back up to main at its goal's
ring. Other lines are faint threads above main. Click one, or pick it from the menu under its tributary, to follow it. A line that has landed rejoins main where it landed.

The orange line on the river is the focus horizon. Everything before it is shown in full and counted by Home, and beyond it the river is a faint sketch. By default it stands at
the next major goal of the line Home follows. Drag it onto another goal's ring, use the arrow keys on it, or pick a goal's day on the calendar, and the ring, its caption and the
faces follow that goal. Drag it back past today to see Home as it was at that moment. "Back to today" returns.

A click on anything drawn on the river only shows it under the river. It never moves the orange line.

**The calendar.** The day's date at the top is a small calendar with an orange dot when a deadline or meeting falls in the coming week. A click on it opens the month, with every
deadline, forecast, meeting and release marked. Picking a day travels there. A day of the past shows Home as it was then, and a day ahead with a goal moves the focus horizon to that
goal. Calendar, in the stage's index, shows the same month in the stage.

**The stage.** Under the river is the stage. It holds the diary by default, one row a day, newest first, each day in one short sentence. The dot is orange on a day when you decided
something. Scrolling the diary walks Home back in time, and scrolling to the top brings it back to now. A click on a day opens its story beside the list.

A click on anything above opens its list in the stage instead: Waiting for you, What's left, a part of the week's commits, the bugs or the features. The stage's title says what it holds,
with "‹ Diary" to go back (Escape goes back too). The title is also an index of every list: Diary, Waiting for you, What's left, Ahead, Bugs, Features and Calendar. Every list looks the
same, and a click on a row opens it beside the list, which narrows to a column so you can go from one item to the next with the arrow keys.

Under an item of the tracker is a row of actions. An action the item does not allow is greyed, and pointing at it says why.

- **Start** puts it on the queue the coordinator starts first (`naima start`).
- **Move** puts it on another open goal or release.
- **Decide** or **Approve** settles the open question, or confirms a proposed requirement.
- **Comment** adds a note in your name.
- **Won't fix** asks why, then closes it (`naima close --wont-fix`).

Each change runs as a command in your name, and the row says how it ended. Scrolling down in the stage folds the top into the window's top bar, where the goal's ring, its counts and the river
in one line stay in view. A click on the bar unfolds Home.

The Home tab in the top bar takes you back to Home from every screen. On Home it resets the board: the stage closes back to the diary, the top unfolds, the moment returns to now, and the
focus horizon returns to its default goal. The key H does the same from any screen, and so does pressing Escape twice on Home.

The address holds what is open (`s=` for the stage, `i=` for the item, `h=` for the horizon, `l=` for the line, `t=` for the moment, `#home/chart` for the chart), so Back, Forward and a reload
return to it. With reduced motion set on your system, nothing glides or fades.

### Plan

The Plan draws every goal with a date or a forecast on one time axis. A goal has one expected date, the same on Home, the Plan and in What's left, with how sure it is: "Expected Fri 4 Dec,
85 % sure by Mon 14 Dec". The date is the day by which half of many replays of the last four weeks' pace would have finished what is left, and the second day is when most would have.
"How this date is worked out" says so in What's left.

A click on a goal unfolds What's left under the chart. It opens with a summary of how many items are left, still to do, held by an agent, and done but waiting for their proof, then one row for each
kind of item. Every number links to the list it counts. Under the summary are the items that matter first, each group shown only when it has items: what only you can do or prove, what was marked
fixed but fails its proof, what agents hold, what is urgent, and what an agent could do that no agent holds yet. Then comes the chain of items waiting on each other that decides the date. The List
button shows every item left.

### The calm pages

The top bar is one row. The project stands at its start as a tile with its initial and its name; a dot on the tile says its data is live, and a chip after the name appears only on another line or branch or on a past day. Its menu lists the other recent projects. The pages are one segmented control in the middle, centred on the window, with the page shown raised; below 840 px it scrolls sideways. At the end are Find (⌘K or Ctrl K), Back, Forward and the theme. Home, Bugs, Features, Tests, Properties, History, Metrics and Models have a fixed tab each, on every page. They open from the stage's index on Home too, and keep their own
addresses (`#bugs`, `#failed_tests`, `#metrics`, `#diary`). An agent shows one by name, for example `show` with the screen `metrics`. Every screen speaks for itself with scarce text: no
heading is a question, a heading is a short noun, help sits behind an (i), and outside what the project holds (titles, counts, verdicts, dates) a screen at rest
shows at most 25 words. Bugs and Tests open with their key numbers; History opens with its switch of what to show. Only what waits for you is orange. The list under them is the same list as everywhere else.

- Bugs lists every bug by where it stands: what needs you, what to fix now, next, not sorted yet and later, then what is fixed and waiting to land or proven.
- Tests lists every test, failing, waiting for you, passed or withdrawn, and the properties that fail, in a card a release: the most failing first, the
  releases reached after the others, the newest first, and No release for the tests on no release gate. Failing and Passing each list the tests they count,
  and Holding links to Properties. A test opened from the list says since when it fails and when it last passed.
- History is the project's journal, newest first, a day to a heading and each moment one line: its hour, its mark and its text. A decision
  taken with you says With you, and an item finished says Finished, in green, and opens the item's page. A switch at the top
  shows All, only what was decided With you or only what was Finished, each of the two with how many there are. Each day ends with one
  quiet line, such as "and 7 routine changes", that unfolds in place to say what they were: the items filed, what was set aside, the
  work landed, and the items finished past the first five of the day.
- Metrics is the metrics page, described next.
- Properties, the fourth tab under Work beside Bugs, Features and Failed tests (`#properties`), answers what the project claims and what
  proves it. Holding stands on its own card; Failing and Not yet verified share a panel. A property holds when every check of it holds,
  fails when one fails, and is not yet verified otherwise; a check is a test or a properties item that verifies it, and its method is the
  verifier that runs it, or its type. Each release has a card, the most failing first; a row shows its verdict and a small mark for each
  method. "Verified by" filters the cards and releases by one method, and the address keeps the choice (`#properties?method=mcrl2`). A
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

Two more pages show the project's stances, each opened from the stage's index on Home.

Formal models lists every machine the project models in mCRL2, with how many of its properties are proven, owed or refuted and, where a run recorded it, how many states it has. A click on a machine
opens what it models and what it leaves out, and each property in the sentence its author recorded with `naima explain`. "Draw it and step through it" opens the machine in Specs, Models.

UI design shows how the app is built: the UI stance and the commit it is pinned at, its mood board, its tokens, the two rules the look is held to, the widgets, and the stance's checks as they last ran.

### Metrics

Metrics shows the project's [metrics](metrics-and-budgets.md) at the moment the window shows, on one page. At the top is the health, one number and one sentence on whether the project is getting healthier since the
first day the charts show, and under it how old the numbers are. Then come the key numbers as cards, each with its value, its change, the date of its record and its sparkline. Live, a card shows the newest
record and its change since the one before. At a commit of the past it shows the value then, and says "recorded at this commit" or, when that commit has no record, "no record at this commit, nearest:" with the
date of the last record before it.

Under the cards is one large chart, with the list of every metric beside it, grouped by which way each moved since the start of the range: getting worse first, then getting better, then steady. Each row shows
its value and change and a small chart. A card or a row picks its metric for the large chart. The chart is on the metric's own unit, with a faint band where its bound is not met and a dashed line for the trend,
green when it goes the metric's good way. Clicking a point selects its commit, so the whole window shows that moment, and opens the record of the run that measured it under the chart: the value, whether it kept
its bound, when it was recorded and how it was taken. "How it is measured" under the chart says what the metric means, how it is taken, its bound and its further reading. The range picks every commit or the last
500 or 100.

A metric becomes a key number with `"card": true` in its declaration, or with a place among them, `"card": 2`. It goes under a heading of the list with `"group"`. When no metric is marked, the first six
with records are shown. The screen names a metric by its `"label"`, or else by its declared name written as words. The screen also says how many of the newest commits have no record, with the
button Record metrics, which runs `naima metrics run --record` on the commit checked out, under `naima run` with a budget of two hours.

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
