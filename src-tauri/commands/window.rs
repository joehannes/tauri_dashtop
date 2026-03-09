use tauri::AppHandle;

#[tauri::command]
pub async fn attach_desktop_layer(app: AppHandle) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("main") {
        let _ = window.set_skip_taskbar(true);
        let _ = window.set_decorations(false);
    }
    Ok(())
}

#[tauri::command]
pub async fn set_icon_passthrough(app: AppHandle, enabled: bool) -> Result<(), String> {
    if let Some(window) = app.get_webview_window("main") {
        let _ = window.set_ignore_cursor_events(enabled);
    }
    Ok(())
}
