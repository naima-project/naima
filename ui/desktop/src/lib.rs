// The shell: one window, named for the project and wearing its icon (badge.rs), showing the built page, the platform bridge's commands, which it forwards to the Naima
// sidecar it starts (bridge.rs), and the naima-files: scheme for a tab's pages (files.rs). The mobile targets enter
// here directly; the desktop ones through main.rs.
//
// When STANCE_UI_E2E holds a script (the stance's `platforms` check sets it), the shell evaluates it in the
// page once the page has loaded and prints its report as one line, "e2e: {...}". The app stays open, so that
// the check can take its screenshot with the result on screen, and then ends it. Without the variable
// nothing of this runs.
mod badge;
mod bridge;
mod bundle;
mod files;
mod menu;

use bridge::{Current, Sidecar};
use bundle::{Bundle, Dir, Nothing};
use std::sync::Arc;
use tauri::webview::PageLoadEvent;
use tauri::{Manager, RunEvent, WebviewWindowBuilder};

/// What the page reads to know that the window's title bar is folded into its top row.
const TITLE_BAR_OVERLAY: &str = "window.__NAIMA_TITLE_BAR__ = 'overlay';";

#[tauri::command]
fn e2e_report(report: serde_json::Value) {
    println!("e2e: {report}");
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
            let sidecar = Sidecar::start(app.handle().clone())?;
            bridge::show_bundle(&sidecar, &shown);
            app.manage(Current::new(Arc::clone(&sidecar)));
            // On macOS the window's title bar is an overlay (tauri.conf.json): the page is told so before it runs, and folds
            // the title bar into its top row (ui/src/shell/titlebar.ts). A shell built before that says nothing, and the page
            // keeps its plain row.
            for window in app.config().app.windows.iter().filter(|w| !w.create) {
                WebviewWindowBuilder::from_config(app.handle(), window)?
                    .initialization_script(if cfg!(target_os = "macos") { TITLE_BAR_OVERLAY } else { "" })
                    .build()?;
            }
            // Each project has a window of its own: it is named for the project and wears its badge.
            badge::show(app.handle(), &sidecar);
            #[cfg(target_os = "macos")]
            {
                let bar = menu::build(app.handle())?;
                app.set_menu(bar)?;
                app.on_menu_event(menu::on_event);
            }
            Ok(())
        })
        .register_asynchronous_uri_scheme_protocol("naima-files", |ctx, request, responder| {
            let sidecar = ctx.app_handle().state::<Current>().get();
            files::serve(sidecar, request, responder);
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
        .expect("the app could not start");
    app.run(|handle, event| {
        if let RunEvent::Exit = event {
            handle.state::<Current>().get().stop();
        }
    });
}
