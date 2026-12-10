use serde::Serialize;
use uuid::Uuid;

#[derive(Debug, Clone, Serialize)]
pub struct LocalProfile {
    pub id: Uuid,
    pub username: String,
}

/// Creates a launcher-local profile. This is NOT a Minecraft account
/// and does not authenticate the user with Microsoft or Minecraft services.
#[tauri::command]
pub fn create_local_profile(username: String) -> Result<LocalProfile, String> {
    let username = username.trim();

    if username.is_empty() {
        return Err("Username cannot be empty.".into());
    }
    if username.chars().count() > 16 {
        return Err("Username must be 16 characters or fewer.".into());
    }
    if !username.chars().all(|c| c.is_ascii_alphanumeric() || c == '_') {
        return Err("Use only English letters, numbers and underscores.".into());
    }

    Ok(LocalProfile {
        id: Uuid::new_v4(),
        username: username.to_string(),
    })
}
