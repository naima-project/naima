const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = (m.f ||
    (m.f = [
      "./allprojects-BZfNvtns.js",
      "./rolldown-runtime-DK3Fl9T5.js",
      "./core-DG5PlLrL.js",
      "./runtime-Bi5JbOE1.js",
      "./core-CZoIp2tL.css",
      "./gantt-BQ9ndrU4.js",
      "./goals-CP3-L1ZX.js",
      "./lts-CBfN2o2D.js",
      "./metricsplace-pTqWgPAS.js",
      "./study-NuPfzi8t.js",
      "./uitab-CP0tGknQ.js",
      "./waiting-CR6FW8WY.js",
    ])),
) => i.map((i) => d[i])
import { Ct as e, q as n, Y as t } from "./runtime-Bi5JbOE1.js"
import { a as s, b as c, C as r, c as l, di as u, i as d, Kr as i, n as f, S as a, t as p, Tr as o } from "./core-DG5PlLrL.js"
import { registry as m } from "./registry-DjtcUKyy.js"
var h = {
    gates: [{
      gate: `first-public`,
      title: `First public release`,
      when: ``,
      holds: !0,
      reasons: [],
      backedBy: [],
      retired: [],
      blocking: [],
      owed: [],
      before: [],
      finished: !0,
    }, {
      gate: `release-1.1`,
      title: `Release 1.1`,
      when: `version 1.1`,
      holds: !0,
      reasons: [],
      backedBy: [],
      retired: [],
      blocking: [],
      owed: [],
      version: `1.1`,
      before: [],
      finished: !0,
    }, {
      gate: `launch`,
      title: `Public launch`,
      when: `due 2026-11-17, 15 days left`,
      holds: !1,
      reasons: [],
      backedBy: [],
      retired: [],
      blocking: [
        {
          ref: `properties/every-screen-new-ui-can-reached-from`,
          title: `Every screen of the new UI can be reached from every state of its shell, in the mCRL2 model of the shell`,
          runBy: ``,
        },
        {
          ref: `properties/from-commit-past-live-one-step-away`,
          title: `From a commit of the past, Live is one step away, in the mCRL2 model of the new UI's shell`,
          runBy: ``,
        },
        {
          ref: `properties/going-screen-selecting-commit-closes-rail-mcrl2`,
          title: `Going to a screen or selecting a commit closes the rail, in the mCRL2 model of the new UI's shell`,
          runBy: ``,
        },
        {
          ref: `properties/live-follows-project-change-while-live-makes`,
          title: `Live follows the project: a change while live makes the screens read again at once, in the mCRL2 model of the new UI's shell`,
          runBy: ``,
        },
        { ref: `properties/new-ui-s-shell-never-gets-stuck`, title: `The new UI's shell never gets stuck, in its mCRL2 model`, runBy: `` },
        {
          ref: `properties/screens-read-their-data-again-exactly-once`,
          title: `The screens read their data again exactly once per change of moment, in the mCRL2 model of the new UI's shell`,
          runBy: ``,
        },
        {
          ref: `properties/selected-commit-past-never-jumps-when-project`,
          title: `A selected commit of the past never jumps when the project changes, in the mCRL2 model of the new UI's shell`,
          runBy: ``,
        },
      ],
      owed: [],
      due: `2026-11-17`,
      before: [],
      finished: !1,
    }, {
      gate: `release-1.2`,
      title: `Release 1.2`,
      when: `version 1.2`,
      holds: !1,
      reasons: [],
      backedBy: [],
      retired: [],
      blocking: [
        {
          ref: `bugs/agents-start-commands-long-timeouts-wait-minutes`,
          title:
            `Agents start commands with long timeouts and wait minutes or hours on commands that never started, instead of starting them through naima run and checking progress and log`,
          runBy: ``,
        },
        {
          ref: `features/automatic-compiled-rewriter-jittyc-long-mcrl2-runs`,
          title: `Automatic compiled rewriter (jittyc) for long mCRL2 runs, with fallback to jitty when no C++ compiler or no jittyc support`,
          runBy: ``,
        },
        { ref: `features/every-item-lists-parent-items`, title: `Every item lists its parent items`, runBy: `` },
        {
          ref: `features/launch-naima-query-dedicated-announcement-examples-alongside`,
          title: `Launch of naima query: a dedicated announcement with examples, alongside release 1.2`,
          runBy: ``,
        },
        {
          ref: `features/metrics-optimization-naima-s-own-code-scores`,
          title: `Metrics optimization: Naima's own code scores well on every metric it records`,
          runBy: ``,
        },
        {
          ref: `features/naima-query-embedded-datalog-over-tracker-library`,
          title: `naima query: embedded Datalog over the tracker, with a library of rules`,
          runBy: ``,
        },
        {
          ref: `features/new-naima-ui-plugins-stances-add-tabs`,
          title: `New Naima UI: plugins and stances add tabs and subtabs, e.g. the UI stance's design tab`,
          runBy: ``,
        },
        {
          ref: `features/test-environments-named-reproducible-setups-such-as`,
          title:
            `Test environments: named, reproducible setups such as Windows PowerShell with Git Bash tools on the path, that tests and the release check run in`,
          runBy: ``,
        },
        {
          ref: `features/triage-records-what-fix-will-touch-areas`,
          title: `Triage records what a fix will touch (areas, modules, files), so related items are grouped into one work package and fixed together`,
          runBy: ``,
        },
        {
          ref: `features/ui-stance-when-owner-wants-ui-agent`,
          title: `UI stance: when the owner wants a UI, the agent proposes the design method, explains its phases and why they matter`,
          runBy: ``,
        },
        {
          ref: `epics/ai-harness-local-ai-model-naima-s`,
          title: `AI harness: a local AI model in Naima's interface, in graphical, terminal and server mode, working through GitHub issues and discussions`,
          runBy: ``,
        },
        {
          ref: `discussions/ai-harness-open-design-questions-local-runtimes`,
          title:
            `AI harness: its open design questions (local runtimes, what a local model may do, how server mode is triggered, how issues and discussions map onto items)`,
          runBy: ``,
        },
        {
          ref: `requirements/naima-ui-built-ui-stance-tokens-mood`,
          title: `naima ui is built with the UI stance: its tokens, mood board, widgets and rules, nothing outside them`,
          runBy: ``,
        },
        {
          ref: `requirements/naima-ui-has-five-screens-diary-bugs`,
          title: `naima ui has five screens: diary, bugs, features, failed tests, and metrics with a timeline graph`,
          runBy: ``,
        },
        {
          ref: `requirements/naima-ui-s-look-ultra-minimal-enabling`,
          title: `naima ui's look is ultra-minimal and enabling: a calm, plain, undecorated palette and a plain, ultra-readable sans-serif type`,
          runBy: ``,
        },
        {
          ref: `requirements/naima-ui-shows-metro-map-as-horizontal`,
          title:
            `naima ui shows the metro map as a horizontal strip at the top or bottom, root left and leaves right, each commit clickable to see the project's state there, with each worker drawn as a small stylised figure, different for each worker like a hash avatar, animated with a few frames while active`,
          runBy: ``,
        },
      ],
      owed: [
        {
          ref: `features/goal-s-own-sub-goals-steps-owner`,
          title: `A goal's own sub-goals: steps the owner or an agent adds to a goal, without a method`,
          runBy: `agent`,
        },
        {
          ref: `features/naima-ui-state-explorer-logic-less-ui`,
          title: `Naima UI state explorer: the logic-less UI driven by its state machine, every state and dialog clickable`,
          runBy: `agent`,
        },
        {
          ref: `features/parallel-development-lines-long-lived-branch-per`,
          title:
            `Parallel development lines: a long-lived branch per goal, opened, landed onto and synced by Naima, landing on the trunk when the trunk is ready to accept it`,
          runBy: `agent`,
        },
        {
          ref: `features/stance-adds-own-milestones-goal-steps-method`,
          title: `A stance adds its own milestones to a goal: the steps of its method become sub-goals the agent closes one by one`,
          runBy: `agent`,
        },
        { ref: `tests/built-naima-ui-matches-exceeds-chosen-prototypes`, title: `The built Naima UI matches or exceeds its chosen prototypes`, runBy: `human` },
        { ref: `tests/naima-ui-s-first-screen-looks-right`, title: `naima ui's first screen looks right to the owner`, runBy: `human` },
        {
          ref: `tests/owner-opens-naima-ui-project-recorded-metrics`,
          title: `The owner opens naima ui on a project with recorded metrics and finds the window usable: metric picker, commit range, chart and table`,
          runBy: `human`,
        },
        { ref: `tests/owner-scopes-ui-design-support`, title: `The owner scopes UI design support`, runBy: `human` },
      ],
      version: `1.2`,
      before: [`release-1.1`, `release-1.1.1`, `release-1.1.2`, `release-1.1.3`, `release-1.1.4`],
      finished: !1,
      steps: [{ name: `ui-skeleton`, title: `UI skeleton`, state: `closed` }, { name: `ui-home`, title: `Home screen with the rail`, state: `next` }, {
        name: `ui-metrics`,
        title: `Metrics screen`,
        state: `waiting`,
      }],
    }, {
      gate: `release-1.1.1`,
      title: `Release 1.1.1`,
      when: `version 1.1.1`,
      holds: !0,
      reasons: [],
      backedBy: [],
      retired: [],
      blocking: [],
      owed: [],
      version: `1.1.1`,
      before: [`release-1.1`],
      finished: !0,
    }, {
      gate: `release-1.1.2`,
      title: `Release 1.1.2`,
      when: `version 1.1.2`,
      holds: !0,
      reasons: [],
      backedBy: [],
      retired: [],
      blocking: [],
      owed: [],
      version: `1.1.2`,
      before: [`release-1.1`, `release-1.1.1`],
      finished: !0,
    }, {
      gate: `release-1.1.3`,
      title: `Release 1.1.3`,
      when: `version 1.1.3`,
      holds: !0,
      reasons: [],
      backedBy: [],
      retired: [],
      blocking: [],
      owed: [],
      version: `1.1.3`,
      before: [`release-1.1`, `release-1.1.1`, `release-1.1.2`],
      finished: !0,
    }, {
      gate: `release-1.1.4`,
      title: `Release 1.1.4`,
      when: `version 1.1.4`,
      holds: !0,
      reasons: [],
      backedBy: [],
      retired: [],
      blocking: [],
      owed: [],
      version: `1.1.4`,
      before: [`release-1.1`, `release-1.1.1`, `release-1.1.2`, `release-1.1.3`],
      finished: !0,
    }, {
      gate: `owner`,
      title: `With the owner`,
      when: ``,
      holds: !1,
      reasons: [],
      backedBy: [],
      retired: [],
      blocking: [{
        ref: `discussions/ai-harness-open-design-questions-local-runtimes`,
        title:
          `AI harness: its open design questions (local runtimes, what a local model may do, how server mode is triggered, how issues and discussions map onto items)`,
        runBy: ``,
      }],
      owed: [],
      before: [],
      finished: !1,
    }, {
      gate: `properties`,
      title: `Every property holds`,
      when: ``,
      holds: !1,
      reasons: [],
      backedBy: [],
      retired: [],
      blocking: [
        {
          ref: `properties/every-screen-new-ui-can-reached-from`,
          title: `Every screen of the new UI can be reached from every state of its shell, in the mCRL2 model of the shell`,
          runBy: ``,
        },
        {
          ref: `properties/from-commit-past-live-one-step-away`,
          title: `From a commit of the past, Live is one step away, in the mCRL2 model of the new UI's shell`,
          runBy: ``,
        },
        {
          ref: `properties/going-screen-selecting-commit-closes-rail-mcrl2`,
          title: `Going to a screen or selecting a commit closes the rail, in the mCRL2 model of the new UI's shell`,
          runBy: ``,
        },
        {
          ref: `properties/live-follows-project-change-while-live-makes`,
          title: `Live follows the project: a change while live makes the screens read again at once, in the mCRL2 model of the new UI's shell`,
          runBy: ``,
        },
        { ref: `properties/new-ui-s-shell-never-gets-stuck`, title: `The new UI's shell never gets stuck, in its mCRL2 model`, runBy: `` },
        {
          ref: `properties/screens-read-their-data-again-exactly-once`,
          title: `The screens read their data again exactly once per change of moment, in the mCRL2 model of the new UI's shell`,
          runBy: ``,
        },
        {
          ref: `properties/selected-commit-past-never-jumps-when-project`,
          title: `A selected commit of the past never jumps when the project changes, in the mCRL2 model of the new UI's shell`,
          runBy: ``,
        },
      ],
      owed: [],
      before: [],
      finished: !1,
    }, {
      gate: `metrics`,
      title: `The project's metrics`,
      when: ``,
      holds: !1,
      reasons: [`no record of 29e94ae38c4e — naima metrics run --record`],
      backedBy: [],
      retired: [],
      blocking: [],
      owed: [],
      before: [],
      finished: !1,
    }],
    queue: {
      gate: null,
      when: ``,
      open: 24,
      noCode: 16,
      proofOnly: 8,
      hands: { agent: 4, human: 4, build: 0, unclassified: 16 },
      gates: [
        { gate: `first-public`, when: ``, open: 0, noCode: 0, proofOnly: 0, hands: { agent: 0, human: 0, build: 0, unclassified: 0 } },
        { gate: `release-1.1`, when: `version 1.1`, open: 0, noCode: 0, proofOnly: 0, hands: { agent: 0, human: 0, build: 0, unclassified: 0 } },
        { gate: `launch`, when: `due 2026-11-17, 15 days left`, open: 0, noCode: 0, proofOnly: 0, hands: { agent: 0, human: 0, build: 0, unclassified: 0 } },
        { gate: `release-1.2`, when: `version 1.2`, open: 24, noCode: 16, proofOnly: 8, hands: { agent: 4, human: 4, build: 0, unclassified: 16 } },
        { gate: `release-1.1.1`, when: `version 1.1.1`, open: 0, noCode: 0, proofOnly: 0, hands: { agent: 0, human: 0, build: 0, unclassified: 0 } },
        { gate: `release-1.1.2`, when: `version 1.1.2`, open: 0, noCode: 0, proofOnly: 0, hands: { agent: 0, human: 0, build: 0, unclassified: 0 } },
        { gate: `release-1.1.3`, when: `version 1.1.3`, open: 0, noCode: 0, proofOnly: 0, hands: { agent: 0, human: 0, build: 0, unclassified: 0 } },
        { gate: `release-1.1.4`, when: `version 1.1.4`, open: 0, noCode: 0, proofOnly: 0, hands: { agent: 0, human: 0, build: 0, unclassified: 0 } },
        { gate: `owner`, when: ``, open: 1, noCode: 1, proofOnly: 0, hands: { agent: 0, human: 0, build: 0, unclassified: 1 } },
        { gate: `properties`, when: ``, open: 0, noCode: 0, proofOnly: 0, hands: { agent: 0, human: 0, build: 0, unclassified: 0 } },
        { gate: `metrics`, when: ``, open: 0, noCode: 0, proofOnly: 0, hands: { agent: 0, human: 0, build: 0, unclassified: 0 } },
      ],
    },
    claims: {
      claims: [{
        branch: `worker/ui-metrics`,
        here: !1,
        local: !1,
        claimedAt: `2026-11-02`,
        step: { what: `metrics screen: server data and Svelte screen`, since: `2026-11-02T19:45:29.807Z` },
        quietFor: 0,
        items: [{
          id: `61ae94d3-7333-4a7d-835f-6e0361bac14d`,
          ref: `features/ui-value-against-time-graph-every-test`,
          title: `UI: a value-against-time graph for every test, property and metric`,
        }],
      }, {
        branch: `worker/ui-plugin-tabs`,
        here: !1,
        local: !1,
        claimedAt: `2026-11-02`,
        step: { what: `model verified, server+app tabs built; next: stance design tab`, since: `2026-11-02T19:41:13.855Z` },
        quietFor: 4,
        items: [{
          id: `926ea919-ccd1-47d3-8b5f-8d3297ba8b4c`,
          ref: `features/new-naima-ui-plugins-stances-add-tabs`,
          title: `New Naima UI: plugins and stances add tabs and subtabs, e.g. the UI stance's design tab`,
        }],
      }, {
        stale: `its branch is gone`,
        branch: `worker/add-daily-visibility-check-verify-host-list`,
        here: !1,
        local: !1,
        claimedAt: `2026-11-01`,
        items: [{
          id: `e19deb90-601d-4e2e-b33d-4e77c63271ff`,
          ref: `todos/add-daily-visibility-check-verify-host-list`,
          title: `Add the daily visibility check and verify --host to the list of what runs only with network`,
        }],
      }, {
        stale: `its branch is gone`,
        branch: `worker/windows-bugs`,
        here: !1,
        local: !1,
        claimedAt: `2026-11-01`,
        note: `three Windows bugs: worktree path compare, autocrlf launchers, release-check test link`,
        step: { what: `done on branch; Windows host unreachable, its scratch folder not yet removed`, since: `2026-11-01T19:29:59.352Z` },
        items: [{
          id: `98dbb9ff-fed8-4538-b99b-88f498e18550`,
          ref: `bugs/naima-check-windows-reports-every-worktree-made`,
          title: `naima check on Windows reports every worktree made by naima open as outside the worktrees folder (outside issue 5)`,
        }, {
          id: `bc13cb38-8fb8-47f9-b6b4-19cf09ec994c`,
          ref: `bugs/windows-core-autocrlf-true-naima-check-inside`,
          title:
            `On Windows with core.autocrlf true, naima check inside a worktree reports the launchers as missing or out of date, because the checked-out naima.ps1 has CRLF line endings`,
        }, {
          id: `85e55bba-320a-4697-9070-eb4e7bbbcc95`,
          ref: `bugs/release-check-windows-keeps-source-under-user`,
          title: `Release check on Windows keeps its source under the user's profile, so the private-data check fails every Windows case`,
        }],
      }, {
        stale: `its branch is gone`,
        branch: `worker/discussion-can-filed-stay-open-template-body`,
        here: !1,
        local: !1,
        claimedAt: `2026-11-01`,
        step: { what: `filing the test item`, since: `2026-11-01T19:18:12.462Z` },
        items: [{
          id: `643ab1d7-93c6-42d7-88ac-08b86270e932`,
          ref: `bugs/discussion-can-filed-stay-open-template-body`,
          title: `A discussion can be filed and stay open with its template body untouched: naima new should warn, and naima check should flag it`,
        }],
      }, {
        stale: `its branch is gone`,
        branch: `worker/small-cli-bugs`,
        here: !1,
        local: !1,
        claimedAt: `2026-11-01`,
        step: { what: `done: branch ready to land`, since: `2026-11-01T19:19:06.020Z` },
        items: [{
          id: `fce0dec6-750b-4214-848d-918ab2090338`,
          ref: `bugs/naima-pass-file-refuses-note-system-s`,
          title: `naima pass --file refuses a note in the system's temporary folder, which describe, note and attach accept`,
        }, { id: `ea2a4cc3-97e3-4204-b38f-0309279ce7e2`, ref: `bugs/naima-version-unknown-command`, title: `naima --version is an unknown command` }],
      }, {
        stale: `its branch is gone`,
        branch: `worker/four-tests-fail-windows-launcher-run-by`,
        here: !1,
        local: !1,
        claimedAt: `2026-11-02`,
        items: [{
          id: `f268613e-fda4-469f-a45d-5fc504e3c5c7`,
          ref: `bugs/four-tests-fail-windows-launcher-run-by`,
          title:
            `Four tests fail on Windows: launcher run by its path from another project, two long-work progress tests, and adopting the published UI stance`,
        }],
      }, {
        stale: `its branch is gone`,
        branch: `worker/windows-34-tests-fail-because-system-temporary`,
        here: !1,
        local: !1,
        claimedAt: `2026-11-02`,
        step: { what: `fix proven on the Windows host; ready to land`, since: `2026-11-02T06:51:23.351Z` },
        items: [{
          id: `d59728c0-5f15-4068-8ef4-3ee29eaf5a6f`,
          ref: `bugs/windows-34-tests-fail-because-system-temporary`,
          title:
            `On Windows, 34 tests fail because the system temporary folder lies under the user's home and the private-data check refuses the fixture paths`,
        }],
      }, {
        stale: `its branch is gone`,
        branch: `worker/launcher-naima-tracker-naima-sh-run-by`,
        here: !1,
        local: !1,
        claimedAt: `2026-11-01`,
        items: [{
          id: `49bae05a-f87f-4d0d-bae0-863c723d49a1`,
          ref: `bugs/launcher-naima-tracker-naima-sh-run-by`,
          title: `The launcher naima-tracker/naima.sh, run by its path from another checkout, acts on the current directory's tracker instead of its own`,
        }],
      }, {
        stale: `its branch is gone`,
        branch: `worker/naima-run-refuses-no-progress-without-explicit`,
        here: !1,
        local: !1,
        claimedAt: `2026-11-01`,
        items: [{
          id: `755e2cc5-acfe-4a15-a41f-50e5532ed684`,
          ref: `todos/naima-run-refuses-no-progress-without-explicit`,
          title: `naima run refuses --no-progress without an explicit --stale`,
        }],
      }, {
        branch: `worker/ui-home-rail`,
        here: !0,
        local: !0,
        claimedAt: `2026-11-02`,
        items: [{ id: `b0a8b8eb-b609-4485-ba5d-2409361b0343`, ref: `features/new-naima-ui-step-3-screens`, title: `The new naima ui, step 3: the screens` }, {
          id: `c7b57689-0142-4d92-9335-7195867f1656`,
          ref: `features/new-naima-ui-step-4-metro-map`,
          title: `The new naima ui, step 4: the metro map`,
        }, {
          id: `21402f45-2e5d-4408-967d-54218a813380`,
          ref: `bugs/new-ui-project-change-arriving-while-summary`,
          title: `New UI: a project change arriving while the summary loads is dropped`,
        }],
      }],
    },
    lines: {
      trunk: `main`,
      current: null,
      lines: [{
        gate: `release-1.2`,
        branch: `line/release-1.2`,
        tip: `29e94ae38c4e6d3ab927700827bca293d783b4f9`,
        updated: `2026-11-02`,
        ahead: 46,
        behind: 4,
        fixed: [
          `features/naima-ui-state-explorer-logic-less-ui`,
          `features/new-naima-ui-step-2-skeleton`,
          `features/stance-adds-own-milestones-goal-steps-method`,
        ],
      }],
    },
    summary: {
      items: [
        { type: `bugs`, open: 4, done: 2 },
        { type: `todos`, open: 138, done: 18 },
        { type: `features`, open: 35, done: 16 },
        { type: `tests`, open: 12, done: 436 },
        { type: `closed`, open: 0, done: 422 },
        { type: `epics`, open: 4, done: 2 },
        { type: `discussions`, open: 1, done: 28 },
        { type: `requirements`, open: 26, done: 40 },
        { type: `specs`, open: 0, done: 12 },
        { type: `decisions`, open: 0, done: 33 },
        { type: `releases`, open: 0, done: 4 },
        { type: `properties`, open: 0, done: 43 },
        { type: `rules`, open: 0, done: 17 },
      ],
      bugs: { open: 4, unfixed: 4, fixed: 0, resolved: 0 },
      closing: {
        proven: [],
        waiting: [
          `todos/ci-not-reproducible-runs-ubuntu-only`,
          `todos/project-site-horizontal-logo-one-palette-aa`,
          `features/resource-claims-one-holder-per-locked-resource`,
        ],
      },
      lines: {
        trunk: `main`,
        current: null,
        lines: [{
          gate: `release-1.2`,
          branch: `line/release-1.2`,
          tip: `29e94ae38c4e6d3ab927700827bca293d783b4f9`,
          updated: `2026-11-02`,
          ahead: 46,
          behind: 4,
          fixed: [
            `features/naima-ui-state-explorer-logic-less-ui`,
            `features/new-naima-ui-step-2-skeleton`,
            `features/stance-adds-own-milestones-goal-steps-method`,
          ],
        }],
      },
    },
    waiting: {
      person: null,
      items: [
        {
          ref: `discussions/ai-harness-open-design-questions-local-runtimes`,
          title:
            `AI harness: its open design questions (local runtimes, what a local model may do, how server mode is triggered, how issues and discussions map onto items)`,
          why: `owner`,
        },
        { ref: `tests/built-naima-ui-matches-exceeds-chosen-prototypes`, title: `The built Naima UI matches or exceeds its chosen prototypes`, why: `proof` },
        { ref: `tests/naima-ui-s-first-screen-looks-right`, title: `naima ui's first screen looks right to the owner`, why: `proof` },
        {
          ref: `tests/owner-opens-naima-ui-project-recorded-metrics`,
          title: `The owner opens naima ui on a project with recorded metrics and finds the window usable: metric picker, commit range, chart and table`,
          why: `proof`,
        },
        { ref: `tests/owner-scopes-ui-design-support`, title: `The owner scopes UI design support`, why: `proof` },
      ],
    },
  },
  g = {
    trunk: `main`,
    head: `worker/ui-home-rail`,
    routes: [{
      name: `main`,
      kind: `trunk`,
      base: null,
      tip: `0d698f4443340ae88ecfbfbd99f9f88045048a6f`,
      commits:
        `0d698f4443340ae88ecfbfbd99f9f88045048a6f.63d9fd8ee21e1951a4e09fd8a8dc311a898742a7.54c4621483515ae977bbe1c4489ceb2842d1575f.9813453b92954a101dca506499e2f3371cc9bd7c.fdeff89318bc9abf55aa1f6180c99d52bfc19554.382ac352c54c7d6ac55561e5be9b20fe1abe44ec.513fd5ecfa16e9385543d8e6b755449b104c6d1a.c0269826faa091b79668b9002e9de0bf37434a51.972dbcdadf53acf9c2bcb5e5a96896986d7e2d95.504d019ca93c7294793802d770bd5679e627f4fd.3ce510bbe986d4eeaf50518e1201392e073fa3c8.0e83493dd3c606bcdfdad2011f743e20a38c4f5c.3be8f03173a49fc61c2e71d0fceab26aa8dd5706.f4b7dca28603fd8b853427149f6ff68c7d5ffd2a.61259e05f3b24d407944472ffaefd1e42fb1e248.91cd122a43b6d19a25d14992c968def7d56aa57d.fca325feee1e29f0cf0fff7ef5dcb229df3af043.2f6442766340601e99a24575f4d9c131d337b01e.37bdfe208ecf096727f5941509aa3f7e224067ef.2f41eca0bee2cdbae5a648871d6d0786655a7e31.1a9423af267005865faf0ae86b2ebf42ff2a227d.fd7103080f0a6c1425921285e7a3c11f390a8a49.cfdfd5265517f4ff0b4e69376c2e9a3bc57c1443.26b85cd7ec9e3974dfae006c0964f06371794471.2c98b4f7981daeae8a8ceb64b82fd0a3aaf92dce.345ee8badd2ac614844f826ccf1bb3d41d3d35cd.a0089eced1f2c7a25c914159cb21796bedc970bf.b57efc35d9450915420b27ec3f1569888a1af1c0.e765a04234150be04e24937b64a7ca6bcb1b3e4b.420f89ab1623ece61cca4036022d9a4873a34cf9.db299f10302d90ac6417dd8b1ae869d5d7600040.87806613dc7ef7be7b4e93e2bddb2c5b75e7d054.80c753ce2ed2731704ac25a4baf2a15867b2246c.967a1df6c729da601c2fd9bd98ec782e30888cb4.9da6ec370e04b31af055f0ee022fe969249cf4f3.e071c530cbace7d721f025c4812e5ac247563d90.db1c7d71b1da745b55863b81ff29d3ee2691435b.95de6906a060fe48a2922351b5294df5cc86360f.a0256f03fd21b751fe6f958204949e318e338c9c.1c6ec13660258e6b66446dd6c1c8bc4bf272328c.810368c8a4e0c3f173ae2b8a425b8b741e55b0b9.c70bec801440185a33f5388622ec9ffcaaf4cd6e.ccb51ac1e7afa3355227210d735e8d332b5c85c6.eeb0e8ae0fc79f0de759575ff6bc5053f066a32d.cb6ec7e2be37f2dda723a7ea601b1ae02926cdb6.d160033a2f6a61f28f207068b39fdcd5416b7053.bd611831a08279354587bead9283c918f246cff4.52016087cc67cf930b01f2a94966da5d74cd8c58.ddff478c1f96d9ee802dab117b0d641cc4d44a06.f5084088f9e97f4dd6e23297d6ebaff8de293fab.a33c3f264bf4365395aca4631fafdac619c5ee74.387cc020b998e6eb56f9bb15da79b658fc032bb4.478aaf03c7f08881db5d3ce41b42d81a96d8374a.1c32e8ebe7b5c6ab8629f0a008190856a875f04d.72866d23fd8a2068dcd57e233ddacc8661954c1c.00c12130f56efc09b2949a416fa2daa431d8c26d.017e67edec7ca408093c298bbf0d42d2fa5c5b7e.fac896078c95df99c8a590a9c427dcae9d1e8407.241b3297f370960157d46c16582e328dd3d7d70c.923c44ce03c1b06b47f30344ea033cdf9b912eb0.c4351cbcffda851bba25c69cccfbd75043180e0f.b2a78a1fdf98999479b5220ca80607e926e32ad5.4e72d6dc48e4dc183c4f43bd811e1ad6d12dac5b.fbc9bca736f67cbe2b21c8feea9ea26fad7d3dbc.39035e832711c0145c91a0bdb7da206d0934fa37.d48dd99ef20d7bb89b92656668eb1f11ba049dde.646dba69a7d48fdee28099f34b58e582434e0db4.d2f4e9f4d8e3ad6694c141f56520cefd1c300517.cf0159aa587464065fbd8eacd8b8e473edfbe9d9.3b6e2fc56f99a779b6689722ec5f11ce99f56380.21615dccaf824f411948b6a50b46497b2791d8ec.aa1c1c7f34b32b3fb65e9e8a8ab704ba7165f17d.3b08fb4ae252fb1970ab6e1205582ee81d834775.cd71e26b28fecf9dc6736e0cdf3652a9974cf09f.5bb2ae43f3d6504fca2d679ee0b49ceceb1c90c7.395f2d57225f9d2adbc320792c7021c55edebb63.fe3b60a53b736dddf8d9e6d4bd713c1ff19f822c.500844fbefef15b88a36b5c00c16683a8b911197.37ad995469283e673c8ad5db61edcab5a85eddbe.8e2732cafdd5147b01fc5dfa473a82e5cb6df458.841b409cf49c40ff1a160956369282adf10daaca.719bcaf556b4c98b3b2d717684cea22994c8393a.f711c6935af960bda3c9b1212fc8b45c949a0489.6d7371fdc24ad019a4320a5aa4e407fb5c3a10ff.880243e017ec790d7e6adecf896ce3024b000ed3.03c1177a00904199957fa9de6dd19cc1af0a0d81.75d3cfe2fdf4a921fc8dbc6720e3844c184886d8.e878bb2a003b92647562bfebbadffc0e6253b2b1.502b30c55c6e92a6cf8cce620485b5e50e106ad5.7466b23c5d5ac923d27da350b517be6aeee9093d.4c2e40ea8ad0a35fb678334e6a57186e6ebc469c.32a6cf380b12032d4b717d73a04d04899a1e01c3.4053f1b87197c11171930be601fdcb01763a6cf1.24df1d6fcfc8537791174cd6ac493dce67b22c81.4ad954fcb722fb3ef9a97c498ea34bab508b9db7.0f1f2adc5aaf7bd9b4ce5c11084c28fe34c745be.8be7452910a6c119bb5684866ec5e77a906671c7.27894946e75e2bf5e591b6cabdd5db0f5ddd0a5f.7333026a899b5d8ffd5a3bf69fb92aad349aee74.34987f15992d8f1ab93906aecf60c05037d1c909.7477c921752a3e981421a2745f2f67722e77310b.92c24d1364aba28061fdea12aa975ea0f3bb3318.5e7bac1f64cc208d0e5ca1be7250d5cbead71d22.8371580211e5c9c5edd6261a58319dcff72cd7f3.ba81352fd4c47d31698010a9faee7e84184c972d.27b8170224779ef5b10cb652523a83388c534a1f.d92e0608022604e3503dba3641b965b165f84dce.636f2890f8a879099e1d08a300c0895eb88c4107.56160210795e223151d6184c9931f7ebcc323943.d95c8e08d3aa0b893667b8e43d33b9a735f58b24.04b4036b270d2c10a638fbbae8afab3ff944485d.92fe80f180e7258cd394cab615dcffe937380ffd.650f4cf33ff4c5d6a1340aa31a736270eaef966a.2d0bd0946dc39626798cd01a98a65102c587e2de.bb8eb38c30b42d29467b56faefbf51fa8916d584.e5fd737022980cc1a132799337ab47ec7b0ced8d.d92e807a3c38260dacc6a63a1d8eb5a094e9b452.533f4b8135946a8a6155879344b42a2b9f432e70.d598bbd5a7a64486758d113ecc9adec9498dc9bb.7d9da4e8fee8f20f49ed5132c2c82323372dde6f.d5d2608b2731e833b77c645e4ccbbd5c9449dfe1.11e2064c78161e2670eff743908bdeaf9f6212ab.be7d145e3af51d1c7f10327ac99e4b069305964e.15c7e436733ea2364b00a99d8cd94ffde7bdbcb3.106bbdf7e6e0bbaa59ba726cfe7e58647da85b09.b4ce1df7275f7ed43eb242ca20be67885ba2882c.8c5998c5ec6b8907e267310ac2b3763475eb4a27.229147c93719ebdc7fd2db9c08afeac88e8de74a.c7f8350a50e931dee6be77ab5211da78f2e42088.ba65067683a61bb08ebe19491d748b8be361864e.7b9c2cbfda0c6927cd0398050f7f64fd6721b7e0.f5d3dbfbe5dca3bf1114abc4e60780a3c99a86e0.222ca85b27679b0ade74f25b5666ce0a92270353.dc0cde06a12f6bd66a7c5b8bc36070f331fcc933.6986029057f3ebcfe5caf3066b652221f865078f.08f46f4eecbb2680785310d03d820244fd871bf2.77a8a9885b2ad3407a7aa93ad394cfded91b172d.b0b0b9301a57c99721208c9c12c33710ae471dad.b7080c7aba43ebec6b6d23136daccd7247612f4e.52af2964b62323e4d05954aea83767297e36c36b.b437647dc1ed1ff91d40950850e29c0f97f1d98f.563cba0513c01722f492f91c7eca4ef35c5d394b.09d6ea3f866345c2d94a657f36b24d58e73daf97.4f31150b298d97a558b1a419cba7cfe14ba201cf.f381e7657750d1a7c9c6ca2f8e9545eb94ea056b.2e73a0c84b99eaa747c12baed9d31250936f5884.fdff9aedb5d130046b2788373b2498305af26b23.4b2440c11751ffff0135efe0ef04fa9b94cb46dd.d1ae912ddde7833ed2c3425e40d87c7de782e5d2.983df885853216380a81a28c0f171a2cd861e765.6a439536e9d55dfa8359d6b5f26be8beba13f9bc.2315870bc7ecd0e041f6e0cd37d24191f7d7f3c5.c48f88a30043f487dec1c63aa8dc7155c6160be7.1f4f66195b37279983ada38c39e0e72fd23a7253.fd47c2cc13c985d66b2eeff15ae6b80e8ea44a3c.65a41968e5576c4ab70580f82c2ed311e2a83e3c.2196456ec54ea9b4642ef88154cd4a22cbe0555e.64cd12b8048fe3f8168be59fc87c7c7760ae4fb5.882a0ddce74bc6b8d6a0f9a2131504f50c2b70e1.b48ef31fa32a671baaf486d9a9dcc78c1d133a01.27b17aeb196c8a59b41c353235997663944ea69b.5ee7e1d2e13e164ea253c96ff94c6b547267c633.62bdb63bdd73e48783683ef662ff9071603ad938.b82d5db12b8e7acbbbf37af75c02132337e41262.63c822e2ff364698e3936a2909ec8cf85dba6522.b700fe9df43e8f165174e5476f0127ed32ea2b64.1ca15da0f855eea4c832785b7bfb252dbf468985.dacd6dbc7fe0637f14092fd4bffa1850978ec39c.343a0d25faa4c1490244d7486cdf8bd840129f25.ebe750f0ddaaae25c9cb5741c0adaef29c6329ef.37bad60f8e41d7022a534f405281c2a83fec1d67.81ab4946f8f38ac8215f80a1477cd977684e419f.24213dab7d38366b79455d737cbc3a71c5035d59.a26fccf3bda8422cc5a26d95f35be8e1bf64d290.d9c7d04f804b66a41d8cb26a5b14ca6ef374f0fa.203755231f04d0b0e6e36a9eff87f0510989b39a.36aaecf3872c123aa500845b675b6c6763f45977.e25d55d2a132d6dae66041257bb9a42746bab648.e41b2e5e7dc35db1a2ccaf6384e5fead4a525b83.99cc39c47aaf43151d3c6f28ec91eda95275211d.7da3257b8cf0769719d0e9fbb55c32949a8e4a48.473a6a54865703cf9431ea4e826db3426d15876e.9c0bd742a4a71eb90154719ffdeb282790c2bad4.1994839059338836e93a73fae4fad09e0e7c31c1.1c9c36611ac7c6bb629487ecffdfa7eabf821b45.313ca87a7048bf352986524f2671842afc7fc9df.ce06c8ffe79228a567bbf086afb1bbae40575268.579ae144a15b1dd956a7c9337f958a5f86996d3f.f279ad693a4b1982ff3f066b22660836140d9edf.1a75c2e11ba1be675c90766dc8a7f7e178faf461.f99b6f1c75422f54ae2180ecd0e57d52e5fa6985.06462b6d1bbc4333434f69a89d10f303ee5aa5c4.3d9ac9f9277f0609ce1f9893ba6432047700d7e9.a671900bddbdf5ae35a90ef1b8cdce78af132ce7.6d708006b0de08c8400105c216f01f890275499d.1c81a5a1e0b934cfb980b8651df12cc658495e40.d234dd11ce9121fae3920a89107ba54c6eae2b0e.f8a54522a23959f996f19b77331242e2542ce565.27bc0f8b1f10f6e35ef14f0c54d207948f7b438a.1e8a6aef648977bf4f5438b5c48bd0b1ad63c6fa.fe7b3e4f9a90a8617448d472c2fd894c0c5b9d9c.7a9ef1de8be46fc35ed6279afae3d1105a2689d0.41974a741ec2ec779b65326baddacc479e68dc5b.ec7dbe93d7eebae76efd26b0cece765d27c80043.b5776908ac78c0b583c181c84d007d01d4243f74.1586155b03a69d0b99133fc7934858e9b3d4c37a.60c594c46b3684faa4cc3f32dcdaa066f8afe2c8.77e01b55181479a7effdb0e51ee8f7c9e556e0cc.739752f0434e80512390714f9b3f95e13041822b.e1b65452cf289f6b7ef28b239a57dcc0decca947.2edabd3395243d3f53bebd04a488a9c44c5cfe28.f22ffbc4a7fd972bfd921fda4808960df30331f5.b8ba83d9499563ed1104944527eb2aabd3933e0b.29addc6a77b8cf69ed7df88215a6afcdc7234260.a92ede825f0f573cc8424caf3c3bd23dea8220d2.4bfea97abbe2cb71e85a63357d6eaa087bc98ee9.6fa3447194ca2839809be0c09b2b67169c3b1f88.5a9eeb0c32008c9e70f88e3e8f0d374712c62a16.97bfe1d965ffaddec44704f60ff69b7ab23cfc20.359f01a81fc64d7568681137155a802c32aaebb3.6ace0b134c7c69451a2da2a573baabd19b1ae42a.4f466bd352691d32ff4678bd401c376d6e1d9343.aeec7dc23bce27257e23fdafc2d9607ffd94e548.4480f91d2d787b9f28466ff4b485b9d334bcd435.0bcb839a5bf5f75f486e7340bf6e483498b5872f.39e39646a1053fcc7907d2f6c3cc12d53af46599.979522c3952733554ceecc803eebfaf071bb4ee3.317a7d48d011a1a0f86e17d73651f0534df4fe65.a185c4f69560858755e6db38bd1e93be082125cd.affb67470f3d49962845f453d443507eeb826dd2.4126fee52766438e3f2b6fd3c41b914a052169b2.63ed2ebe3ebfc450109a7efbad65016e54c32326.948671fcb173c6e944b59fe1321a35bd185743e6.ed5cf494f50d2fd97fc01b102be76e9ace53df11.6af4776a174643971209242f96faa7155c9d83c5.24f8148a2b29cb2bf531505c42f9ceb7ca5986ce.2134e24100d440999f8124037cc37d10e74e91d8.062b129c72d9451e8bf6323e928be15d5cdc6814.4aea0f927b0a2e0443c09bd742c8de0ce36cb01d.20c83afe26c18dcd049acc7c0cf3ee0f9793b67b.bd077b38d04f010d64722374a63644e6738fdf8e.8a7ce5d67d5353627f98bb4306d1288abead9a8a.b77e848b01ffef347170e36d92648dacc56ab1a8.b356e1631ba103b3e5ca5d5a2d3a5735d7d7486a.41f88a95d0a7579a09d05f263270349e8c091f18.7f9e68663b065a0cb283166c8da5a7f8ca6fb3f8.23ff936ac36f8eec792b78a6a9c49fcc1561aa12.9ee63e595659dbc42fd8dda22e82f587a4a92bb1.1db9631404d7660983426ea15674ae898a6752e0.cb173a88aaf843d02d6f4182851b19eb0ee06e7e.a412de4a5aae42a94e83fb30b600a5c3b773467b.629d795d492b2a2da7ee51ff5f86a5b5c54cb046.07877abf81de2ddff5e51bb7aed964ba5c7b4a14.c032c3c7a4ea896be63703713e55262f101134f5.d63b4897f825ecf195754b70b6f7852f5e93eea0.ec684caa583b9678ad6b585e205ac3ef46624023.b1db99c1b1efcefdddceaa0b2d225158b98b7ee0.76d8cd9f4830131a1fef2d86523747c1e8df29d1.8b237bee3063a39ada3d4487e9c6e704d77ab802.5a78c2399e4af0997ebedbcbe60fd08bff4495c2.85dbde9a3ac1e3b49cf2694e5d647d2bce271943.bc7cd39d6d56dd3ec6390275bbfde08ae641f90d.92a58bdbadf119d515468d349b7fa52a1a0ef4b2.7dee988b414768bfb7aea1bf096f5413f48061a6.e0a9408d10e9fc78c3c2df8bc8958be0a14da287.ff71c6acd9999d005c3c04d35597bc7ab4f7fa8b.7b1ac676e9cac22e15463d30520c786beb882e7c.f726293552523674619fc47872685b3bcc1298de.53be0a30584ee66d4662f6612df38b9b89b677fd.5439c12d71b71d1231b918b382ec89f5c88db291.d1184313769a05a0058dc1f75ebb89c0c59fc8dd.6375b0916f4f981a0f69eeb0ea9ef0f7d066c163.1e3f92985c7109aca5fadcd10f76d4af56fed0f6.59ed8de770342c2ca1542b9d3128112fa8bf38fd.7b0da29db59a8db94c2f4a29a2b2f973169557c8.41fcd9c409cb542d5877236c1b91a5d336ae1652.a671fe0ab9445ebf24b8868aca2bfc74dbb5fd6a.276c8c8d1107faed0708092f148c71bc095769fe.99d244fccf9bbbabc5b5af9cd87962ea07f12c13.b85eb81d93fc8733e802a7f05a62c39365bcdc2d`
          .split(`.`),
      fork: null,
      land: null,
    }, {
      name: `line/release-1.2`,
      kind: `line`,
      gate: `release-1.2`,
      base: `main`,
      tip: `29e94ae38c4e6d3ab927700827bca293d783b4f9`,
      commits: [
        `29e94ae38c4e6d3ab927700827bca293d783b4f9`,
        `28cc4a85388a525bea0d2c122a911d02f39960d0`,
        `27956948ad99b45d193164a9d48f7040ffe64063`,
        `661b5896f85ae09067b7f3350b08c2d52d68ff30`,
        `66371a250d48579a1e5f3b6635b77a293ef08e73`,
        `a127f905891de2601d49d95175409cd934477bc3`,
      ],
      fork: `9813453b92954a101dca506499e2f3371cc9bd7c`,
      land: null,
    }, {
      name: `worker/fixed-items-housekeeping`,
      kind: `worker`,
      base: `main`,
      tip: `dc1e12af78df2960342a1f09e58f119750651d15`,
      commits: [`dc1e12af78df2960342a1f09e58f119750651d15`, `bd721afc00fb63efd8b3385059266e16551435ac`],
      fork: `e765a04234150be04e24937b64a7ca6bcb1b3e4b`,
      land: `b57efc35d9450915420b27ec3f1569888a1af1c0`,
    }, {
      name: `worker/ui-home-rail`,
      kind: `worker`,
      base: `line/release-1.2`,
      tip: `29e94ae38c4e6d3ab927700827bca293d783b4f9`,
      commits: [],
      fork: `29e94ae38c4e6d3ab927700827bca293d783b4f9`,
      land: null,
    }, {
      name: `worker/ui-metrics`,
      kind: `worker`,
      base: `line/release-1.2`,
      tip: `29e94ae38c4e6d3ab927700827bca293d783b4f9`,
      commits: [],
      fork: `29e94ae38c4e6d3ab927700827bca293d783b4f9`,
      land: null,
    }, {
      name: `worker/ui-plugin-tabs`,
      kind: `worker`,
      base: `line/release-1.2`,
      tip: `28cc4a85388a525bea0d2c122a911d02f39960d0`,
      commits: [],
      fork: `28cc4a85388a525bea0d2c122a911d02f39960d0`,
      land: `29e94ae38c4e6d3ab927700827bca293d783b4f9`,
    }],
    commits: JSON.parse(
      `{"0d698f4443340ae88ecfbfbd99f9f88045048a6f":{"t":1793646724,"subject":"File: the new UI drops a change that arrives while the summary loads"},"63d9fd8ee21e1951a4e09fd8a8dc311a898742a7":{"t":1793645785,"subject":"Land coordinator/ui-subgoals"},"54c4621483515ae977bbe1c4489ceb2842d1575f":{"t":1793644858,"subject":"File: enforce trunk-only naima.json writes on lines"},"9813453b92954a101dca506499e2f3371cc9bd7c":{"t":1793643907,"subject":"Note the stance's method proposal as done in the stance"},"fdeff89318bc9abf55aa1f6180c99d52bfc19554":{"t":1793643640,"subject":"File a goal's own sub-goals"},"382ac352c54c7d6ac55561e5be9b20fe1abe44ec":{"t":1793643560,"subject":"Keep the Naima UI design record with its acceptance test"},"513fd5ecfa16e9385543d8e6b755449b104c6d1a":{"t":1793643472,"subject":"File the acceptance test: the built UI matches or exceeds its prototypes"},"c0269826faa091b79668b9002e9de0bf37434a51":{"t":1793643354,"subject":"Land coordinator/star-report"},"972dbcdadf53acf9c2bcb5e5a96896986d7e2d95":{"t":1793643313,"subject":"Decide the Naima UI home screen: Column with the Rail, Near"},"504d019ca93c7294793802d770bd5679e627f4fd":{"t":1793643190,"subject":"Decide the Naima UI metrics screen: Spark"},"3ce510bbe986d4eeaf50518e1201392e073fa3c8":{"t":1793642948,"subject":"Add the first draft of the STAR report on UI design methods"},"0e83493dd3c606bcdfdad2011f743e20a38c4f5c":{"t":1793642804,"subject":"File two UI requests: the stance proposes its design method; plugin tabs in the new UI"},"3be8f03173a49fc61c2e71d0fceab26aa8dd5706":{"t":1793642457,"subject":"File the paper epic on the step-wise UI design method"},"f4b7dca28603fd8b853427149f6ff68c7d5ffd2a":{"t":1793642402,"subject":"File the Naima UI state explorer for release 1.2"},"61259e05f3b24d407944472ffaefd1e42fb1e248":{"t":1793632404,"subject":"Decide the Naima UI widget shapes: Soft"},"91cd122a43b6d19a25d14992c968def7d56aa57d":{"t":1793626544,"subject":"Decide the Naima UI typography: Inter"},"fca325feee1e29f0cf0fff7ef5dcb229df3af043":{"t":1793626331,"subject":"Decide the Naima UI palette: Crisp"},"2f6442766340601e99a24575f4d9c131d337b01e":{"t":1793626189,"subject":"Decide the Naima UI mood board: Frost"},"37bdfe208ecf096727f5941509aa3f7e224067ef":{"t":1793621988,"subject":"Record step C of development lines"},"2f41eca0bee2cdbae5a648871d6d0786655a7e31":{"t":1793621913,"subject":"Rewrite the git hooks for this Naima"},"1a9423af267005865faf0ae86b2ebf42ff2a227d":{"t":1793615803,"subject":"File the Windows application-control block on ltsconvert"},"fd7103080f0a6c1425921285e7a3c11f390a8a49":{"t":1793615650,"subject":"File the owner's naima ui requirements and stance milestones"},"cfdfd5265517f4ff0b4e69376c2e9a3bc57c1443":{"t":1793615122,"subject":"File the bug on agents waiting blind on long-timeout commands"},"26b85cd7ec9e3974dfae006c0964f06371794471":{"t":1793614965,"subject":"File parallel development lines with the owner's design decisions"},"2c98b4f7981daeae8a8ceb64b82fd0a3aaf92dce":{"t":1793611842,"subject":"Release stale claims"},"345ee8badd2ac614844f826ccf1bb3d41d3d35cd":{"t":1793611840,"subject":"Close 28 finished bookkeeping and review todos with their reasons"},"a0089eced1f2c7a25c914159cb21796bedc970bf":{"t":1793611803,"subject":"Record b57efc35d945 in the items it closes"},"b57efc35d9450915420b27ec3f1569888a1af1c0":{"t":1793611802,"subject":"Land worker/fixed-items-housekeeping"},"e765a04234150be04e24937b64a7ca6bcb1b3e4b":{"t":1793610494,"subject":"Close the todo for answering outside issue 6"},"420f89ab1623ece61cca4036022d9a4873a34cf9":{"t":1793610486,"subject":"Land coordinator/answer-outside-issue-6-naima-open-fails"},"db299f10302d90ac6417dd8b1ae869d5d7600040":{"t":1793610388,"subject":"Link and close outside issues 4, 5 and 6"},"87806613dc7ef7be7b4e93e2bddb2c5b75e7d054":{"t":1793605870,"subject":"Prove and close the remaining Windows test bugs with the full Windows suite run"},"80c753ce2ed2731704ac25a4baf2a15867b2246c":{"t":1793605772,"subject":"naima close: naima-tracker/naima-data"},"967a1df6c729da601c2fd9bd98ec782e30888cb4":{"t":1793605705,"subject":"Record 9da6ec370e04 in the items it closes"},"9da6ec370e04b31af055f0ee022fe969249cf4f3":{"t":1793605704,"subject":"Land coordinator/windows-test-fixes"},"e071c530cbace7d721f025c4812e5ac247563d90":{"t":1793571717,"subject":"File the Windows test-suite failures"},"db1c7d71b1da745b55863b81ff29d3ee2691435b":{"t":1793571429,"subject":"naima close: naima-tracker/naima-data"},"95de6906a060fe48a2922351b5294df5cc86360f":{"t":1793571403,"subject":"Record a0256f03fd21 in the items it closes"},"a0256f03fd21b751fe6f958204949e318e338c9c":{"t":1793571402,"subject":"Land worker/naima-check-windows-reports-every-worktree-made"},"1c6ec13660258e6b66446dd6c1c8bc4bf272328c":{"t":1793571363,"subject":"Note the Windows reproduction of the worktrees-folder bug"},"810368c8a4e0c3f173ae2b8a425b8b741e55b0b9":{"t":1793562683,"subject":"Record c70bec801440 in the items it closes"},"c70bec801440185a33f5388622ec9ffcaaf4cd6e":{"t":1793562681,"subject":"Land coordinator/update-naima-49041d657284"},"ccb51ac1e7afa3355227210d735e8d332b5c85c6":{"t":1793562531,"subject":"naima close: naima-tracker/naima-data"},"eeb0e8ae0fc79f0de759575ff6bc5053f066a32d":{"t":1793562243,"subject":"Record cb6ec7e2be37 in the items it closes"},"cb6ec7e2be37f2dda723a7ea601b1ae02926cdb6":{"t":1793562242,"subject":"Land coordinator/fix-eight-bugs"},"d160033a2f6a61f28f207068b39fdcd5416b7053":{"t":1793558975,"subject":"Record bd611831a082 in the items it closes"},"bd611831a08279354587bead9283c918f246cff4":{"t":1793558974,"subject":"Land coordinator/update-naima-74175df"},"52016087cc67cf930b01f2a94966da5d74cd8c58":{"t":1793558833,"subject":"naima close: naima-tracker/naima-data"},"ddff478c1f96d9ee802dab117b0d641cc4d44a06":{"t":1793558785,"subject":"Record f5084088f9e9 in the items it closes"},"f5084088f9e97f4dd6e23297d6ebaff8de293fab":{"t":1793558784,"subject":"Land coordinator/stale-proof"},"a33c3f264bf4365395aca4631fafdac619c5ee74":{"t":1793558757,"subject":"naima close: naima-tracker/naima-data"},"387cc020b998e6eb56f9bb15da79b658fc032bb4":{"t":1793558663,"subject":"Record 478aaf03c7f0 in the items it closes"},"478aaf03c7f08881db5d3ce41b42d81a96d8374a":{"t":1793558662,"subject":"Land coordinator/finalize-three-decisions"},"1c32e8ebe7b5c6ab8629f0a008190856a875f04d":{"t":1793556070,"subject":"Decide to leave the workshop's history as it is"},"72866d23fd8a2068dcd57e233ddacc8661954c1c":{"t":1793555998,"subject":"Decide and do: delete the three release-check test checkouts on the Windows host"},"00c12130f56efc09b2949a416fa2daa431d8c26d":{"t":1793555315,"subject":"Decide that --no-progress requires an explicit --stale, and file the work"},"017e67edec7ca408093c298bbf0d42d2fa5c5b7e":{"t":1793555196,"subject":"Decide that the visibility check and verify --host join the network-only list, and file the work"},"fac896078c95df99c8a590a9c427dcae9d1e8407":{"t":1793550850,"subject":"Decide how naima fix handles a refused landing: stop where the normal path stops, and file the work"},"241b3297f370960157d46c16582e328dd3d7d70c":{"t":1793535413,"subject":"naima close: naima-tracker/naima-data"},"923c44ce03c1b06b47f30344ea033cdf9b912eb0":{"t":1793535380,"subject":"Record 26139238b242 in the items it closes"},"29e94ae38c4e6d3ab927700827bca293d783b4f9":{"t":1793648256,"subject":"Land worker/ui-state-explorer"},"28cc4a85388a525bea0d2c122a911d02f39960d0":{"t":1793647556,"subject":"Land worker/ui-live-server"},"27956948ad99b45d193164a9d48f7040ffe64063":{"t":1793645718,"subject":"Land worker/stance-adds-own-milestones-goal-steps-method"},"661b5896f85ae09067b7f3350b08c2d52d68ff30":{"t":1793645261,"subject":"Land worker/ui-skeleton"},"66371a250d48579a1e5f3b6635b77a293ef08e73":{"t":1793644580,"subject":"Land sync/release-1.2"},"a127f905891de2601d49d95175409cd934477bc3":{"t":1793621921,"subject":"Open line/release-1.2"},"dc1e12af78df2960342a1f09e58f119750651d15":{"t":1793611801,"subject":"Release the claim before landing"},"bd721afc00fb63efd8b3385059266e16551435ac":{"t":1793611722,"subject":"Tracker: close or explain every item with fixedOn set"},"c4351cbcffda851bba25c69cccfbd75043180e0f":{"t":1793510180,"subject":"Earlier work 219: the history before the window"},"b2a78a1fdf98999479b5220ca80607e926e32ad5":{"t":1793484980,"subject":"Earlier work 218: the history before the window"},"4e72d6dc48e4dc183c4f43bd811e1ad6d12dac5b":{"t":1793459780,"subject":"Earlier work 217: the history before the window"},"fbc9bca736f67cbe2b21c8feea9ea26fad7d3dbc":{"t":1793434580,"subject":"Earlier work 216: the history before the window"},"39035e832711c0145c91a0bdb7da206d0934fa37":{"t":1793409380,"subject":"Earlier work 215: the history before the window"},"d48dd99ef20d7bb89b92656668eb1f11ba049dde":{"t":1793384180,"subject":"Earlier work 214: the history before the window"},"646dba69a7d48fdee28099f34b58e582434e0db4":{"t":1793358980,"subject":"Earlier work 213: the history before the window"},"d2f4e9f4d8e3ad6694c141f56520cefd1c300517":{"t":1793333780,"subject":"Earlier work 212: the history before the window"},"cf0159aa587464065fbd8eacd8b8e473edfbe9d9":{"t":1793308580,"subject":"Earlier work 211: the history before the window"},"3b6e2fc56f99a779b6689722ec5f11ce99f56380":{"t":1793283380,"subject":"Earlier work 210: the history before the window"},"21615dccaf824f411948b6a50b46497b2791d8ec":{"t":1793258180,"subject":"Earlier work 209: the history before the window"},"aa1c1c7f34b32b3fb65e9e8a8ab704ba7165f17d":{"t":1793232980,"subject":"Earlier work 208: the history before the window"},"3b08fb4ae252fb1970ab6e1205582ee81d834775":{"t":1793207780,"subject":"Earlier work 207: the history before the window"},"cd71e26b28fecf9dc6736e0cdf3652a9974cf09f":{"t":1793182580,"subject":"Earlier work 206: the history before the window"},"5bb2ae43f3d6504fca2d679ee0b49ceceb1c90c7":{"t":1793157380,"subject":"Earlier work 205: the history before the window"},"395f2d57225f9d2adbc320792c7021c55edebb63":{"t":1793132180,"subject":"Earlier work 204: the history before the window"},"fe3b60a53b736dddf8d9e6d4bd713c1ff19f822c":{"t":1793106980,"subject":"Earlier work 203: the history before the window"},"500844fbefef15b88a36b5c00c16683a8b911197":{"t":1793081780,"subject":"Earlier work 202: the history before the window"},"37ad995469283e673c8ad5db61edcab5a85eddbe":{"t":1793056580,"subject":"Earlier work 201: the history before the window"},"8e2732cafdd5147b01fc5dfa473a82e5cb6df458":{"t":1793031380,"subject":"Earlier work 200: the history before the window"},"841b409cf49c40ff1a160956369282adf10daaca":{"t":1793006180,"subject":"Earlier work 199: the history before the window"},"719bcaf556b4c98b3b2d717684cea22994c8393a":{"t":1792980980,"subject":"Earlier work 198: the history before the window"},"f711c6935af960bda3c9b1212fc8b45c949a0489":{"t":1792955780,"subject":"Earlier work 197: the history before the window"},"6d7371fdc24ad019a4320a5aa4e407fb5c3a10ff":{"t":1792930580,"subject":"Earlier work 196: the history before the window"},"880243e017ec790d7e6adecf896ce3024b000ed3":{"t":1792905380,"subject":"Earlier work 195: the history before the window"},"03c1177a00904199957fa9de6dd19cc1af0a0d81":{"t":1792880180,"subject":"Earlier work 194: the history before the window"},"75d3cfe2fdf4a921fc8dbc6720e3844c184886d8":{"t":1792854980,"subject":"Earlier work 193: the history before the window"},"e878bb2a003b92647562bfebbadffc0e6253b2b1":{"t":1792829780,"subject":"Earlier work 192: the history before the window"},"502b30c55c6e92a6cf8cce620485b5e50e106ad5":{"t":1792804580,"subject":"Earlier work 191: the history before the window"},"7466b23c5d5ac923d27da350b517be6aeee9093d":{"t":1792779380,"subject":"Earlier work 190: the history before the window"},"4c2e40ea8ad0a35fb678334e6a57186e6ebc469c":{"t":1792754180,"subject":"Earlier work 189: the history before the window"},"32a6cf380b12032d4b717d73a04d04899a1e01c3":{"t":1792728980,"subject":"Earlier work 188: the history before the window"},"4053f1b87197c11171930be601fdcb01763a6cf1":{"t":1792703780,"subject":"Earlier work 187: the history before the window"},"24df1d6fcfc8537791174cd6ac493dce67b22c81":{"t":1792678580,"subject":"Earlier work 186: the history before the window"},"4ad954fcb722fb3ef9a97c498ea34bab508b9db7":{"t":1792653380,"subject":"Earlier work 185: the history before the window"},"0f1f2adc5aaf7bd9b4ce5c11084c28fe34c745be":{"t":1792628180,"subject":"Earlier work 184: the history before the window"},"8be7452910a6c119bb5684866ec5e77a906671c7":{"t":1792602980,"subject":"Earlier work 183: the history before the window"},"27894946e75e2bf5e591b6cabdd5db0f5ddd0a5f":{"t":1792577780,"subject":"Earlier work 182: the history before the window"},"7333026a899b5d8ffd5a3bf69fb92aad349aee74":{"t":1792552580,"subject":"Earlier work 181: the history before the window"},"34987f15992d8f1ab93906aecf60c05037d1c909":{"t":1792527380,"subject":"Earlier work 180: the history before the window"},"7477c921752a3e981421a2745f2f67722e77310b":{"t":1792502180,"subject":"Earlier work 179: the history before the window"},"92c24d1364aba28061fdea12aa975ea0f3bb3318":{"t":1792476980,"subject":"Earlier work 178: the history before the window"},"5e7bac1f64cc208d0e5ca1be7250d5cbead71d22":{"t":1792451780,"subject":"Earlier work 177: the history before the window"},"8371580211e5c9c5edd6261a58319dcff72cd7f3":{"t":1792426580,"subject":"Earlier work 176: the history before the window"},"ba81352fd4c47d31698010a9faee7e84184c972d":{"t":1792401380,"subject":"Earlier work 175: the history before the window"},"27b8170224779ef5b10cb652523a83388c534a1f":{"t":1792376180,"subject":"Earlier work 174: the history before the window"},"d92e0608022604e3503dba3641b965b165f84dce":{"t":1792350980,"subject":"Earlier work 173: the history before the window"},"636f2890f8a879099e1d08a300c0895eb88c4107":{"t":1792325780,"subject":"Earlier work 172: the history before the window"},"56160210795e223151d6184c9931f7ebcc323943":{"t":1792300580,"subject":"Earlier work 171: the history before the window"},"d95c8e08d3aa0b893667b8e43d33b9a735f58b24":{"t":1792275380,"subject":"Earlier work 170: the history before the window"},"04b4036b270d2c10a638fbbae8afab3ff944485d":{"t":1792250180,"subject":"Earlier work 169: the history before the window"},"92fe80f180e7258cd394cab615dcffe937380ffd":{"t":1792224980,"subject":"Earlier work 168: the history before the window"},"650f4cf33ff4c5d6a1340aa31a736270eaef966a":{"t":1792199780,"subject":"Earlier work 167: the history before the window"},"2d0bd0946dc39626798cd01a98a65102c587e2de":{"t":1792174580,"subject":"Earlier work 166: the history before the window"},"bb8eb38c30b42d29467b56faefbf51fa8916d584":{"t":1792149380,"subject":"Earlier work 165: the history before the window"},"e5fd737022980cc1a132799337ab47ec7b0ced8d":{"t":1792124180,"subject":"Earlier work 164: the history before the window"},"d92e807a3c38260dacc6a63a1d8eb5a094e9b452":{"t":1792098980,"subject":"Earlier work 163: the history before the window"},"533f4b8135946a8a6155879344b42a2b9f432e70":{"t":1792073780,"subject":"Earlier work 162: the history before the window"},"d598bbd5a7a64486758d113ecc9adec9498dc9bb":{"t":1792048580,"subject":"Earlier work 161: the history before the window"},"7d9da4e8fee8f20f49ed5132c2c82323372dde6f":{"t":1792023380,"subject":"Earlier work 160: the history before the window"},"d5d2608b2731e833b77c645e4ccbbd5c9449dfe1":{"t":1791998180,"subject":"Earlier work 159: the history before the window"},"11e2064c78161e2670eff743908bdeaf9f6212ab":{"t":1791972980,"subject":"Earlier work 158: the history before the window"},"be7d145e3af51d1c7f10327ac99e4b069305964e":{"t":1791947780,"subject":"Earlier work 157: the history before the window"},"15c7e436733ea2364b00a99d8cd94ffde7bdbcb3":{"t":1791922580,"subject":"Earlier work 156: the history before the window"},"106bbdf7e6e0bbaa59ba726cfe7e58647da85b09":{"t":1791897380,"subject":"Earlier work 155: the history before the window"},"b4ce1df7275f7ed43eb242ca20be67885ba2882c":{"t":1791872180,"subject":"Earlier work 154: the history before the window"},"8c5998c5ec6b8907e267310ac2b3763475eb4a27":{"t":1791846980,"subject":"Earlier work 153: the history before the window"},"229147c93719ebdc7fd2db9c08afeac88e8de74a":{"t":1791821780,"subject":"Earlier work 152: the history before the window"},"c7f8350a50e931dee6be77ab5211da78f2e42088":{"t":1791796580,"subject":"Earlier work 151: the history before the window"},"ba65067683a61bb08ebe19491d748b8be361864e":{"t":1791771380,"subject":"Earlier work 150: the history before the window"},"7b9c2cbfda0c6927cd0398050f7f64fd6721b7e0":{"t":1791746180,"subject":"Earlier work 149: the history before the window"},"f5d3dbfbe5dca3bf1114abc4e60780a3c99a86e0":{"t":1791720980,"subject":"Earlier work 148: the history before the window"},"222ca85b27679b0ade74f25b5666ce0a92270353":{"t":1791695780,"subject":"Earlier work 147: the history before the window"},"dc0cde06a12f6bd66a7c5b8bc36070f331fcc933":{"t":1791670580,"subject":"Earlier work 146: the history before the window"},"6986029057f3ebcfe5caf3066b652221f865078f":{"t":1791645380,"subject":"Earlier work 145: the history before the window"},"08f46f4eecbb2680785310d03d820244fd871bf2":{"t":1791620180,"subject":"Earlier work 144: the history before the window"},"77a8a9885b2ad3407a7aa93ad394cfded91b172d":{"t":1791594980,"subject":"Earlier work 143: the history before the window"},"b0b0b9301a57c99721208c9c12c33710ae471dad":{"t":1791569780,"subject":"Earlier work 142: the history before the window"},"b7080c7aba43ebec6b6d23136daccd7247612f4e":{"t":1791544580,"subject":"Earlier work 141: the history before the window"},"52af2964b62323e4d05954aea83767297e36c36b":{"t":1791519380,"subject":"Earlier work 140: the history before the window"},"b437647dc1ed1ff91d40950850e29c0f97f1d98f":{"t":1791494180,"subject":"Earlier work 139: the history before the window"},"563cba0513c01722f492f91c7eca4ef35c5d394b":{"t":1791468980,"subject":"Earlier work 138: the history before the window"},"09d6ea3f866345c2d94a657f36b24d58e73daf97":{"t":1791443780,"subject":"Earlier work 137: the history before the window"},"4f31150b298d97a558b1a419cba7cfe14ba201cf":{"t":1791418580,"subject":"Earlier work 136: the history before the window"},"f381e7657750d1a7c9c6ca2f8e9545eb94ea056b":{"t":1791393380,"subject":"Earlier work 135: the history before the window"},"2e73a0c84b99eaa747c12baed9d31250936f5884":{"t":1791368180,"subject":"Earlier work 134: the history before the window"},"fdff9aedb5d130046b2788373b2498305af26b23":{"t":1791342980,"subject":"Earlier work 133: the history before the window"},"4b2440c11751ffff0135efe0ef04fa9b94cb46dd":{"t":1791317780,"subject":"Earlier work 132: the history before the window"},"d1ae912ddde7833ed2c3425e40d87c7de782e5d2":{"t":1791292580,"subject":"Earlier work 131: the history before the window"},"983df885853216380a81a28c0f171a2cd861e765":{"t":1791267380,"subject":"Earlier work 130: the history before the window"},"6a439536e9d55dfa8359d6b5f26be8beba13f9bc":{"t":1791242180,"subject":"Earlier work 129: the history before the window"},"2315870bc7ecd0e041f6e0cd37d24191f7d7f3c5":{"t":1791216980,"subject":"Earlier work 128: the history before the window"},"c48f88a30043f487dec1c63aa8dc7155c6160be7":{"t":1791191780,"subject":"Earlier work 127: the history before the window"},"1f4f66195b37279983ada38c39e0e72fd23a7253":{"t":1791166580,"subject":"Earlier work 126: the history before the window"},"fd47c2cc13c985d66b2eeff15ae6b80e8ea44a3c":{"t":1791141380,"subject":"Earlier work 125: the history before the window"},"65a41968e5576c4ab70580f82c2ed311e2a83e3c":{"t":1791116180,"subject":"Earlier work 124: the history before the window"},"2196456ec54ea9b4642ef88154cd4a22cbe0555e":{"t":1791090980,"subject":"Earlier work 123: the history before the window"},"64cd12b8048fe3f8168be59fc87c7c7760ae4fb5":{"t":1791065780,"subject":"Earlier work 122: the history before the window"},"882a0ddce74bc6b8d6a0f9a2131504f50c2b70e1":{"t":1791040580,"subject":"Earlier work 121: the history before the window"},"b48ef31fa32a671baaf486d9a9dcc78c1d133a01":{"t":1791015380,"subject":"Earlier work 120: the history before the window"},"27b17aeb196c8a59b41c353235997663944ea69b":{"t":1790990180,"subject":"Earlier work 119: the history before the window"},"5ee7e1d2e13e164ea253c96ff94c6b547267c633":{"t":1790964980,"subject":"Earlier work 118: the history before the window"},"62bdb63bdd73e48783683ef662ff9071603ad938":{"t":1790939780,"subject":"Earlier work 117: the history before the window"},"b82d5db12b8e7acbbbf37af75c02132337e41262":{"t":1790914580,"subject":"Earlier work 116: the history before the window"},"63c822e2ff364698e3936a2909ec8cf85dba6522":{"t":1790889380,"subject":"Earlier work 115: the history before the window"},"b700fe9df43e8f165174e5476f0127ed32ea2b64":{"t":1790864180,"subject":"Earlier work 114: the history before the window"},"1ca15da0f855eea4c832785b7bfb252dbf468985":{"t":1790838980,"subject":"Earlier work 113: the history before the window"},"dacd6dbc7fe0637f14092fd4bffa1850978ec39c":{"t":1790813780,"subject":"Earlier work 112: the history before the window"},"343a0d25faa4c1490244d7486cdf8bd840129f25":{"t":1790788580,"subject":"Earlier work 111: the history before the window"},"ebe750f0ddaaae25c9cb5741c0adaef29c6329ef":{"t":1790763380,"subject":"Earlier work 110: the history before the window"},"37bad60f8e41d7022a534f405281c2a83fec1d67":{"t":1790738180,"subject":"Earlier work 109: the history before the window"},"81ab4946f8f38ac8215f80a1477cd977684e419f":{"t":1790712980,"subject":"Earlier work 108: the history before the window"},"24213dab7d38366b79455d737cbc3a71c5035d59":{"t":1790687780,"subject":"Earlier work 107: the history before the window"},"a26fccf3bda8422cc5a26d95f35be8e1bf64d290":{"t":1790662580,"subject":"Earlier work 106: the history before the window"},"d9c7d04f804b66a41d8cb26a5b14ca6ef374f0fa":{"t":1790637380,"subject":"Earlier work 105: the history before the window"},"203755231f04d0b0e6e36a9eff87f0510989b39a":{"t":1790612180,"subject":"Earlier work 104: the history before the window"},"36aaecf3872c123aa500845b675b6c6763f45977":{"t":1790586980,"subject":"Earlier work 103: the history before the window"},"e25d55d2a132d6dae66041257bb9a42746bab648":{"t":1790561780,"subject":"Earlier work 102: the history before the window"},"e41b2e5e7dc35db1a2ccaf6384e5fead4a525b83":{"t":1790536580,"subject":"Earlier work 101: the history before the window"},"99cc39c47aaf43151d3c6f28ec91eda95275211d":{"t":1790511380,"subject":"Earlier work 100: the history before the window"},"7da3257b8cf0769719d0e9fbb55c32949a8e4a48":{"t":1790486180,"subject":"Earlier work 99: the history before the window"},"473a6a54865703cf9431ea4e826db3426d15876e":{"t":1790460980,"subject":"Earlier work 98: the history before the window"},"9c0bd742a4a71eb90154719ffdeb282790c2bad4":{"t":1790435780,"subject":"Earlier work 97: the history before the window"},"1994839059338836e93a73fae4fad09e0e7c31c1":{"t":1790410580,"subject":"Earlier work 96: the history before the window"},"1c9c36611ac7c6bb629487ecffdfa7eabf821b45":{"t":1790385380,"subject":"Earlier work 95: the history before the window"},"313ca87a7048bf352986524f2671842afc7fc9df":{"t":1790360180,"subject":"Earlier work 94: the history before the window"},"ce06c8ffe79228a567bbf086afb1bbae40575268":{"t":1790334980,"subject":"Earlier work 93: the history before the window"},"579ae144a15b1dd956a7c9337f958a5f86996d3f":{"t":1790309780,"subject":"Earlier work 92: the history before the window"},"f279ad693a4b1982ff3f066b22660836140d9edf":{"t":1790284580,"subject":"Earlier work 91: the history before the window"},"1a75c2e11ba1be675c90766dc8a7f7e178faf461":{"t":1790259380,"subject":"Earlier work 90: the history before the window"},"f99b6f1c75422f54ae2180ecd0e57d52e5fa6985":{"t":1790234180,"subject":"Earlier work 89: the history before the window"},"06462b6d1bbc4333434f69a89d10f303ee5aa5c4":{"t":1790208980,"subject":"Earlier work 88: the history before the window"},"3d9ac9f9277f0609ce1f9893ba6432047700d7e9":{"t":1790183780,"subject":"Earlier work 87: the history before the window"},"a671900bddbdf5ae35a90ef1b8cdce78af132ce7":{"t":1790158580,"subject":"Earlier work 86: the history before the window"},"6d708006b0de08c8400105c216f01f890275499d":{"t":1790133380,"subject":"Earlier work 85: the history before the window"},"1c81a5a1e0b934cfb980b8651df12cc658495e40":{"t":1790108180,"subject":"Earlier work 84: the history before the window"},"d234dd11ce9121fae3920a89107ba54c6eae2b0e":{"t":1790082980,"subject":"Earlier work 83: the history before the window"},"f8a54522a23959f996f19b77331242e2542ce565":{"t":1790057780,"subject":"Earlier work 82: the history before the window"},"27bc0f8b1f10f6e35ef14f0c54d207948f7b438a":{"t":1790032580,"subject":"Earlier work 81: the history before the window"},"1e8a6aef648977bf4f5438b5c48bd0b1ad63c6fa":{"t":1790007380,"subject":"Earlier work 80: the history before the window"},"fe7b3e4f9a90a8617448d472c2fd894c0c5b9d9c":{"t":1789982180,"subject":"Earlier work 79: the history before the window"},"7a9ef1de8be46fc35ed6279afae3d1105a2689d0":{"t":1789956980,"subject":"Earlier work 78: the history before the window"},"41974a741ec2ec779b65326baddacc479e68dc5b":{"t":1789931780,"subject":"Earlier work 77: the history before the window"},"ec7dbe93d7eebae76efd26b0cece765d27c80043":{"t":1789906580,"subject":"Earlier work 76: the history before the window"},"b5776908ac78c0b583c181c84d007d01d4243f74":{"t":1789881380,"subject":"Earlier work 75: the history before the window"},"1586155b03a69d0b99133fc7934858e9b3d4c37a":{"t":1789856180,"subject":"Earlier work 74: the history before the window"},"60c594c46b3684faa4cc3f32dcdaa066f8afe2c8":{"t":1789830980,"subject":"Earlier work 73: the history before the window"},"77e01b55181479a7effdb0e51ee8f7c9e556e0cc":{"t":1789805780,"subject":"Earlier work 72: the history before the window"},"739752f0434e80512390714f9b3f95e13041822b":{"t":1789780580,"subject":"Earlier work 71: the history before the window"},"e1b65452cf289f6b7ef28b239a57dcc0decca947":{"t":1789755380,"subject":"Earlier work 70: the history before the window"},"2edabd3395243d3f53bebd04a488a9c44c5cfe28":{"t":1789730180,"subject":"Earlier work 69: the history before the window"},"f22ffbc4a7fd972bfd921fda4808960df30331f5":{"t":1789704980,"subject":"Earlier work 68: the history before the window"},"b8ba83d9499563ed1104944527eb2aabd3933e0b":{"t":1789679780,"subject":"Earlier work 67: the history before the window"},"29addc6a77b8cf69ed7df88215a6afcdc7234260":{"t":1789654580,"subject":"Earlier work 66: the history before the window"},"a92ede825f0f573cc8424caf3c3bd23dea8220d2":{"t":1789629380,"subject":"Earlier work 65: the history before the window"},"4bfea97abbe2cb71e85a63357d6eaa087bc98ee9":{"t":1789604180,"subject":"Earlier work 64: the history before the window"},"6fa3447194ca2839809be0c09b2b67169c3b1f88":{"t":1789578980,"subject":"Earlier work 63: the history before the window"},"5a9eeb0c32008c9e70f88e3e8f0d374712c62a16":{"t":1789553780,"subject":"Earlier work 62: the history before the window"},"97bfe1d965ffaddec44704f60ff69b7ab23cfc20":{"t":1789528580,"subject":"Earlier work 61: the history before the window"},"359f01a81fc64d7568681137155a802c32aaebb3":{"t":1789503380,"subject":"Earlier work 60: the history before the window"},"6ace0b134c7c69451a2da2a573baabd19b1ae42a":{"t":1789478180,"subject":"Earlier work 59: the history before the window"},"4f466bd352691d32ff4678bd401c376d6e1d9343":{"t":1789452980,"subject":"Earlier work 58: the history before the window"},"aeec7dc23bce27257e23fdafc2d9607ffd94e548":{"t":1789427780,"subject":"Earlier work 57: the history before the window"},"4480f91d2d787b9f28466ff4b485b9d334bcd435":{"t":1789402580,"subject":"Earlier work 56: the history before the window"},"0bcb839a5bf5f75f486e7340bf6e483498b5872f":{"t":1789377380,"subject":"Earlier work 55: the history before the window"},"39e39646a1053fcc7907d2f6c3cc12d53af46599":{"t":1789352180,"subject":"Earlier work 54: the history before the window"},"979522c3952733554ceecc803eebfaf071bb4ee3":{"t":1789326980,"subject":"Earlier work 53: the history before the window"},"317a7d48d011a1a0f86e17d73651f0534df4fe65":{"t":1789301780,"subject":"Earlier work 52: the history before the window"},"a185c4f69560858755e6db38bd1e93be082125cd":{"t":1789276580,"subject":"Earlier work 51: the history before the window"},"affb67470f3d49962845f453d443507eeb826dd2":{"t":1789251380,"subject":"Earlier work 50: the history before the window"},"4126fee52766438e3f2b6fd3c41b914a052169b2":{"t":1789226180,"subject":"Earlier work 49: the history before the window"},"63ed2ebe3ebfc450109a7efbad65016e54c32326":{"t":1789200980,"subject":"Earlier work 48: the history before the window"},"948671fcb173c6e944b59fe1321a35bd185743e6":{"t":1789175780,"subject":"Earlier work 47: the history before the window"},"ed5cf494f50d2fd97fc01b102be76e9ace53df11":{"t":1789150580,"subject":"Earlier work 46: the history before the window"},"6af4776a174643971209242f96faa7155c9d83c5":{"t":1789125380,"subject":"Earlier work 45: the history before the window"},"24f8148a2b29cb2bf531505c42f9ceb7ca5986ce":{"t":1789100180,"subject":"Earlier work 44: the history before the window"},"2134e24100d440999f8124037cc37d10e74e91d8":{"t":1789074980,"subject":"Earlier work 43: the history before the window"},"062b129c72d9451e8bf6323e928be15d5cdc6814":{"t":1789049780,"subject":"Earlier work 42: the history before the window"},"4aea0f927b0a2e0443c09bd742c8de0ce36cb01d":{"t":1789024580,"subject":"Earlier work 41: the history before the window"},"20c83afe26c18dcd049acc7c0cf3ee0f9793b67b":{"t":1788999380,"subject":"Earlier work 40: the history before the window"},"bd077b38d04f010d64722374a63644e6738fdf8e":{"t":1788974180,"subject":"Earlier work 39: the history before the window"},"8a7ce5d67d5353627f98bb4306d1288abead9a8a":{"t":1788948980,"subject":"Earlier work 38: the history before the window"},"b77e848b01ffef347170e36d92648dacc56ab1a8":{"t":1788923780,"subject":"Earlier work 37: the history before the window"},"b356e1631ba103b3e5ca5d5a2d3a5735d7d7486a":{"t":1788898580,"subject":"Earlier work 36: the history before the window"},"41f88a95d0a7579a09d05f263270349e8c091f18":{"t":1788873380,"subject":"Earlier work 35: the history before the window"},"7f9e68663b065a0cb283166c8da5a7f8ca6fb3f8":{"t":1788848180,"subject":"Earlier work 34: the history before the window"},"23ff936ac36f8eec792b78a6a9c49fcc1561aa12":{"t":1788822980,"subject":"Earlier work 33: the history before the window"},"9ee63e595659dbc42fd8dda22e82f587a4a92bb1":{"t":1788797780,"subject":"Earlier work 32: the history before the window"},"1db9631404d7660983426ea15674ae898a6752e0":{"t":1788772580,"subject":"Earlier work 31: the history before the window"},"cb173a88aaf843d02d6f4182851b19eb0ee06e7e":{"t":1788747380,"subject":"Earlier work 30: the history before the window"},"a412de4a5aae42a94e83fb30b600a5c3b773467b":{"t":1788722180,"subject":"Earlier work 29: the history before the window"},"629d795d492b2a2da7ee51ff5f86a5b5c54cb046":{"t":1788696980,"subject":"Earlier work 28: the history before the window"},"07877abf81de2ddff5e51bb7aed964ba5c7b4a14":{"t":1788671780,"subject":"Earlier work 27: the history before the window"},"c032c3c7a4ea896be63703713e55262f101134f5":{"t":1788646580,"subject":"Earlier work 26: the history before the window"},"d63b4897f825ecf195754b70b6f7852f5e93eea0":{"t":1788621380,"subject":"Earlier work 25: the history before the window"},"ec684caa583b9678ad6b585e205ac3ef46624023":{"t":1788596180,"subject":"Earlier work 24: the history before the window"},"b1db99c1b1efcefdddceaa0b2d225158b98b7ee0":{"t":1788570980,"subject":"Earlier work 23: the history before the window"},"76d8cd9f4830131a1fef2d86523747c1e8df29d1":{"t":1788545780,"subject":"Earlier work 22: the history before the window"},"8b237bee3063a39ada3d4487e9c6e704d77ab802":{"t":1788520580,"subject":"Earlier work 21: the history before the window"},"5a78c2399e4af0997ebedbcbe60fd08bff4495c2":{"t":1788495380,"subject":"Earlier work 20: the history before the window"},"85dbde9a3ac1e3b49cf2694e5d647d2bce271943":{"t":1788470180,"subject":"Earlier work 19: the history before the window"},"bc7cd39d6d56dd3ec6390275bbfde08ae641f90d":{"t":1788444980,"subject":"Earlier work 18: the history before the window"},"92a58bdbadf119d515468d349b7fa52a1a0ef4b2":{"t":1788419780,"subject":"Earlier work 17: the history before the window"},"7dee988b414768bfb7aea1bf096f5413f48061a6":{"t":1788394580,"subject":"Earlier work 16: the history before the window"},"e0a9408d10e9fc78c3c2df8bc8958be0a14da287":{"t":1788369380,"subject":"Earlier work 15: the history before the window"},"ff71c6acd9999d005c3c04d35597bc7ab4f7fa8b":{"t":1788344180,"subject":"Earlier work 14: the history before the window"},"7b1ac676e9cac22e15463d30520c786beb882e7c":{"t":1788318980,"subject":"Earlier work 13: the history before the window"},"f726293552523674619fc47872685b3bcc1298de":{"t":1788293780,"subject":"Earlier work 12: the history before the window"},"53be0a30584ee66d4662f6612df38b9b89b677fd":{"t":1788268580,"subject":"Earlier work 11: the history before the window"},"5439c12d71b71d1231b918b382ec89f5c88db291":{"t":1788243380,"subject":"Earlier work 10: the history before the window"},"d1184313769a05a0058dc1f75ebb89c0c59fc8dd":{"t":1788218180,"subject":"Earlier work 9: the history before the window"},"6375b0916f4f981a0f69eeb0ea9ef0f7d066c163":{"t":1788192980,"subject":"Earlier work 8: the history before the window"},"1e3f92985c7109aca5fadcd10f76d4af56fed0f6":{"t":1788167780,"subject":"Earlier work 7: the history before the window"},"59ed8de770342c2ca1542b9d3128112fa8bf38fd":{"t":1788142580,"subject":"Earlier work 6: the history before the window"},"7b0da29db59a8db94c2f4a29a2b2f973169557c8":{"t":1788117380,"subject":"Earlier work 5: the history before the window"},"41fcd9c409cb542d5877236c1b91a5d336ae1652":{"t":1788092180,"subject":"Earlier work 4: the history before the window"},"a671fe0ab9445ebf24b8868aca2bfc74dbb5fd6a":{"t":1788066980,"subject":"Earlier work 3: the history before the window"},"276c8c8d1107faed0708092f148c71bc095769fe":{"t":1788041780,"subject":"Earlier work 2: the history before the window"},"99d244fccf9bbbabc5b5af9cd87962ea07f12c13":{"t":1788016580,"subject":"Earlier work 1: the history before the window"},"b85eb81d93fc8733e802a7f05a62c39365bcdc2d":{"t":1787991380,"subject":"Initial commit"}}`,
    ),
    workers: [{
      branch: `worker/ui-home-rail`,
      status: `working`,
      why: `claimed, no step posted yet`,
      items: [{ id: `b0a8b8eb-b609-4485-ba5d-2409361b0343`, ref: `features/new-naima-ui-step-3-screens`, title: `The new naima ui, step 3: the screens` }, {
        id: `c7b57689-0142-4d92-9335-7195867f1656`,
        ref: `features/new-naima-ui-step-4-metro-map`,
        title: `The new naima ui, step 4: the metro map`,
      }, {
        id: `21402f45-2e5d-4408-967d-54218a813380`,
        ref: `bugs/new-ui-project-change-arriving-while-summary`,
        title: `New UI: a project change arriving while the summary loads is dropped`,
      }],
      ahead: 0,
    }, {
      branch: `worker/ui-metrics`,
      status: `working`,
      why: `its step: metrics screen: server data and Svelte screen`,
      items: [{
        id: `61ae94d3-7333-4a7d-835f-6e0361bac14d`,
        ref: `features/ui-value-against-time-graph-every-test`,
        title: `UI: a value-against-time graph for every test, property and metric`,
      }],
      step: { what: `metrics screen: server data and Svelte screen`, since: `2026-11-02T19:45:29.807Z` },
      quietFor: 0,
      ahead: 0,
    }],
    goals: {
      "line/release-1.2": [{ kind: `step`, id: `release-1.2/ui-home`, title: `Home screen with the rail`, state: `next` }, {
        kind: `step`,
        id: `release-1.2/ui-metrics`,
        title: `Metrics screen`,
        state: `waiting`,
      }, { kind: `goal`, id: `release-1.2`, title: `Release 1.2`, state: `blocked by 16`, version: `1.2` }],
      main: [{ kind: `goal`, id: `launch`, title: `Public launch`, state: `blocked by 7`, due: `2026-11-17` }, {
        kind: `landing`,
        id: `release-1.2`,
        title: `Release 1.2: line/release-1.2 lands`,
        state: `blocked by 16`,
        version: `1.2`,
      }],
    },
    people: [{ name: `Ada Rossi`, route: `worker/ui-home-rail`, via: `here`, commit: `29e94ae38c4e6d3ab927700827bca293d783b4f9` }, {
      name: `Bruno Neri`,
      route: `main`,
      via: `commit`,
      commit: `0d698f4443340ae88ecfbfbd99f9f88045048a6f`,
    }],
    checkouts: [{ name: `project`, main: !0, here: !1, branch: `main`, commit: `0d698f4443340ae88ecfbfbd99f9f88045048a6f` }, {
      name: `ui-home-rail`,
      main: !1,
      here: !0,
      branch: `worker/ui-home-rail`,
      commit: `29e94ae38c4e6d3ab927700827bca293d783b4f9`,
    }, { name: `ui-plugin-tabs`, main: !1, here: !1, branch: `worker/ui-plugin-tabs`, commit: `28cc4a85388a525bea0d2c122a911d02f39960d0` }],
    names: { a127f905891de2601d49d95175409cd934477bc3: `Line opened` },
  },
  { handlers: _ } = s({ views: () => Promise.resolve(h), metro: () => Promise.resolve(g) }),
  v = (e) => (t) => t[e],
  y = (e) => ({ machine: v(`shell`), input: `go`, args: [e] }),
  b = (...e) => (t) => e.reduce((e, t) => e?.[t], t),
  x = {
    shell: { machine: v(`shell`) },
    board: { machine: v(`board`), walk: [y(`HOME`)], root: `main` },
    faces: { machine: v(`faces`), walk: [y(`HOME`)], root: `main` },
    ledger: { machine: v(`ledgerMachine`), walk: [y(`HOME`)], root: `[data-part=diary]` },
    stage: { machine: v(`stageMachine`), walk: [y(`HOME`)], root: `main` },
    meetingdate: { machine: v(`meetingDateMachine`), walk: [y(`HOME`)], root: `[data-part=meeting-date]` },
    meetingheld: { machine: v(`meetingHeldMachine`), walk: [y(`HOME`)], root: `main` },
    diary: { machine: v(`diaryMachine`), walk: [y(`DIARY`)], root: `main` },
    calview: { machine: v(`calViewMachine`), walk: [y(`HOME`)], root: `main` },
    contents: { machine: v(`contentsMachine`), root: `[data-part=contents]` },
    rail: { machine: v(`railPlace`) },
    allprojects: { machine: v(`allProjects`), walk: [y(`ALL_PROJECTS`)], root: `main` },
    follow: { machine: v(`lineFollow`), walk: [y(`HOME`)], root: `main` },
    gantt: { machine: b(`features`, `gantt`), walk: [y(`FEATURES`)], root: `main` },
    goals: { machine: v(`goals`), walk: [y(`GOALS`)], root: `main` },
    itemactions: { machine: v(`itemActionsMachine`), walk: [{ machine: v(`shell`), input: `openItem`, args: [0] }], root: `main` },
    lts: { machine: v(`models`), walk: [y(`MODELS`)], root: `main` },
    navigation: { machine: v(`navigation`) },
    playhead: { machine: b(`rail`, `playhead`) },
    reader: { machine: v(`homeData`), walk: [y(`HOME`)], root: `main` },
    recorder: { machine: v(`recording`), walk: [y(`METRICS`)], root: `main` },
    metricsplace: { machine: v(`metricsplace`), walk: [y(`METRICS`)], root: `main` },
    river: { machine: v(`riverView`), walk: [y(`HOME`)], root: `main` },
    study: { machine: v(`models`), walk: [y(`MODELS`)], root: `main` },
    switcher: { machine: v(`switching`) },
    uitab: { machine: v(`uiModels`), walk: [y(`UI_MODELS`)], root: `main` },
    waiting: { machine: v(`waiting`), walk: [y(`WAITING`)], root: `main` },
  },
  S = Object.assign({
    "../logic/generated/allprojects/allprojects.ts": () =>
      o(() => import(`./allprojects-BZfNvtns.js`).then((e) => e.r), __vite__mapDeps([0, 1]), import.meta.url),
    "../logic/generated/board/board.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.hn), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/calview/calview.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.kt), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/contents/contents.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.D), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/diary/diary.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.gn), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/faces/faces.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.Ut), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/follow/follow.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.ot), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/gantt/gantt.ts": () => o(() => import(`./gantt-BQ9ndrU4.js`).then((e) => e.r), __vite__mapDeps([5, 1]), import.meta.url),
    "../logic/generated/goals/goals.ts": () => o(() => import(`./goals-CP3-L1ZX.js`).then((e) => e.r), __vite__mapDeps([6, 1]), import.meta.url),
    "../logic/generated/itemactions/itemactions.ts": () =>
      o(() => import(`./core-DG5PlLrL.js`).then((e) => e.Ot), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/ledger/ledger.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.Mt), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/lts/lts.ts": () => o(() => import(`./lts-CBfN2o2D.js`).then((e) => e.n), __vite__mapDeps([7, 1]), import.meta.url),
    "../logic/generated/meetingdate/meetingdate.ts": () =>
      o(() => import(`./core-DG5PlLrL.js`).then((e) => e.At), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/meetingheld/meetingheld.ts": () =>
      o(() => import(`./core-DG5PlLrL.js`).then((e) => e.Et), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/metricsplace/metricsplace.ts": () =>
      o(() => import(`./metricsplace-pTqWgPAS.js`).then((e) => e.i), __vite__mapDeps([8, 1]), import.meta.url),
    "../logic/generated/navigation/navigation.ts": () =>
      o(() => import(`./core-DG5PlLrL.js`).then((e) => e.En), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/playhead/playhead.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.bn), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/rail/rail.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.Fr), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/reader/reader.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.yr), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/recorder/recorder.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.Q), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/river/river.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.Wt), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/shell/shell.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.Ir), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/stage/stage.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.jt), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/study/study.ts": () => o(() => import(`./study-NuPfzi8t.js`).then((e) => e.i), __vite__mapDeps([9, 1]), import.meta.url),
    "../logic/generated/switcher/switcher.ts": () => o(() => import(`./core-DG5PlLrL.js`).then((e) => e.w), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../logic/generated/uitab/uitab.ts": () => o(() => import(`./uitab-CP0tGknQ.js`).then((e) => e.r), __vite__mapDeps([10, 1]), import.meta.url),
    "../logic/generated/waiting/waiting.ts": () => o(() => import(`./waiting-CR6FW8WY.js`).then((e) => e.a), __vite__mapDeps([11, 1]), import.meta.url),
  }),
  C = {}
