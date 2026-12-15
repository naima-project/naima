// The shell: one window, named for the project and wearing its icon (badge.rs), showing the built page, the platform bridge's commands, which it forwards to the Naima
// sidecar it starts (bridge.rs), and the naima-files: scheme for a tab's pages (files.rs). The mobile targets enter
// here directly; the desktop ones through main.rs. The project it opens is the launch's (boot.rs): with none found, as
// from the Dock or Finder, the window shows the chooser. No setup failure aborts the app: a sidecar that cannot start
// shows why in the chooser, a menu that cannot be built is left out, and a window that cannot be built is said in a
// dialog of the system's before the app ends (fail).
//
// When STANCE_UI_E2E holds a script (the stance's `platforms` check sets it), the shell evaluates it in the
// page once the page has loaded and prints its report as one line, "e2e: {...}". The app stays open, so that
// the check can take its screenshot with the result on screen, and then ends it. Without the variable
// nothing of this runs.
mod badge;
mod boot;
mod bridge;
mod bundle;
mod files;
mod menu;

use boot::Launch;
use bridge::Current;
use bundle::{Bundle, Dir, Nothing};
use std::path::PathBuf;
use tauri::webview::PageLoadEvent;
use tauri::{Manager, RunEvent, WebviewWindowBuilder};

/// What the page reads to know that the window's title bar is folded into its top row.
const TITLE_BAR_OVERLAY: &str = "window.__NAIMA_TITLE_BAR__ = 'overlay';";

#[tauri::command]
fn e2e_report(report: serde_json::Value) {
    println!("e2e: {report}");
}

/// The launch's first step, as the shell starts: the project `searched` found is to be started (its folder), or there was
/// none, and the window shows the chooser (None).
pub(crate) fn begin(launch: &Launch, searched: Result<PathBuf, String>) -> Result<Option<PathBuf>, String> {
    match searched {
        Ok(root) => Ok(launch.found()?.start.then_some(root)),
        Err(why) => {
            println!("launch: {why}; the window shows the chooser");
            launch.missing()?;
            Ok(None)
        }
    }
}

/// Says why the app cannot start, on its standard error and in a dialog of the system's where it has one, and ends the
/// app with a failure, never an abort.
fn fail(why: &str) -> ! {
    eprintln!("naima: the app could not start: {why}");
    let text = format!("Naima could not start: {why}");
    #[cfg(target_os = "macos")]
    let _ = std::process::Command::new("osascript")
        .args(["-e", "on run argv", "-e", "display alert \"Naima\" message (item 1 of argv) as critical", "-e", "end run", &text])
        .status();
    #[cfg(windows)]
    let _ = std::process::Command::new("powershell")
        .args(["-NoProfile", "-Command", "Add-Type -AssemblyName PresentationFramework; [System.Windows.MessageBox]::Show($args[0], 'Naima') | Out-Null", &text])
        .status();
    #[cfg(all(unix, not(target_os = "macos")))]
    let _ = std::process::Command::new("zenity").args(["--error", "--title=Naima", "--text", &text]).status();
    std::process::exit(1)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    // The script is an expression: a final semicolon, as a formatter leaves it, would end it too early.
    let e2e = std::env::var("STANCE_UI_E2E")
        .ok()
        .map(|s| s.trim().trim_end_matches(';').to_string())
        .filter(|s| !s.is_empty());
    // The page is the project's own bundle (bundle.rs), the one the sidecar names: the window opens once it has.
    let mut context = tauri::generate_context!();
    let dir = Dir::default();
    let embedded = std::mem::replace(&mut context.assets, Box::new(Nothing));
    context.assets = Box::new(Bundle::new(embedded, dir.clone()));
    let shown = dir.clone();
    let app = tauri::Builder::default()
        .manage(dir)
        .setup(move |app| {
            app.manage(Current::new()?);
            // The project found as the app starts is opened now, before the window, which then shows its bundle; with none,
            // or one that cannot start, the window shows the chooser.
            let current = app.state::<Current>();
            if let Some(root) = begin(&current.launch, bridge::project())? {
                let _ = bridge::open(app.handle(), &shown, root);
            }
            // On macOS the window's title bar is an overlay (tauri.conf.json): the page is told so before it runs, and folds
            // the title bar into its top row (ui/src/shell/titlebar.ts). A shell built before that says nothing, and the page
            // keeps its plain row.
            for window in app.config().app.windows.iter().filter(|w| !w.create) {
                WebviewWindowBuilder::from_config(app.handle(), window)?
                    .initialization_script(if cfg!(target_os = "macos") { TITLE_BAR_OVERLAY } else { "" })
                    .build()?;
            }
            // Each project has a window of its own: it is named for the project and wears its badge (bridge::open).
            if let Some(sidecar) = current.get() {
                badge::show(app.handle(), &sidecar);
            }
            #[cfg(target_os = "macos")]
            {
                let menus = menu::build(app.handle()).and_then(|bar| app.set_menu(bar).map(|_| ()));
                match menus {
                    Ok(()) => {
                        app.on_menu_event(menu::on_event);
                    }
                    Err(e) => eprintln!("naima: the menu bar could not be built: {e}"),
                }
            }
            Ok(())
        })
        .register_asynchronous_uri_scheme_protocol("naima-files", |ctx, request, responder| {
            match ctx.app_handle().state::<Current>().get() {
                Some(sidecar) => files::serve(sidecar, request, responder),
                None => responder.respond(tauri::http::Response::builder().status(404).body(b"naima: no project is open".to_vec()).unwrap_or_default()),
            }
        })
        .invoke_handler(tauri::generate_handler![
            bridge::describe,
            bridge::data,
            bridge::tabs,
            bridge::tab,
            bridge::metro,
            bridge::action,
            bridge::run,
            bridge::recent,
            bridge::switch,
            bridge::bridge,
            e2e_report,
            menu::timeline_placed
        ])
        .on_page_load(move |webview, payload| {
            if let PageLoadEvent::Finished = payload.event() {
                #[cfg(not(target_os = "macos"))]
                let _ = webview.eval(menu::RELOAD_KEYS);
            }
            if let (Some(script), PageLoadEvent::Finished) = (&e2e, payload.event()) {
                println!("e2e: page loaded, running the script");
                let run = format!(
                    "Promise.resolve().then(() => ({script})).then((r) => r, (e) => ({{ ok: false, says: String(e) }}))\
                     .then((report) => window.__TAURI_INTERNALS__.invoke('e2e_report', {{ report }}))"
                );
                if let Err(e) = webview.eval(&run) {
                    println!("e2e: {}", serde_json::json!({ "ok": false, "says": format!("cannot evaluate the script: {e}") }));
                }
            }
        })
        .build(context)
        .unwrap_or_else(|e| fail(&e.to_string()));
    app.run(|handle, event| {
        if let RunEvent::Exit = event {
            if let Some(sidecar) = handle.try_state::<Current>().and_then(|c| c.get()) {
                sidecar.stop();
            }
        }
    });
}
