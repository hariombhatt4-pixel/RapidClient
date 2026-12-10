mod accounts;
mod servers;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            accounts::create_local_profile,
            servers::get_pinned_server
        ])
        .run(tauri::generate_context!())
        .expect("error while running RAPID CLIENT");
}
