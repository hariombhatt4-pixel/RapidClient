import "./styles/main.css";
import { invoke } from "@tauri-apps/api/core";

const app = document.querySelector("#app");

const pages = {
  Dashboard: `
    <section class="hero">
      <div class="eyebrow">YOUR MINECRAFT, YOUR WAY</div>
      <h1>Welcome to <span>RAPID CLIENT</span></h1>
      <p>Your cross-platform Minecraft Java launcher starts here.</p>
      <div class="hero-actions">
        <button class="primary" id="launch-placeholder">Launch selected instance</button>
        <button class="secondary" data-page="Versions">Manage versions</button>
      </div>
      <p class="notice">Game launching is not implemented in this starter build yet.</p>
    </section>
    <div class="grid two">
      <article class="panel">
        <div class="panel-title">Pinned server</div>
        <h2>CRAFTMC</h2>
        <p class="server-address" id="server-address">craftmc.crystalink.in:25567</p>
        <span class="pill">Saved server · status check planned</span>
      </article>
      <article class="panel">
        <div class="panel-title">Performance pack</div>
        <h2>5 planned mods</h2>
        <p>Sodium · Lithium · Krypton · ImmediatelyFast · FerriteCore</p>
        <span class="pill">Compatibility-aware auto install planned</span>
      </article>
    </div>
  `,
  Accounts: `
    <section class="page-heading"><div class="eyebrow">PROFILE MANAGEMENT</div><h1>Accounts</h1><p>Create launcher-only local profiles. These are not authenticated Minecraft accounts.</p></section>
    <section class="panel">
      <label for="username">Local profile username</label>
      <div class="inline-form"><input id="username" maxlength="16" placeholder="Enter a profile name" /><button class="primary" id="create-profile">Create profile</button></div>
      <div id="profile-result" class="result"></div>
    </section>
    <p class="notice">Official Microsoft authentication and secure token storage are not implemented yet.</p>
  `,
  Versions: `
    <section class="page-heading"><div class="eyebrow">GAME INSTALLATIONS</div><h1>Versions & instances</h1><p>Manage separate Minecraft Java installations. The version installer is planned.</p></section>
    <section class="panel"><h2>Instance manager</h2><p>Separate vanilla, Fabric and testing instances will live independently.</p><span class="pill">Not implemented yet</span></section>
  `,
  Mods: `
    <section class="page-heading"><div class="eyebrow">MOD MANAGEMENT</div><h1>Mods</h1><p>Automatic performance-pack installation is planned for compatible Java instances.</p></section>
    <section class="panel">
      <h2>RAPID Performance Pack</h2>
      <div class="mod-list">
        ${["Sodium","Lithium","Krypton","ImmediatelyFast","FerriteCore"].map(name => `<div class="mod-row"><span>${name}</span><span class="pill">Compatibility check required</span></div>`).join("")}
      </div>
      <p class="notice">No mod files are downloaded by this starter scaffold. A production mod resolver must check game version, loader, dependencies, licenses and trusted download metadata.</p>
    </section>
  `,
  Servers: `
    <section class="page-heading"><div class="eyebrow">MULTIPLAYER</div><h1>Pinned servers</h1><p>Your preferred server is saved in the launcher configuration.</p></section>
    <section class="panel"><h2>CRAFTMC</h2><p class="server-address">craftmc.crystalink.in:25567</p><span class="pill">Pinned</span><p class="notice">Automatic servers.dat synchronization and live status refresh are planned.</p></section>
  `,
  Settings: `
    <section class="page-heading"><div class="eyebrow">PREFERENCES</div><h1>Settings</h1><p>Manage launcher preferences.</p></section>
    <section class="panel setting-row"><div><h2>Automatic updates</h2><p>Optional launcher update checks. Disabled by default.</p></div><label class="switch"><input type="checkbox" id="auto-updates" /><span></span></label></section>
    <section class="panel"><h2>About</h2><p>RAPID CLIENT 1.0.0 starter scaffold</p><p class="notice">The production signed updater is not implemented yet.</p></section>
  `
};

function render(page = "Dashboard") {
  app.innerHTML = `
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark">R</div><div><strong>RAPID</strong><small>CLIENT</small></div></div>
      <div class="nav-label">WORKSPACE</div>
      <nav>${Object.keys(pages).map(item => `<button class="nav-item ${item === page ? "active" : ""}" data-page="${item}">${item}</button>`).join("")}</nav>
      <div class="sidebar-bottom"><span class="status-dot"></span> Launcher shell · v1.0.0</div>
    </aside>
    <main class="main">
      <header class="topbar"><span>RAPID CLIENT <span class="muted">/ ${page}</span></span><span class="pill">OPEN SOURCE</span></header>
      <div class="content">${pages[page]}</div>
    </main>
    <div id="update-modal" class="modal-backdrop hidden">
      <section class="modal">
        <div class="modal-icon">✦</div>
        <div class="eyebrow">OPTIONAL FEATURE</div>
        <h2>Get new features first</h2>
        <p>Enable automatic update checks to hear about new RAPID CLIENT features and improvements. You can change this any time in Settings.</p>
        <label class="check-line"><input type="checkbox" id="enable-updates-check" /> Enable automatic updates</label>
        <div class="modal-actions"><button class="secondary" id="skip-updates">Not now</button><button class="primary" id="save-updates">Save preference</button></div>
      </section>
    </div>
  `;
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll("[data-page]").forEach(button =>
    button.addEventListener("click", () => render(button.dataset.page))
  );

  const autoUpdates = document.querySelector("#auto-updates");
  if (autoUpdates) {
    autoUpdates.checked = localStorage.getItem("rapid.autoUpdates") === "true";
    autoUpdates.addEventListener("change", () => {
      localStorage.setItem("rapid.autoUpdates", String(autoUpdates.checked));
    });
  }

  const createButton = document.querySelector("#create-profile");
  if (createButton) {
    createButton.addEventListener("click", async () => {
      const username = document.querySelector("#username").value.trim();
      const result = document.querySelector("#profile-result");
      try {
        const profile = await invoke("create_local_profile", { username });
        result.textContent = `Created local profile: ${profile.username} (${profile.id})`;
      } catch (error) {
        result.textContent = String(error);
      }
    });
  }

  document.querySelector("#launch-placeholder")?.addEventListener("click", () => {
    alert("Game launching is planned; no game runtime is included in this starter.");
  });
}

function showUpdateOptInIfNeeded() {
  const opted = localStorage.getItem("rapid.autoUpdates");
  const alreadyAsked = sessionStorage.getItem("rapid.updatePromptShown");
  if (opted === null && alreadyAsked !== "true") {
    sessionStorage.setItem("rapid.updatePromptShown", "true");
    document.querySelector("#update-modal")?.classList.remove("hidden");
  }
  document.querySelector("#skip-updates")?.addEventListener("click", () => {
    localStorage.setItem("rapid.autoUpdates", "false");
    document.querySelector("#update-modal").classList.add("hidden");
  });
  document.querySelector("#save-updates")?.addEventListener("click", () => {
    const enabled = document.querySelector("#enable-updates-check").checked;
    localStorage.setItem("rapid.autoUpdates", String(enabled));
    document.querySelector("#update-modal").classList.add("hidden");
  });
}

render();
showUpdateOptInIfNeeded();
