#[tauri::command]
pub async fn set_autostart(_enabled: bool) -> Result<(), String> {
    Ok(())
}
