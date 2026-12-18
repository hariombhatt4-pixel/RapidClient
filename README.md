# RAPID CLIENT

An open-source, cross-platform launcher project for managing Minecraft Java installations. This repository is the **1.0.0 starter scaffold**, not a finished Minecraft launcher.

## Planned 1.0.0 scope

- Web UI: HTML, CSS and JavaScript.
- Native application shell: Tauri 2 + Rust.
- Desktop targets: Windows, Linux and macOS, subject to platform testing.
- Android target: planned; Java Edition on Android needs a compatible Java runtime, graphics/rendering integration and input handling beyond Tauri itself.
- Local launcher profiles (not authenticated Minecraft identities).
- Official Microsoft account authentication integration (not implemented yet).
- Java version/instance management and game launching (not implemented yet).
- Mod manager with compatibility checks and automatic performance-pack installation.
- CraftMC pinned server: `craftmc.crystalink.in:25567`.
- Optional automatic launcher updates, OFF by default.
- GitHub Actions build workflows.

## Performance pack

The planned pack contains Sodium, Lithium, Krypton, ImmediatelyFast and FerriteCore. The app must resolve each mod's actual compatibility against the selected Minecraft version and loader. Never assume every mod supports every version or loader. The initial configuration uses Fabric as the preferred loader; unsupported mods should be skipped with a clear report.

Automatic mod installation must only run for eligible Java instances and must verify downloads, respect mod licenses, preserve user files and avoid silently overwriting existing mods.

## Server pin

The configured server is `craftmc.crystalink.in:25567`. Server-list integration is planned. A future implementation should safely read/update the Java instance's `servers.dat` format, avoid duplicate entries and refresh status on launcher startup. Do not edit a game file while the game is running.

## Prerequisites

- Node.js 22+
- Rust stable toolchain
- Tauri 2 prerequisites for your operating system
- For Android: Android Studio, Android SDK, NDK and a compatible JDK; follow the current Tauri Android prerequisites.

See https://v2.tauri.app/start/prerequisites/

## First run: desktop

```bash
npm install
npm run tauri dev
```

Production build:

```bash
npm run tauri build
```

## Android setup

Initialize the Android project once in a configured development environment:

```bash
npx tauri android init
npx tauri android dev
```

Build an APK:

```bash
npx tauri android build --apk
```

Commit the generated `src-tauri/gen/android` project if your CI workflow needs it. Android build output paths can vary with Gradle configuration; check the first successful build and adjust the workflow artifact path if needed.

## GitHub Actions

- `desktop.yml` builds on Windows, Ubuntu and macOS.
- `android.yml` is a starter workflow and expects Android project initialization to have been completed and committed.
- Workflow artifacts are downloadable from the relevant GitHub Actions run.

## Images and branding

Put your logo and other original artwork in:

- `src/assets/logo.png`
- `src/assets/` for other images

The UI currently uses a text logo, so the app can run before you upload artwork. Tauri app icons can be generated and added later using the Tauri icon tooling.

## Security and distribution notes

- Local profiles are launcher-only profiles; they do not authenticate with Minecraft services and must not be represented as premium accounts.
- Never collect or store Microsoft passwords. Use the official supported OAuth flow and secure token storage when implementing account authentication.
- Do not distribute proprietary Minecraft game files. Users must obtain game files through legitimate channels.
- Auto-update is disabled by default. A production updater must use signed updates and a secure release process.
- Do not download arbitrary mod binaries. Use trusted mod distribution sources, verify hashes/signatures where available, and respect each project's license.

## License

MIT. See `LICENSE`.

by AL STUDIOS 
