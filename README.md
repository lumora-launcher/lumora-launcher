<div align="center">
  <p>
    <img src="assets/icon.png" width="110" height="110" alt="Lumora Launcher Stable Icon" />
    &nbsp;&nbsp;&nbsp;
    <img src="assets/icon-beta.png" width="110" height="110" alt="Lumora Launcher Beta Icon" />
  </p>
  <h1>Lumora Launcher</h1>
  <p><strong>Modern, fast, and 100% open-source Minecraft Launcher — Built with Electron</strong></p>
  <p>
    <img src="https://img.shields.io/badge/version-v1.6.1--beta-orange?style=for-the-badge" alt="Version" />
    <img src="https://img.shields.io/badge/license-MIT-20d6a8?style=for-the-badge" alt="MIT License" />
    <img src="https://img.shields.io/badge/platform-Windows%20|%20Linux%20|%20macOS-7c5cff?style=for-the-badge" alt="Cross-Platform" />
    <img src="https://img.shields.io/badge/languages-7%20(TR%20|%20EN%20|%20DE%20|%20ES%20|%20RU%20|%20FR%20|%20PT)-38bdf8?style=for-the-badge" alt="7 Languages" />
  </p>
  <p>
    <a href="https://lumora-launcher.github.io/lumora-launcher/">🌐 Official Website</a> ·
    <a href="https://github.com/lumora-launcher/lumora-launcher/releases">⬇ Download Releases</a> ·
    <a href="PRIVACY_POLICY.md">🔒 Privacy Policy</a> ·
    <a href="#-english">🇬🇧 English</a> ·
    <a href="#-türkçe">🇹🇷 Türkçe</a> ·
    <a href="#-5-color-themes--5-renk-teması">🎨 Themes</a> ·
    <a href="https://github.com/lumora-launcher/lumora-launcher/issues">🐞 Report Issue</a>
  </p>
</div>

---

## 📸 UI & Feature Showcase / Arayüz & Özellik Vitrini

<p align="center">
  <img src="assets/screenshots/hero-en.png" width="92%" alt="Lumora Launcher Home Screen (English UI)" />
</p>

<table>
  <tr>
    <td width="50%" align="center">
      <strong>🧩 Isolated Instances & Managers</strong><br/>
      <sub>Mods, Shaders, Resource Packs, World Backups & Config Editor</sub><br/><br/>
      <img src="assets/screenshots/feature-instances.png" alt="Isolated Instances Manager" />
    </td>
    <td width="50%" align="center">
      <strong>🟢 Modrinth Content Store</strong><br/>
      <sub>1-Click Mods, Modpacks (.mrpack), Shaders & Auto-Dependencies</sub><br/><br/>
      <img src="assets/screenshots/feature-modrinth.png" alt="Modrinth Store" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>🌐 Live Server Ping & Quick Join</strong><br/>
      <sub>Real-time player count, latency (ms), MOTD & direct launch</sub><br/><br/>
      <img src="assets/screenshots/feature-servers.png" alt="Server List and Quick Join" />
    </td>
    <td width="50%" align="center">
      <strong>👕 Built-in 3D Skin Studio (Alex & Steve)</strong><br/>
      <sub>True 3px slim & 4px classic renderer, Mojang lookup, local & MS upload</sub><br/><br/>
      <img src="assets/screenshots/feature-skin-studio.png" alt="3D Skin Studio" />
    </td>
  </tr>
</table>

---

## 🎨 5 Color Themes / 5 Renk Teması

<table>
  <tr>
    <td width="33.3%" align="center">
      <strong>🌌 Aurora (Purple &amp; Teal)</strong><br/>
      <img src="assets/screenshots/theme-aurora.png" alt="Aurora Theme" />
    </td>
    <td width="33.3%" align="center">
      <strong>💚 Emerald / Zümrüt</strong><br/>
      <img src="assets/screenshots/theme-emerald.png" alt="Emerald Theme" />
    </td>
    <td width="33.3%" align="center">
      <strong>🔥 Nether (Crimson &amp; Magma)</strong><br/>
      <img src="assets/screenshots/theme-nether.png" alt="Nether Theme" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>⚡ Cyberpunk (Neon Pink &amp; Cyan)</strong><br/>
      <img src="assets/screenshots/theme-cyber.png" alt="Cyberpunk Theme" />
    </td>
    <td width="50%" align="center">
      <strong>❄️ Frost / Buzul (Sapphire Ice)</strong><br/>
      <img src="assets/screenshots/theme-frost.png" alt="Frost Theme" />
    </td>
  </tr>