for (let [e, t] of Object.entries(S)) {
  let n = /generated\/([^/]+)\/\1\.ts$/.exec(e)
  n && (C[n[1]] = t)
}
var w = new URLSearchParams(location.hash.slice(1)),
  T = w.get(`model`) ?? ``,
  E = window.parent,
  D = {
    model: T,
    makeStore: () => {
      let e = r(i(_, d))
      return e.parts.buildReady(), e
    },
    mount: (e, r) => {
      let i = n(l, { target: e, context: u(r) })
      return () => void t(i)
    },
    flush: () => e(),
    places: x,
    modules: C,
    registry: m,
    post: (e) => E.postMessage({ naima: `uicard`, ...e }, `*`),
  },
  O = document.getElementById(`app`)
if (w.get(`role`) === `pictures`) {
  document.documentElement.dataset.role = `pictures`
  let e = new f(O, D)
  addEventListener(`message`, (t) => {
    if (t.source !== E) return
    let n = t.data
    n?.naima === `uicard` && n.t === `states` && e.states(n.states ?? [])
  }), Promise.all([c(), a()]).then(() => e.start())
} else {
  let e = new p(O, D)
  addEventListener(`message`, (t) => {
    if (t.source !== E) return
    let n = t.data
    n?.naima === `uicard` && n.t === `road` && e.road(Number(n.seq), n.labels ?? [])
  }), Promise.all([c(), a()]).then(() => e.start())
}
