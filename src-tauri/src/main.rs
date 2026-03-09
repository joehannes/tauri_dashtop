#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod commands;
mod system;

use tauri::Manager;

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_autostart::init(
            tauri_plugin_autostart::MacosLauncher::LaunchAgent,
            None,
        ))
        .plugin(tauri_plugin_notification::init())
        .setup(|app| {
            system::tray::setup_tray(app)?;
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::autostart::set_autostart,
            commands::window::attach_desktop_layer,
            commands::window::set_icon_passthrough,
            commands::secure::secure_set,
            commands::secure::secure_get,
            commands::github::poll_private_repo,
            commands::notify::send_native_notification,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
