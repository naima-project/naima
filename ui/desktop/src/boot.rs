// The project the app opens at launch. As it starts, the shell looks for a project (bridge::project): the folder its first
// argument names, NAIMA_PROJECT, or a folder holding Naima's tracker at or above the one it runs in. Started from the Dock
// or Finder it usually finds none, and then the window shows the chooser instead of aborting: the projects Naima knows on
// this machine, the most recently opened first (projects.json in the user's config folder, the list the launcher keeps),
// and a field for the folder of any other project. The person chooses one, the shell starts the Naima sidecar there, and
// the page reloads on it; a start that fails shows why in the chooser, which offers the choice again.
//
// When to start the sidecar is decided by the machine naima-codegen generates from the model develop/models/ui/boot
// (copied as machines/boot): it starts only for a project found or chosen, one start at a time, and nothing more once a
// project is open (the model's properties). Around it, why the last start failed, kept here beside the machine and
// written only by the methods below, each one of the machine's transitions.

use boot::{Action, Config, Event, Phase, State};
use serde_json::{json, Value};
use std::path::{Path, PathBuf};
use std::sync::Mutex;

struct Inner {
    machine: State,
    error: String,
}

/// The launch: the generated machine and why the last start failed.
pub struct Launch(Mutex<Inner>);

/// What a transition asks of the shell: whether the sidecar is to be started now.
#[derive(Debug, PartialEq, Eq)]
pub struct Asked {
    pub start: bool,
}

impl Launch {
    pub fn new() -> Result<Launch, String> {
        let mut out = Vec::new();
        let machine = State::new(Config {}, &mut out).map_err(|e| format!("the launch's machine: {e:?}"))?;
        Ok(Launch(Mutex::new(Inner { machine, error: String::new() })))
    }

    fn step(&self, event: Event, why: &str) -> Result<Asked, String> {
        let mut inner = self.0.lock().map_err(|_| "the launch's state is lost".to_string())?;
        let mut out = Vec::new();
        inner.machine.step(&event, &mut out).map_err(|_| why.to_string())?;
        Ok(Asked { start: out.iter().any(|a| matches!(a, Action::Start)) })
    }

    /// The shell found a project as it started: start the sidecar there.
    pub fn found(&self) -> Result<Asked, String> {
        self.step(Event::Found, "the project was looked for already")
    }

    /// The shell found no project as it started: the window shows the chooser.
    pub fn missing(&self) -> Result<Asked, String> {
        self.step(Event::Missing, "the project was looked for already")
    }

    /// The person chose a project in the chooser: start the sidecar there; refused while a start is on its way or once
    /// a project is open.
    pub fn choose(&self) -> Result<Asked, String> {
        let why = match self.phase() {
            Phase::OPENING => "a project is being opened",
            Phase::OPEN => "a project is open already",
            _ => "no project can be chosen now",
        };
        self.step(Event::Choose, why)
    }

    /// The sidecar started and answers: the project is open.
    pub fn started(&self) -> Result<Asked, String> {
        let asked = self.step(Event::Started, "no start was on its way")?;
        if let Ok(mut inner) = self.0.lock() {
            inner.error.clear();
        }
        Ok(asked)
    }

    /// The sidecar could not be started, for the reason `why`: the chooser shows it.
    pub fn broken(&self, why: &str) -> Result<Asked, String> {
        let asked = self.step(Event::Broken, "no start was on its way")?;
        if let Ok(mut inner) = self.0.lock() {
            inner.error = why.to_string();
        }
        Ok(asked)
    }

    pub fn phase(&self) -> Phase {
        self.0.lock().map(|i| i.machine.state().phase).unwrap_or(Phase::FAILED)
    }

    /// Where the launch is, for the page: its phase and why the last start failed.
    pub fn view(&self) -> Value {
        let (phase, error) = self.0.lock().map(|i| (i.machine.state().phase, i.error.clone())).unwrap_or((Phase::FAILED, "the launch's state is lost".into()));
        json!({ "phase": format!("{phase:?}"), "error": error })
    }
}

/// A project Naima knows on this machine.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Known {
    pub name: String,
    pub root: String,
}

