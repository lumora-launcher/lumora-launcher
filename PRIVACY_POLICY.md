# Privacy Policy — Lumora Launcher

**Effective Date:** December 2, 2026  
**Project:** Lumora Launcher (`lumora-launcher/lumora-launcher`)  
**License:** MIT License (100% Open Source)

---

## 1. Overview & Zero-Telemetry Commitment

**Lumora Launcher** is a free, open-source, community-driven Minecraft launcher. We respect your privacy and adhere to a strict **no-telemetry, no-tracking, no-advertising** policy:

- Lumora Launcher **does not** collect, store, sell, or share personal data, analytics, crash telemetry, hardware fingerprints, or usage statistics on any developer-owned server.
- Lumora Launcher operates **no backend server** of its own. All launcher configuration, profiles, mods, worlds, and account sessions remain strictly on your local computer.

---

## 2. Data Stored Locally on Your Device

To function as a Minecraft launcher, Lumora Launcher stores the following files locally in your operating system's application data directory (e.g. `%APPDATA%\lumora-launcher` and `%APPDATA%\.lumora` on Windows, or `~/.config/lumora-launcher` on Linux):

- **Launcher Preferences (`settings.json`):** Theme, language, RAM allocation, Java path, window size, and update preferences.
- **Profiles & Game Data (`instances/`):** Isolated Minecraft profiles, mods, resource packs, shaders, configs, screenshots, and singleplayer worlds.
- **Account Sessions (`accounts.json`):** If you sign in with an official Microsoft (Xbox Live) account, your OAuth2 access/refresh tokens are encrypted locally using your operating system's native credential encryption (`Electron safeStorage` / Windows DPAPI). Tokens are **never** transmitted to any third-party server other than Microsoft/Mojang's official authentication endpoints.

---

## 3. External Network Connections

Lumora Launcher only connects directly to well-known official or user-requested external services when needed for core functionality:

| Service | Purpose | Data Sent |
| :--- | :--- | :--- |
| **Microsoft / Xbox Live / Minecraft Services** (`login.microsoftonline.com`, `user.auth.xboxlive.com`, `api.minecraftservices.com`) | Official Minecraft login & skin upload (only when you choose Microsoft login) | Standard OAuth2 credentials / tokens directly to Microsoft |
| **Mojang / Piston Meta** (`piston-meta.mojang.com`, `sessionserver.mojang.com`, `api.mojang.com`) | Downloading official Minecraft versions, assets, libraries, and public player skin textures | Requested version ID or Minecraft username/UUID |
| **Mod Loader Providers** (Fabric, Quilt, Forge, NeoForge, OptiFine, Adoptium/Eclipse Temurin Java) | Downloading mod loader metadata and official Java runtimes | Requested version metadata |
| **Modrinth API** (`api.modrinth.com`, `cdn.modrinth.com`) | Browsing/downloading Mods, Modpacks (`.mrpack`), Shaders, Resource Packs, and checking SHA-1 mod updates | Search queries and SHA-1 hashes of installed mod files when checking updates |
| **CurseForge Metadata & CDN** (`api.curse.tools`, `edge.forgecdn.net`) | Resolving mod files only when you explicitly import a CurseForge `.zip` modpack | Project IDs and File IDs listed inside your `.zip` manifest |
| **GitHub API & Releases** (`api.github.com`, `github.com/lumora-launcher/lumora-launcher`) | Checking for and downloading verified launcher updates (SHA-256 / SHA-512 verified) | Standard HTTP `User-Agent` header (`Lumora-Launcher/<version>`) |
| **mclo.gs** (`api.mclo.gs`) | Optional log sharing **only when you explicitly click "Share Logs"** | Game log text with access tokens and session IDs automatically redacted beforehand |
| **Local Discord Client (IPC)** | Optional Rich Presence status (only if enabled in Settings) | Local inter-process message to your local Discord desktop app; no external server |

Each external service above is governed by its own respective privacy policy.

---

## 4. Children's Privacy

Lumora Launcher does not knowingly collect any personal information from anyone, including children under the age of 13.

---

## 5. Security & Transparency

- All source code is publicly auditable at [https://github.com/lumora-launcher/lumora-launcher](https://github.com/lumora-launcher/lumora-launcher).
- Official builds are compiled transparently via GitHub Actions.
- You can delete all locally stored launcher data at any time by uninstalling the application and deleting your local `.lumora` / `lumora-launcher` data folder.

---

## 6. Changes to This Policy & Contact

If this Privacy Policy is updated in future releases, the revised version will be published in this repository and on our official website with an updated effective date.

For privacy questions or security reports, please open an issue at:  
[https://github.com/lumora-launcher/lumora-launcher/issues](https://github.com/lumora-launcher/lumora-launcher/issues)

---

## 🇹🇷 Gizlilik Politikası (Özet)

**Lumora Launcher**, tamamen açık kaynaklı (`MIT Lisansı`) ve reklamsız bir Minecraft başlatıcısıdır:
- Hiçbir kullanıcı verisi, telemetri, analiz veya donanım bilgisi geliştiriciye ait herhangi bir sunucuya **toplanmaz ve gönderilmez**.
- Tüm ayarlarınız, profilleriniz, modlarınız ve dünyalarınız yalnızca kendi bilgisayarınızda saklanır.
- Microsoft (Xbox Live) girişi yapıldığında oturum anahtarları işletim sisteminizin yerel şifreleme altyapısı (**Windows DPAPI / `safeStorage`**) ile cihazınızda şifrelenir ve yalnızca resmi Microsoft/Mojang sunucularıyla iletişim kurar.
- Log paylaşımı (`mclo.gs`) yalnızca siz manuel olarak tıkladığınızda çalışır ve erişim anahtarlarını (`accessToken`, `uuid` vb.) otomatik olarak maskeler.
