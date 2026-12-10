use serde::Serialize;

#[derive(Debug, Serialize)]
pub struct PinnedServer {
    pub name: &'static str,
    pub address: &'static str,
}

#[tauri::command]
pub fn get_pinned_server() -> PinnedServer {
    PinnedServer {
        name: "CRAFTMC",
        address: "craftmc.crystalink.in:25567",
    }
}