/// The files the list of known projects is kept in, the one read first first: projects.json in the user's standard config
/// folder (Naima's core/projects.ts), then where it was kept before (the folder of Naima's private lists).
pub fn projects_files(var: impl Fn(&str) -> Option<String>) -> Vec<PathBuf> {
    let home = var("HOME").or_else(|| var("USERPROFILE")).filter(|h| !h.is_empty());
    let config = var("XDG_CONFIG_HOME").filter(|c| !c.is_empty()).map(PathBuf::from).or_else(|| home.as_ref().map(|h| Path::new(h).join(".config")));
    let appdata = var("APPDATA").filter(|a| !a.is_empty()).map(PathBuf::from);
    let mut out = Vec::new();
    if cfg!(target_os = "macos") {
        out.extend(home.as_ref().map(|h| Path::new(h).join("Library").join("Application Support").join("Naima")));
    } else if cfg!(windows) {
        out.extend(appdata.as_ref().map(|a| a.join("Naima")));
    } else {
        out.extend(config.as_ref().map(|c| c.join("naima")));
    }
    if cfg!(windows) {
        out.extend(appdata.map(|a| a.join("naima")));
    } else {
        out.extend(config.map(|c| c.join("naima")));
    }
    let mut files: Vec<PathBuf> = Vec::new();
    for f in out.into_iter().map(|d| d.join("projects.json")) {
        if !files.contains(&f) {
            files.push(f);
        }
    }
    files
}

/// The projects a list's text names, the most recently opened first, each once, whose folder is still there; anything
/// else in it is ignored.
pub fn parse_known(text: &str) -> Vec<Known> {
    let list: Value = serde_json::from_str(text).unwrap_or(Value::Null);
    let mut out: Vec<Known> = Vec::new();
    for p in list.as_array().into_iter().flatten() {
        let (Some(root), Some(_)) = (p.get("root").and_then(Value::as_str), p.get("data").and_then(Value::as_str)) else { continue };
        if out.iter().any(|k| k.root == root) || !Path::new(root).is_dir() {
            continue;
        }
        let name = Path::new(root).file_name().map(|n| n.to_string_lossy().into_owned()).unwrap_or_else(|| root.to_string());
        out.push(Known { name, root: root.to_string() });
    }
    out
}

/// The projects Naima knows on this machine: the first list file that can be read.
pub fn known() -> Vec<Known> {
    projects_files(|k| std::env::var(k).ok())
        .iter()
        .find_map(|f| std::fs::read_to_string(f).ok())
        .map(|t| parse_known(&t))
        .unwrap_or_default()
}

/// The bridge's `recent` while no project is open: every project known, none of them the one shown, and the switch,
/// which opens the one chosen.
pub fn recent(known: &[Known]) -> Value {
    json!({
        "projects": known.iter().map(|k| json!({ "name": k.name, "root": k.root, "here": false })).collect::<Vec<_>>(),
        "canSwitch": true,
    })
}

/// Whether `dir` holds a Naima project: its tracker's launcher.
pub fn holds_project(dir: &Path) -> bool {
    let tracker = dir.join("naima-tracker");
    tracker.join("naima.sh").is_file() || tracker.join("naima.cmd").is_file()
}