</table>

---

## 🇬🇧 English

### ✨ Key Features

- **🗂️ Isolated Profile (Instance) Management:** Keep **Fabric**, **NeoForge**, **Forge**, **OptiFine**, **Quilt**, and **Vanilla** profiles completely separated with dedicated `mods`, `saves`, `shaderpacks`, and `config` directories — plus **1-Click Profile Duplication**, **Name & Icon Editor**, per-profile **RAM limits**, and automatic base Vanilla verification.
- **📦 Universal Drag & Drop & CurseForge `.zip` Import:** Drop `.jar` mods, `.zip` shaders/resource packs, **CurseForge modpack `.zip` (`manifest.json`)**, or `.mrpack` modpacks anywhere onto the window. Automatically downloads mods and opens direct browser tabs for CurseForge mods that restrict 3rd-party API downloads.
- **🪶 Low-RAM Mode on Launch:** Frees **~250–350 MB** of Electron renderer RAM while playing by destroying the UI window on launch and automatically restoring it when Minecraft exits.
- **🎮 Cross-Platform Discord Rich Presence (RPC):** Built-in pure Node.js Discord IPC client (Windows Named Pipe + Linux/macOS Unix sockets) with optional custom Discord Application Client ID in Settings.
- **🟢 Integrated Modrinth Store & `.mrpack` Support:** Browse, search, and install **Mods**, **Modpacks (`.mrpack`)**, **Shaders**, and **Resource Packs** without leaving the launcher. Automatically installs required dependencies (*Fabric API*, *Cloth Config*, etc.), checks SHA-1 mod updates, and supports `.mrpack` import/export.
- **📥 Launcher Import Wizard:** Migrate existing profiles, mods, and worlds from official `.minecraft`, **CurseForge**, **Prism Launcher**, **MultiMC**, and **Modrinth App** in one click.
- **👕 Built-in 3D Canvas Skin Studio (Steve 4px & Alex 3px):** Live Mojang API lookup, automatic 3px slim (*Alex*) vs 4px classic (*Steve*) arm rendering, legacy `64×32` hat fix, local `.png` skin picker, **1-click `CustomSkinLoader` install**, `.png` download, and direct Microsoft skin upload.
- **⚙️ In-App Config Editor & Installer Cache Cleaner:** Edit `options.txt`, `optionsof.txt`, and mod `config/` files right inside the launcher, and clear temporary Forge/OptiFine installer caches safely in one click.
- **🌐 Live Server List & QuickPlay:** Inspect real-time server MOTD, icon, ping (ms), and player counts via Minecraft SLP, and join directly skipping the main menu.
- **🌍 World Manager, ZIP Backups & Screenshot Gallery:** Launch directly into singleplayer worlds, create/restore `.zip` backups, and browse in-game `F2` screenshots.
- **🔐 Microsoft (Xbox Live) & Offline Auth:** Sign in with your official Microsoft account (encrypted locally via Windows DPAPI `safeStorage`) or play in offline mode with model/UUID parity support.
- **🩺 Pre-Launch Mod & Dependency Doctor:** Scans `.jar` metadata (`fabric.mod.json`, `mods.toml`, `neoforge.mods.toml`) before launching to catch missing dependencies (such as *Fabric API* or *Cloth Config*) and version mismatches with 1-click Modrinth search.
- **📸 Screenshot (`F2`) Clipboard Copy & Preview:** Click any in-game screenshot for full-screen preview or copy the image directly to your clipboard to paste straight into Discord (`Ctrl+V`).
- **⌨️ `Ctrl + K` Command Palette:** Jump to any profile, switch themes, run Mod Doctor, or search Modrinth instantly from anywhere via keyboard.
- **🔍 Smart Crash Analyzer & `mclo.gs` Log Share:** Detects missing library mods, Java mismatches, Mixin conflicts, or RAM limits in `latest.log` / `crash-reports`, and uploads token-redacted logs to `mclo.gs`.
- **🌍 7 Built-in Languages + OS Auto-Detection:** Automatically matches your OS language on first launch with instant switching between **🇹🇷 Türkçe**, **🇬🇧 English**, **🇩🇪 Deutsch**, **🇪🇸 Español**, **🇷🇺 Русский**, **🇫🇷 Français**, and **🇧🇷 Português** across every page and card.
- **🎨 Customizable UI:** 5 color themes (*Aurora*, *Emerald*, *Nether*, *Cyberpunk*, *Frost*), 3 layouts (*Modern Cards*, *Cinematic Dock*, *Minimal Focus*), animated splash intro, and JVM optimization presets (*Aikar's Flags*, *Low-End*).
- **🔒 Silent Official Auto-Updater & Beta Toggle:** Locked strictly to the official `lumora-launcher/lumora-launcher` GitHub repository with SHA-512 verification, silent background installation, and an optional Beta/pre-release update toggle.

### 🧪 Separate Stable & Beta Channels

Lumora can be packaged from the same codebase as **two independent Windows applications** that install side-by-side without overwriting each other:
- **Stable (`com.lumora.launcher`):** Purple/Teal cube icon, `Lumora Launcher`.
- **Beta (`com.lumora.launcher.beta`):** Solar Amber/Orange cube icon, `Lumora Launcher Beta`, with distinct `BETA` UI badges and pre-release update detection.

### 🧱 Tech Stack & Architecture

- **Core:** Electron + Node.js (`main.js` handles isolated instances, Java runtime provisioning, Modrinth/CurseForge archive installers, Mojang/Microsoft OAuth2 + DPAPI `safeStorage`, SLP server ping, Discord IPC, and GitHub release verification).
- **Preload Bridge:** Strict `contextIsolation: true`, `nodeIntegration: false` IPC bridge in [`preload.js`](preload.js).
- **Frontend:** Zero-framework vanilla HTML/CSS/JS (`src/index.html`, `src/styles.css`, `src/renderer.js`, `src/i18n.js`) with custom 3D Canvas Steve/Alex skin engine.
- **CI/CD:** Automated multi-platform builds via GitHub Actions (`.github/workflows/release.yml`) targeting Windows (NSIS `.exe` + Portable `.zip`), Linux (`AppImage` + `.deb`), and macOS (`.dmg`).

Contributions are welcome! Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening a pull request.

### 🛠️ Developer Setup

```bash
# Install dependencies
npm install

# Run in development mode
npm start

# Build platform packages
npm run dist:stable    # Windows NSIS (.exe) + Portable (.zip)
npm run dist:beta      # Windows Beta build
npm run dist:linux     # Linux AppImage + .deb
npm run dist:mac       # macOS .dmg
```

> **Windows PowerShell note:** If PowerShell blocks `npm.ps1` due to execution policy, use `npm.cmd` instead of `npm` (e.g. `npm.cmd install`, `npm.cmd start`).

---

## 🇹🇷 Türkçe

### ✨ Neler Var? (v1.6.1-beta)

- **🎮 Otomatik Lumora Client UI & Karanlık Açılış Ekranı:** Hiçbir profile tek tek tıklamadan tüm profillerde oyun başlarken otomatik uygulanır; kırmızı Mojang yükleme ekranını karanlık Aurora ekranına dönüştürür (`Drippy Loading Screen`), LabyMod tarzı sol cam menü + 3D oyuncu (`FancyMenu v3`) ve MC 26.x uyumlu dikişsiz 360° **Aurora + Dağ Panoraması** kurar.
- **📰 Resmi Minecraft Haberleri & Yama Notları + Ayarlar İçi Görünüm:** Kenar çubuğundan tek tıkla canlı Mojang yama notlarını okuyabilir, Ayarlar içindeki *Görünüm & Client UI* sekmesinden tema ve alt bar düzenini özelleştirebilirsin.

- **🎨 Yeni Nesil Bento Hero Arayüzü & Yüzen Dock:** Sinematik cam hero banner, ana sayfada **Son Dünyalar (QuickPlay)** + **Hızlı Sunucular** Bento kartları ve yüzen cam kenar çubuğu.
- **✨ Dahili Lumora Oyun İçi Menü Paketi:** Tek tıkla aktif profile özel 360° **Aurora Panorama**, modern cam butonlar ve özel splash yazıları ekler (Vanilla dahil her sürümle %100 uyumlu, 0 FPS kaybı).
- **🔍 Akıllı Modrinth Arama & Eksiksiz API/Bağımlılık Motoru:** Arama metni girildiğinde otomatik *En Alakalı* sıralama, Modrinth URL/slug ile doğrudan bulma, `1.x` sürüm ailesi esnek arama, `version_id` bağımlılık çözme ve `.jar` içi otomatik API (*Fabric API, Cloth Config, Architectury, YACL, GeckoLib* vb.) kurulumu.

- **🗂️ İzole Profil (Instance) Yönetimi:** Ana oyun klasörünü bozmadan **Fabric**, **NeoForge**, **OptiFine**, **Forge**, **Quilt** ve **Vanilla** profillerini birbirinden bağımsız `mods`, `saves`, `shaderpacks` ve `config` klasörlerinde tut; tek tıkla **Profili Çoğalt**, **Ad & Simge Düzenle**, profile özel RAM seç ve ana sürümü otomatik denetle.
- **🔥 CurseForge Modpack (`.zip`) İçe Aktarma:** RLCraft, ATM, FTB gibi CurseForge `.zip` paketlerindeki `manifest.json` ve `overrides/` klasörünü okuyup yeni profil oluşturur; 3. parti indirmeye kapalı modlar için tarayıcıda tek tıkla indirme sekmeleri açar.
- **🪶 Oyun Başlayınca RAM Tasarrufu (Low-RAM Mode):** Oyun açıldığında Electron arayüz penceresini tamamen bellekten boşaltıp **~250–350 MB RAM'i** doğrudan Minecraft'a bırakır; oyun kapandığında launcher otomatik olarak geri açılır.
- **🩺 Oyun Öncesi Mod & Bağımlılık Doktoru:** Oyuna girmeden önce `.jar` mod dosyalarının içini tarar; eksik bir kütüphane (*Fabric API*, *Cloth Config* vb.) veya uyumsuz Minecraft sürümü varsa çökmeden uyarır.
- **⌨️ `Ctrl + K` Hızlı Komut & Arama Paleti:** Launcher'ın herhangi bir yerinden profil değiştir, Modrinth'te ara, tema değiştir veya Mod Doktoru'nu başlat.
- **📦 Evrensel Sürükle-Bırak Kurulumu:** Pencerenin herhangi bir yerine `.jar` mod, `.zip` shader/kaynak paketi, CurseForge `.zip` veya `.mrpack` modpack dosyası sürükleyip bırakarak otomatik kur.
- **🟢 Modrinth İçerik Mağazası & `.mrpack` Desteği:** Tarayıcıya ihtiyaç duymadan **Mod**, **Modpack (`.mrpack`)**, **Shader** ve **Kaynak Paketi** ara, gerekli bağımlılıklarıyla (*Fabric API* vb.) birlikte tek tıkla kur ve `.mrpack` içe/dışa aktar.
- **📥 Başka Launcher'dan Profil Göçü:** Mevcut `.minecraft`, **CurseForge**, **Prism Launcher**, **MultiMC** ve **Modrinth App** profillerini tek tıkla Lumora'ya kopyala.
- **👕 Dahili 3B Skin & Karakter Stüdyosu (Steve 4px & Alex 3px):** Resmi Mojang API sorgusu, otomatik **Alex (3px ince kol)** / **Steve (4px klasik kol)** 3B çizim, eski `64×32` şapka siyahlığı düzeltmesi, bilgisayardan özel `.png` seçme, tek tıkla `CustomSkinLoader` kurulumu ve Microsoft hesabına doğrudan skin yükleme.
- **🎮 Çoklu Platform Discord Rich Presence (RPC):** Windows, Linux ve macOS IPC destekli saf Node.js Discord RPC istemcisi + Ayarlar'dan özel Discord Application Client ID desteği.
- **🐧 Çoklu Platform & GitHub Actions CI/CD:** Windows (NSIS `.exe` + Portable `.zip`), Linux (`AppImage` + `.deb`) ve macOS (`.dmg`) dağıtım desteği.
- **⚙️ Uygulama İçi Config Düzenleyici & Önbellek Temizleyici:** Profilin `options.txt` ve `config/` dosyalarını arayüzden düzenle; tek tıkla geçici Forge/OptiFine kurulum önbelleğini temizle.
- **🌐 Canlı Sunucu Listesi & Tek Tıkla Bağlan (`QuickPlay`):** Sunucuların canlı oyuncu sayısını, ping (ms) süresini ve MOTD açıklamasını gör; tek tıkla doğrudan bağlan.
- **🌍 Dünya (`saves`) Yöneticisi, ZIP Yedekleme & Ekran Görüntüsü Panosu (`F2`):** Tek oyunculu dünyalarını `.zip` olarak yedekle/geri yükle; oyun içi `F2` ekran görüntülerini büyütüp tek tıkla Discord için panoya kopyala.
- **🔐 Microsoft (Xbox Live) & Çevrimdışı Hesap Desteği:** Resmi Microsoft oturumları Windows DPAPI (`safeStorage`) ile şifrelenerek saklanır.
- **🔍 Akıllı Çökme Analizcisi & `mclo.gs` Log Paylaşımı:** Çökme sebeplerini açıklar ve token bilgileri gizlenmiş logu tek tıkla `mclo.gs`'e yükler.
- **🌍 Tam Kapsamlı 7 Dil Desteği + Otomatik Dil Algılama:** İlk açılışta sistem dilini otomatik algılar; **🇹🇷 Türkçe**, **🇬🇧 English**, **🇩🇪 Deutsch**, **🇪🇸 Español**, **🇷🇺 Русский**, **🇫🇷 Français**, **🇧🇷 Português** arasında tüm kartlar ve ayarlarla anında geçiş yap.
- **🧪 Normal & Beta Ayrı Kurulumlar + Beta Kanal Tercihi:** Beta sürümleri altın-kehribar simgesi, `BETA` rozetleri, Güncellemeler sayfasındaki Beta güncelleme anahtarı ve ayrı kurulum kimliğiyle (`com.lumora.launcher.beta`) normal sürümün üzerine yazmadan kurulur.

### 🛠️ Geliştirici Kurulumu

```bash
# Bağımlılıkları yükle
npm install

# Geliştirici modunda başlat
npm start

# Kurulum paketleri oluştur
npm run dist:stable    # Windows Kurulum (.exe) + Portable (.zip)
npm run dist:beta      # Windows Beta sürüm
npm run dist:linux     # Linux AppImage + .deb
npm run dist:mac       # macOS .dmg
```

> **Windows PowerShell notu:** PowerShell `npm.ps1` çalıştırmayı engelliyorsa `npm` yerine `npm.cmd` kullanabilirsiniz (örn. `npm.cmd install`, `npm.cmd start`). Katkıda bulunmak için [`CONTRIBUTING.md`](CONTRIBUTING.md) dosyasına göz atabilirsiniz.

---

## ⚖️ Disclaimer / Yasal Uyarı

> **NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.**

- **Lumora Launcher** is a 100% independent, original, and open-source project licensed under the **MIT License**. It has **no affiliation, partnership, sponsorship, or agreement** with **Microsoft Corporation** or **Mojang Studios**.
- **Lumora Launcher**, tamamen özgün olarak geliştirilmiş bağımsız ve açık kaynaklı bir yazılımdır. **Microsoft Corporation** veya **Mojang Studios** ile hiçbir resmi anlaşması, ortaklığı veya bağlantısı bulunmamaktadır.
- "Minecraft" and all associated assets belong to Microsoft Corporation / Mojang Studios. Official Microsoft authentication communicates directly with Microsoft/Xbox Live OAuth2 and Minecraft Services endpoints; no credentials or tokens are ever sent to any third-party server.

## 🔐 Privacy & Code Signing Policy

- **Privacy Policy:** Lumora Launcher collects **no telemetry, analytics, or personal data**. Read our full [Privacy Policy](PRIVACY_POLICY.md) ([web version](https://lumora-launcher.github.io/lumora-launcher/privacy.html)).
- **Code Signing Policy:** Free code signing provided by [SignPath.io](https://about.signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). See [CODE_SIGNING_POLICY.md](CODE_SIGNING_POLICY.md) for team roles and build verification details.

## 📄 License / Lisans

Released under the [MIT License](LICENSE).
