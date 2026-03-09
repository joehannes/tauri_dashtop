use keyring::Entry;

#[tauri::command]
pub async fn secure_set(key: String, value: String) -> Result<(), String> {
    let entry = Entry::new("dashtop", &key).map_err(|e| e.to_string())?;
    entry.set_password(&value).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn secure_get(key: String) -> Result<Option<String>, String> {
    let entry = Entry::new("dashtop", &key).map_err(|e| e.to_string())?;
    match entry.get_password() {
        Ok(v) => Ok(Some(v)),
        Err(_) => Ok(None),
    }
}
