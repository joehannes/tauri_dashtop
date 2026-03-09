use serde_json::Value;

#[tauri::command]
pub async fn poll_private_repo() -> Result<Option<Value>, String> {
    let url = std::env::var("PRIVATE_ANNOUNCEMENT_URL").unwrap_or_default();
    if url.is_empty() {
        return Ok(None);
    }

    let token = std::env::var("PRIVATE_GITHUB_TOKEN").unwrap_or_default();
    let client = reqwest::Client::new();
    let response = client
        .get(url)
        .bearer_auth(token)
        .send()
        .await
        .map_err(|e| e.to_string())?;

    if !response.status().is_success() {
        return Ok(None);
    }

    let data = response.json::<Value>().await.map_err(|e| e.to_string())?;
    Ok(Some(data))
}
