# Contributing to Lumora Launcher

Thank you for your interest in contributing to **Lumora Launcher**! Every bug report, translation improvement, UI polish, and pull request is welcome.

---

## Project Structure

```text
lumora-launcher/
├── main.js                   # Electron main process (IPC, launchers, Modrinth/CurseForge, OAuth2, updater)
├── preload.js                # Context-isolated IPC bridge (window.api)
├── src/
│   ├── index.html            # Application layout & modals
│   ├── styles.css            # Themes (Aurora, Emerald, Nether, Cyberpunk, Frost) & components
│   ├── renderer.js           # UI logic, 3D Canvas Skin Studio, Ctrl+K palette, drag & drop
│   └── i18n.js               # 7-language dictionary & live DOM localization
├── scripts/
│   └── set-channel.js        # Switches package.json between Stable & Beta channel configs
├── docs/
│   └── index.html            # Official GitHub Pages landing website
└── .github/workflows/
    └── release.yml           # Multi-platform CI/CD builds (Windows, Linux, macOS)
```

---

## Local Development Setup

### Prerequisites
- **Node.js** 18+ (Node 20 LTS recommended)
- **Git**

### Steps
```bash
git clone https://github.com/lumora-launcher/lumora-launcher.git
cd lumora-launcher
npm install
npm start
```

> **Windows PowerShell users:** If script execution policy blocks `npm.ps1`, use `npm.cmd` instead (`npm.cmd install`, `npm.cmd start`).

---

## Before Opening a Pull Request

1. **Syntax verification** — Ensure all JavaScript entry points parse cleanly:
   ```bash
   node --check main.js
   node --check preload.js
   node --check src/i18n.js
   node --check src/renderer.js
   ```
2. **Security rules** — Never enable `nodeIntegration: true`, disable `contextIsolation`, log Microsoft/Minecraft access tokens, or bypass GitHub release hash verification.
3. **Internationalization (`src/i18n.js`)** — If you add user-facing text, add translations (or at minimum `tr` and `en` keys) to `src/i18n.js` so all 7 languages stay consistent.
4. **Commit messages** — Use clear conventional prefixes such as `feat:`, `fix:`, `docs:`, `refactor:`, or `chore:`.

---

## Adding a New Language

1. Add a new ISO-639-1 language code block in `src/i18n.js` matching the keys in `en`.
2. Add an `<option>` entry in `#titlebarLangSelect` inside `src/index.html`.
3. Test switching to the new language in-app across Home, Profiles, Modrinth, Servers, Settings, and Updates.

---

## Code Signing & Automated Releases

Tagged releases (`v*`) are built automatically via `.github/workflows/release.yml` on GitHub-hosted Windows, Linux, and macOS runners for full build transparency.

---

## License

By contributing, you agree that your contributions will be licensed under the **MIT License**.