/// The folder of the project the person chose: one of the projects known, or any folder that holds a Naima project
/// (`~` standing for the home folder); why not otherwise. The folder is given with its links resolved, as the sidecar
/// names it, except on Windows, where it stays as given.
pub fn openable(root: &str, known: &[Known], home: Option<&str>) -> Result<PathBuf, String> {
    let root = root.trim();
    if root.is_empty() {
        return Err("no folder was given".into());
    }
    let path = match (root.strip_prefix("~"), home) {
        (Some(rest), Some(h)) if rest.is_empty() || rest.starts_with('/') || rest.starts_with('\\') => PathBuf::from(format!("{h}{rest}")),
        _ => PathBuf::from(root),
    };
    if !known.iter().any(|k| k.root == root) {
        if !path.is_dir() {
            return Err(format!("{root} is not a folder"));
        }
        if !holds_project(&path) {
            return Err(format!("{root} holds no Naima project: it has no naima-tracker folder"));
        }
    }
    if cfg!(windows) {
        return Ok(path);
    }
    std::fs::canonicalize(&path).map_err(|e| format!("{root}: {e}"))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn scratch(name: &str) -> PathBuf {
        let dir = std::env::temp_dir().join(format!("naima-boot-{name}-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);
        std::fs::create_dir_all(&dir).unwrap();
        dir
    }

    /// The setup's path when the app is opened from the Dock or Finder: no argument, no NAIMA_PROJECT, and a working folder
    /// with no tracker above it. The search fails, the launch shows the chooser and starts nothing, and a project chosen
    /// then is started; a start that fails offers the choice again, with why.
    #[test]
    fn without_naima_project_the_launch_shows_the_chooser() {
        let here = scratch("dock");
        std::env::remove_var("NAIMA_PROJECT");
        std::env::set_current_dir(&here).unwrap();
        let searched = crate::bridge::project();
        assert!(searched.is_err(), "found {searched:?}");
        let launch = Launch::new().unwrap();
        assert_eq!(launch.phase(), Phase::NONE);
        assert_eq!(crate::begin(&launch, searched), Ok(None));
        assert_eq!(launch.phase(), Phase::CHOOSING);
        assert_eq!(launch.view()["phase"], "CHOOSING");
        // The person chooses: the sidecar is started; a second choice while it starts is refused.
        assert_eq!(launch.choose(), Ok(Asked { start: true }));
        assert_eq!(launch.phase(), Phase::OPENING);
        assert_eq!(launch.choose(), Err("a project is being opened".into()));
        // The start fails: the chooser shows why and offers the choice again.
        launch.broken("cannot start Naima").unwrap();
        assert_eq!(launch.view(), json!({ "phase": "FAILED", "error": "cannot start Naima" }));
        assert_eq!(launch.choose(), Ok(Asked { start: true }));
        launch.started().unwrap();
        assert_eq!(launch.view(), json!({ "phase": "OPEN", "error": "" }));
        assert_eq!(launch.choose(), Err("a project is open already".into()));
        // A project found at launch is started at once.
        let found = Launch::new().unwrap();
        assert_eq!(crate::begin(&found, Ok(here.clone())), Ok(Some(here.clone())));
        assert_eq!(found.phase(), Phase::OPENING);
        let _ = std::fs::remove_dir_all(&here);
    }

    #[test]
    fn reads_the_known_projects_that_are_still_there() {
        let a = scratch("known-a");
        let text = json!([
            { "root": a.display().to_string(), "data": "d" },
            { "root": a.display().to_string(), "data": "d" },
            { "root": "/no/such/folder/anywhere", "data": "d" },
            { "root": 3 },
            "x"
        ])
        .to_string();
        let known = parse_known(&text);
        assert_eq!(known.len(), 1);
        assert_eq!(known[0].root, a.display().to_string());
        assert_eq!(recent(&known)["projects"][0]["here"], false);
        assert_eq!(recent(&known)["canSwitch"], true);
        assert!(parse_known("not json").is_empty());
        let _ = std::fs::remove_dir_all(&a);
    }

    #[test]
    fn finds_the_list_in_the_user_config_folder() {
        let env = |k: &str| match k {
            "HOME" => Some("/h".to_string()),
            "XDG_CONFIG_HOME" => None,
            "APPDATA" => Some("/a".to_string()),
            _ => None,
        };
        let files = projects_files(env);
        if cfg!(target_os = "macos") {
            assert_eq!(files[0], Path::new("/h/Library/Application Support/Naima/projects.json"));
            assert_eq!(files[1], Path::new("/h/.config/naima/projects.json"));
        } else if !cfg!(windows) {
            assert_eq!(files, vec![PathBuf::from("/h/.config/naima/projects.json")]);
        }
    }

    #[test]
    fn opens_a_known_project_or_a_folder_holding_one() {
        let p = scratch("open-p");
        std::fs::create_dir_all(p.join("naima-tracker")).unwrap();
        std::fs::write(p.join("naima-tracker").join("naima.sh"), "").unwrap();
        let q = scratch("open-q");
        let known = vec![Known { name: "q".into(), root: q.display().to_string() }];
        assert!(openable(&p.display().to_string(), &[], None).is_ok());
        assert!(openable(&q.display().to_string(), &known, None).is_ok());
        assert!(openable(&q.display().to_string(), &[], None).unwrap_err().contains("holds no Naima project"));
        assert!(openable("/no/such/folder/anywhere", &[], None).unwrap_err().contains("is not a folder"));
        assert!(openable("  ", &[], None).is_err());
        if !cfg!(windows) {
            let home = p.parent().unwrap().display().to_string();
            let name = p.file_name().unwrap().to_string_lossy().into_owned();
            assert_eq!(openable(&format!("~/{name}"), &[], Some(&home)).unwrap(), std::fs::canonicalize(&p).unwrap());
        }
        let _ = std::fs::remove_dir_all(&p);
        let _ = std::fs::remove_dir_all(&q);
    }
}
