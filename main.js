// ============================================================
//  Lumora Launcher - Ana süreç (Electron main process)
//  Resmi GitHub: https://github.com/lumora-launcher/lumora-launcher
// ============================================================
const { app, BrowserWindow, ipcMain, dialog, shell, Tray, Menu, nativeImage, safeStorage, clipboard } = require('electron');

// Loglarda erişim anahtarlarının (token) görünmesini engelle
function redactSecrets(text) {
  return String(text || '')
    .replace(/(--accessToken\s+)\S+/gi, '$1[GİZLENDİ]')
    .replace(/("?access_?token"?\s*[:=]\s*"?)[A-Za-z0-9._\-]{20,}/gi, '$1[GİZLENDİ]')
    .replace(/eyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}/g, '[GİZLENDİ]');
}
const path = require('path');
const fs = require('fs');
const os = require('os');
const crypto = require('crypto');
const net = require('net');
const zlib = require('zlib');
const { execFile, spawn } = require('child_process');
const AdmZip = require('adm-zip');
const { Client, Authenticator } = require('minecraft-launcher-core');
const { autoUpdater } = require('electron-updater');

const APP_NAME = 'Lumora';
const GITHUB_OWNER = 'lumora-launcher';
const GITHUB_REPO = 'lumora-launcher';
const GITHUB_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`;

const pkg = require('./package.json');
const getAppVersion = () => pkg.version || app.getVersion();
const isBetaChannel = () => /-(beta|alpha|rc|preview)/i.test(getAppVersion());
const MANIFEST_URL = 'https://piston-meta.mojang.com/mc/game/version_manifest_v2.json';
const MODRINTH_API = 'https://api.modrinth.com/v2';
const USER_AGENT = `Lumora-Launcher/${getAppVersion()} (github.com/lumora-launcher/lumora-launcher)`;

let win = null;
let tray = null;
let isQuitting = false;
let gameRunning = false;
let manifestCache = null;

// ---------------- Ayarlar & Profiller (Instances) ----------------
const settingsFile = () => path.join(app.getPath('userData'), 'settings.json');
const instancesFile = () => path.join(app.getPath('userData'), 'instances.json');
const accountsFile = () => path.join(app.getPath('userData'), 'accounts.json');

function defaultSettings() {
  return {
    username: '',
    authMode: 'offline', // 'offline' | 'microsoft'
    activeAccountId: '',
    version: '',
    activeInstanceId: 'default-vanilla',
    ramMax: Math.min(4096, Math.floor(os.totalmem() / 1024 / 1024 / 2 / 512) * 512),
    javaPath: '',
    fullscreen: false,
    width: 1280,
    height: 720,
    gameDir: path.join(app.getPath('appData'), '.lumora'),
    showSnapshots: false,
    closeOnLaunch: true,
    ramSaverOnLaunch: true,
    minimizeToTray: true,
    discordRpc: true,
    discordClientId: '',
    language: '',
    receiveBetaUpdates: true,
    offlineSkinModel: 'classic', // 'classic' | 'slim'
    customSkinDataUrl: '',
    jvmArgs: '',
    theme: 'aurora',
    layoutStyle: 'modern',
    animationsEnabled: true,
    animationStyle: 'balanced',
    splashEnabled: true,
    neonEffectsEnabled: false,
    snowEnabled: true,
    autoLumoraClientUi: true,
    autoUpdateCheck: true
  };
}

function loadSettings() {
  try {
    const data = JSON.parse(fs.readFileSync(settingsFile(), 'utf8'));
    return { ...defaultSettings(), ...data };
  } catch {
    return defaultSettings();
  }
}

function saveSettings(s) {
  fs.mkdirSync(path.dirname(settingsFile()), { recursive: true });
  fs.writeFileSync(settingsFile(), JSON.stringify(s, null, 2));
}

function defaultInstances() {
  return [
    {
      id: 'default-vanilla',
      name: 'Vanilla Son Sürüm',
      mcVersion: '1.21.4',
      loader: 'vanilla', // 'vanilla' | 'fabric' | 'quilt' | 'forge'
      loaderVersion: '',
      icon: 'grass',
      ramMax: 0, // 0 = genel ayarı kullan
      createdAt: Date.now(),
      lastPlayed: 0,
      playTimeMs: 0
    },
    {
      id: 'default-fabric',
      name: 'Fabric Performans (1.21.4)',
      mcVersion: '1.21.4',
      loader: 'fabric',
      loaderVersion: '',
      icon: 'fabric',
      ramMax: 0,
      createdAt: Date.now(),
      lastPlayed: 0,
      playTimeMs: 0
    }
  ];
}

function loadInstances() {
  try {
    const list = JSON.parse(fs.readFileSync(instancesFile(), 'utf8'));
    if (Array.isArray(list) && list.length > 0) return list;
    const def = defaultInstances();
    saveInstances(def);
    return def;
  } catch {
    const def = defaultInstances();
    saveInstances(def);
    return def;
  }
}

function saveInstances(list) {
  fs.mkdirSync(path.dirname(instancesFile()), { recursive: true });
  fs.writeFileSync(instancesFile(), JSON.stringify(list, null, 2));
}

function getInstanceDir(instanceId, baseGameDir) {
  const root = baseGameDir || loadSettings().gameDir;
  const safeId = String(instanceId || 'default-vanilla').replace(/[^a-zA-Z0-9_-]/g, '_');
  const dir = path.join(root, 'instances', safeId);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

// ---------------- Sistem Tepsisi (System Tray) & Discord Rich Presence ----------------
function setupTray() {
  if (tray) return;
  const beta = isBetaChannel();
  const iconPath = path.join(__dirname, 'assets', beta ? 'icon-beta.ico' : 'icon.ico');
  const pngPath = path.join(__dirname, 'assets', beta ? 'icon-beta.png' : 'icon.png');
  const targetIcon = fs.existsSync(iconPath)
    ? iconPath
    : fs.existsSync(pngPath)
    ? pngPath
    : path.join(__dirname, 'assets', 'icon.ico');
  if (!fs.existsSync(targetIcon)) return;

  try {
    tray = new Tray(nativeImage.createFromPath(targetIcon));
    tray.setToolTip(`${APP_NAME} Launcher${beta ? ' BETA' : ''} v${getAppVersion()}`);
    const updateMenu = () => {
      const s = loadSettings();
      const instances = loadInstances();
      const activeInst = instances.find((x) => x.id === s.activeInstanceId) || instances[0];
      const menu = Menu.buildFromTemplate([
        {
          label: `${APP_NAME} Launcher${beta ? ' BETA' : ''} v${getAppVersion()}`,
          enabled: false
        },
        { type: 'separator' },
        {
          label: 'Launcher Penceresini Göster',
          click: () => ensureMainWindow()
        },
        {
          label: `Aktif Profil Klasörü (${activeInst ? activeInst.name : 'Varsayılan'})`,
          click: () => {
            const dir = getInstanceDir(activeInst ? activeInst.id : 'default-vanilla', s.gameDir);
            shell.openPath(dir);
          }
        },
        {
          label: 'Ana Lumora Klasörünü Aç',
          click: () => {
            fs.mkdirSync(s.gameDir, { recursive: true });
            shell.openPath(s.gameDir);
          }
        },
        { type: 'separator' },
        {
          label: 'Tamamen Çıkış Yap',
          click: () => {
            isQuitting = true;
            app.quit();
          }
        }
      ]);
      tray.setContextMenu(menu);
    };
    updateMenu();
    tray.on('click', () => {
      if (!win || win.isDestroyed()) {
        ensureMainWindow();
        return;
      }
      if (win.isVisible()) {
        win.focus();
      } else {
        win.show();
        win.focus();
      }
    });
  } catch {
    // Tray oluşturulamazsa sessizce devam et
  }
}

// Saf Node.js Discord IPC (Rich Presence) İstemcisi (Windows, Linux & macOS)
// Discord Developer Portal'da (https://discord.com/developers/applications) "Lumora Launcher"
// uygulaması oluşturup Application ID'yi buraya veya Ayarlar > Discord Client ID alanına girebilirsiniz.
const DISCORD_CLIENT_ID = '';
let discordSocket = null;
let discordReady = false;
let lastDiscordState = null;

function getDiscordIpcCandidates(pipeIndex) {
  if (process.platform === 'win32') {
    return [`\\\\?\\pipe\\discord-ipc-${pipeIndex}`];
  }
  const base = process.env.XDG_RUNTIME_DIR || process.env.TMPDIR || process.env.TMP || process.env.TEMP || '/tmp';
  return [
    path.join(base, `discord-ipc-${pipeIndex}`),
    path.join(base, 'app', 'com.discordapp.Discord', `discord-ipc-${pipeIndex}`),
    path.join(base, 'snap.discord', `discord-ipc-${pipeIndex}`)
  ];
}

function encodeDiscordFrame(op, data) {
  const payload = Buffer.from(JSON.stringify(data), 'utf8');
  const frame = Buffer.alloc(8 + payload.length);
  frame.writeInt32LE(op, 0);
  frame.writeInt32LE(payload.length, 4);
  payload.copy(frame, 8);
  return frame;
}

function connectDiscordRpc(pipeIndex = 0) {
  const s = loadSettings();
  const clientId = String(s.discordClientId || DISCORD_CLIENT_ID || '').trim();
  if (!clientId || discordSocket || pipeIndex > 9) return;
  if (!s.discordRpc) return;

  const candidates = getDiscordIpcCandidates(pipeIndex);
  const pipePath = candidates.find((p) => process.platform === 'win32' || fs.existsSync(p)) || candidates[0];
  const sock = net.createConnection(pipePath);
  let connected = false;

  sock.once('connect', () => {
    connected = true;
    discordSocket = sock;
    sock.write(encodeDiscordFrame(0, { v: 1, client_id: clientId }));
  });

  sock.on('data', () => {
    if (!discordReady) {
      discordReady = true;
      if (lastDiscordState) setDiscordActivity(lastDiscordState);
    }
  });

  sock.once('error', () => {
    sock.destroy();
    if (!connected) {
      connectDiscordRpc(pipeIndex + 1);
    } else {
      discordSocket = null;
      discordReady = false;
    }
  });

  sock.once('close', () => {
    if (discordSocket === sock) {
      discordSocket = null;
      discordReady = false;
    }
  });
}

function setDiscordActivity(activity) {
  lastDiscordState = activity;
  const s = loadSettings();
  if (!s.discordRpc) {
    if (discordSocket) {
      try {
        discordSocket.write(encodeDiscordFrame(1, { cmd: 'SET_ACTIVITY', args: { pid: process.pid, activity: null }, nonce: crypto.randomUUID() }));
        discordSocket.destroy();
      } catch {}
      discordSocket = null;
      discordReady = false;
    }
    return;
  }

  if (!discordSocket) {
    connectDiscordRpc(0);
    return;
  }
  if (!discordReady) return;

  try {
    discordSocket.write(
      encodeDiscordFrame(1, {
        cmd: 'SET_ACTIVITY',
        args: {
          pid: process.pid,
          activity: {
            details: activity.details || 'Lumora Launcher',
            state: activity.state || 'Menüde Geziyor',
            timestamps: { start: activity.startTimestamp || Date.now() },
            assets: {
              large_image: 'minecraft',
              large_text: `Lumora Launcher v${getAppVersion()}`
            },
            buttons: [
              { label: 'Lumora Launcher (GitHub)', url: GITHUB_URL }
            ]
          }
        },
        nonce: crypto.randomUUID()
      })
    );
  } catch {
    // Sessizce geç
  }
}

// ---------------- Pencere & RAM Tasarrufu ----------------
let ramSaverActive = false;

function ensureMainWindow() {
  if (!win || win.isDestroyed()) {
    createWindow();
    return win;
  }
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
  return win;
}

function createWindow() {
  const beta = isBetaChannel();
  const iconExt = process.platform === 'win32' ? 'ico' : 'png';
  const iconPath = path.join(__dirname, 'assets', beta ? `icon-beta.${iconExt}` : `icon.${iconExt}`);
  const fallbackIcon = path.join(__dirname, 'assets', `icon.${iconExt}`);
  const resolvedIcon = fs.existsSync(iconPath) ? iconPath : fallbackIcon;
  win = new BrowserWindow({
    width: 1160,
    height: 720,
    minWidth: 980,
    minHeight: 620,
    frame: false,
    backgroundColor: '#0b0d14',
    title: `${APP_NAME} Launcher${beta ? ' BETA' : ''}`,
    icon: fs.existsSync(resolvedIcon) ? resolvedIcon : undefined,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
  win.once('ready-to-show', () => win.show());
  win.on('closed', () => {
    win = null;
  });
}

app.whenReady().then(() => {
  createWindow();
  setupTray();
  setupAutoUpdater();
  setDiscordActivity({
    details: 'Menüde Geziyor',
    state: 'Profil Hazırlanıyor',
    startTimestamp: Date.now()
  });
});
app.on('activate', () => ensureMainWindow());
app.on('before-quit', () => {
  isQuitting = true;
});
app.on('window-all-closed', () => {
  // Oyun çalışırken RAM Tasarrufu modunda renderer penceresi kapatılır ama ana süreç açık kalır
  if (gameRunning || ramSaverActive) return;
  if (process.platform !== 'darwin') app.quit();
});

const send = (channel, payload) => {
  if (win && !win.isDestroyed()) win.webContents.send(channel, payload);
};

// ---------------- Pencere kontrolleri ----------------
ipcMain.on('win:minimize', () => win.minimize());
ipcMain.on('win:maximize', () => (win.isMaximized() ? win.unmaximize() : win.maximize()));
ipcMain.on('win:hideToTray', () => {
  if (win) win.hide();
});
ipcMain.on('win:close', () => {
  if (gameRunning && loadSettings().minimizeToTray && win) {
    win.hide();
  } else if (win) {
    isQuitting = true;
    win.close();
  }
});

// ---------------- Ayar IPC ----------------
ipcMain.handle('settings:get', () => loadSettings());
ipcMain.handle('settings:save', (_e, s) => {
  const merged = { ...loadSettings(), ...s };
  saveSettings(merged);
  if (!merged.discordRpc) {
    setDiscordActivity(lastDiscordState || { details: 'Menüde Geziyor', state: 'Hazır' });
  } else if (!discordSocket) {
    connectDiscordRpc(0);
  }
  return true;
});
ipcMain.handle('system:info', () => ({
  totalRam: Math.floor(os.totalmem() / 1024 / 1024),
  appName: APP_NAME,
  appVersion: getAppVersion(),
  isBeta: isBetaChannel(),
  channel: isBetaChannel() ? 'beta' : 'stable',
  githubUrl: GITHUB_URL,
  isPackaged: app.isPackaged
}));

// ---------------- Gerçek Ağ / Mojang API Durum Kontrolü ----------------
ipcMain.handle('network:status', async () => {
  const start = Date.now();
  try {
    const res = await fetch(MANIFEST_URL, { method: 'HEAD' });
    const ms = Date.now() - start;
    return { online: res.ok, pingMs: ms };
  } catch {
    return { online: false, pingMs: null };
  }
});

ipcMain.handle('dialog:java', async () => {
  const r = await dialog.showOpenDialog(win, {
    title: 'Java dosyasını seç (javaw.exe)',
    filters: [{ name: 'Java', extensions: ['exe'] }],
    properties: ['openFile']
  });
  if (r.canceled || !r.filePaths[0]) return null;
  const info = await javaVersion(r.filePaths[0]);
  return { path: r.filePaths[0], ...info };
});

ipcMain.handle('dialog:folder', async () => {
  const r = await dialog.showOpenDialog(win, {
    title: 'Oyun klasörünü seç',
    properties: ['openDirectory', 'createDirectory']
  });
  return r.canceled ? null : r.filePaths[0];
});

ipcMain.handle('folder:open', (_e, dir) => {
  const target = dir || loadSettings().gameDir;
  fs.mkdirSync(target, { recursive: true });
  shell.openPath(target);
});

ipcMain.handle('external:open', (_e, url) => {
  if (typeof url === 'string' && /^https?:\/\//i.test(url)) {
    shell.openExternal(url);
  }
});

// ---------------- İzole Profil (Instance) Yönetimi ----------------
function isBaseVersionInstalled(mcVersion, baseGameDir) {
  const root = baseGameDir || loadSettings().gameDir;
  const vDir = path.join(root, 'versions', mcVersion);
  return (
    fs.existsSync(path.join(vDir, `${mcVersion}.jar`)) &&
    fs.existsSync(path.join(vDir, `${mcVersion}.json`))
  );
}

function countDirFiles(dir, extFilter) {
  if (!fs.existsSync(dir)) return 0;
  try {
    return fs.readdirSync(dir).filter((f) => !extFilter || extFilter.test(f)).length;
  } catch {
    return 0;
  }
}

function enrichInstance(inst) {
  const s = loadSettings();
  const dir = getInstanceDir(inst.id, s.gameDir);
  return {
    ...inst,
    dir,
    baseInstalled: isBaseVersionInstalled(inst.mcVersion, s.gameDir),
    modsCount: countDirFiles(path.join(dir, 'mods'), /\.jar(\.disabled)?$/i),
    packsCount: countDirFiles(path.join(dir, 'resourcepacks'), /\.zip$/i),
    shadersCount: countDirFiles(path.join(dir, 'shaderpacks'), /\.zip$/i)
  };
}

ipcMain.handle('instances:list', () => {
  const list = loadInstances();
  return list.map(enrichInstance);
});

ipcMain.handle('instances:create', (_e, data) => {
  const list = loadInstances();
  const id = 'inst-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  const inst = {
    id,
    name: String(data.name || 'Yeni Profil').trim().slice(0, 40),
    mcVersion: String(data.mcVersion || '1.21.4'),
    loader: ['vanilla', 'fabric', 'quilt', 'forge', 'neoforge', 'optifine'].includes(data.loader) ? data.loader : 'vanilla',
    loaderVersion: String(data.loaderVersion || ''),
    icon: String(data.icon || 'grass'),
    ramMax: Number(data.ramMax) || 0,
    createdAt: Date.now(),
    lastPlayed: 0,
    playTimeMs: 0
  };
  list.unshift(inst);
  saveInstances(list);

  // Alt klasörleri hazırla
  const dir = getInstanceDir(id);
  for (const sub of ['mods', 'resourcepacks', 'shaderpacks', 'config', 'saves', 'screenshots', 'backups']) {
    fs.mkdirSync(path.join(dir, sub), { recursive: true });
  }

  const s = loadSettings();
  saveSettings({ ...s, activeInstanceId: id, version: inst.mcVersion });
  return enrichInstance(inst);
});

ipcMain.handle('instances:update', (_e, data) => {
  const list = loadInstances();
  const idx = list.findIndex((x) => x.id === data.id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...data };
  saveInstances(list);
  return enrichInstance(list[idx]);
});

ipcMain.handle('instances:delete', (_e, id) => {
  let list = loadInstances();
  if (list.length <= 1) {
    return { ok: false, error: 'En az bir profil kalmalıdır.' };
  }
  const inst = list.find((x) => x.id === id);
  if (!inst) return { ok: false, error: 'Profil bulunamadı.' };

  list = list.filter((x) => x.id !== id);
  saveInstances(list);

  // Klasörü temizle
  const dir = getInstanceDir(id);
  try {
    fs.rmSync(dir, { recursive: true, force: true });
  } catch {
    // Klasör açıksa sorun etme
  }

  const s = loadSettings();
  if (s.activeInstanceId === id) {
    saveSettings({ ...s, activeInstanceId: list[0].id, version: list[0].mcVersion });
  }
  return { ok: true, activeId: list[0].id };
});

ipcMain.handle('instances:duplicate', (_e, id) => {
  try {
    const list = loadInstances();
    const src = list.find((x) => x.id === id);
    if (!src) return { ok: false, error: 'Kopyalanacak profil bulunamadı.' };

    const newId = 'inst-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
    const copyInst = {
      ...src,
      id: newId,
      name: `${src.name} (Kopya)`.slice(0, 42),
      createdAt: Date.now(),
      lastPlayed: 0,
      playTimeMs: 0
    };
    list.unshift(copyInst);
    saveInstances(list);

    const srcDir = getInstanceDir(src.id);
    const destDir = getInstanceDir(newId);
    for (const sub of ['mods', 'config', 'shaderpacks', 'resourcepacks', 'screenshots']) {
      const subSrc = path.join(srcDir, sub);
      if (fs.existsSync(subSrc)) {
        copyFolderRecursiveSync(subSrc, path.join(destDir, sub));
      } else {
        fs.mkdirSync(path.join(destDir, sub), { recursive: true });
      }
    }
    for (const extraDir of ['saves', 'backups']) {
      fs.mkdirSync(path.join(destDir, extraDir), { recursive: true });
    }
    for (const f of ['options.txt', 'optionsof.txt', '.lumora-content.json']) {
      const fSrc = path.join(srcDir, f);
      if (fs.existsSync(fSrc)) fs.copyFileSync(fSrc, path.join(destDir, f));
    }

    const s = loadSettings();
    saveSettings({ ...s, activeInstanceId: newId, version: copyInst.mcVersion });
    return { ok: true, instance: enrichInstance(copyInst) };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

ipcMain.handle('instances:openFolder', (_e, id, subFolder) => {
  const dir = getInstanceDir(id);
  const target = subFolder ? path.join(dir, subFolder) : dir;
  fs.mkdirSync(target, { recursive: true });
  shell.openPath(target);
});

// ---------------- Mod / Shader / Kaynak Paketi Dosya Yönetimi + Modrinth ----------------
function folderForType(projectType) {
  if (projectType === 'shader') return 'shaderpacks';
  if (projectType === 'resourcepack') return 'resourcepacks';
  return 'mods';
}

function sha1File(filePath) {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha1').update(buf).digest('hex');
}

function loadModMetaFile(instanceDir) {
  const p = path.join(instanceDir, '.lumora-content.json');
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return {};
  }
}

function saveModMetaFile(instanceDir, meta) {
  const p = path.join(instanceDir, '.lumora-content.json');
  fs.writeFileSync(p, JSON.stringify(meta, null, 2));
}

function normalizeModKey(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')
    .replace(/\b(fabric|forge|neoforge|quilt|mod|api|library|lib|mc\d+\.\d+(\.\d+)?)\b/gi, ' ')
    .replace(/[^a-z0-9]/g, '');
}

function inspectInstalledModJar(fullPath) {
  const res = { modIds: [], displayName: '', detectedLoaders: [] };
  try {
    const zip = new AdmZip(fullPath);
    const fabricEntry = zip.getEntry('fabric.mod.json');
    const quiltEntry = zip.getEntry('quilt.mod.json');
    const neoEntry = zip.getEntry('META-INF/neoforge.mods.toml');
    const forgeEntry = zip.getEntry('META-INF/mods.toml');

    if (fabricEntry) {
      res.detectedLoaders.push('fabric');
      try {
        const fj = JSON.parse(zip.readAsText(fabricEntry));
        if (fj && fj.id) res.modIds.push(String(fj.id).toLowerCase());
        if (fj && fj.name && !res.displayName) res.displayName = String(fj.name);
      } catch {}
    }
    if (quiltEntry) {
      if (!res.detectedLoaders.includes('quilt')) res.detectedLoaders.push('quilt');
      try {
        const qj = JSON.parse(zip.readAsText(quiltEntry));
        const ql = qj && qj.quilt_loader;
        if (ql && ql.id && !res.modIds.includes(String(ql.id).toLowerCase())) {
          res.modIds.push(String(ql.id).toLowerCase());
        }
        if (ql && ql.metadata && ql.metadata.name && !res.displayName) {
          res.displayName = String(ql.metadata.name);
        }
      } catch {}
    }
    if (neoEntry) {
      res.detectedLoaders.push('neoforge');
      try {
        const parsed = parseForgeToml(zip.readAsText(neoEntry));
        for (const id of parsed.modIds || []) {
          if (!res.modIds.includes(id)) res.modIds.push(id);
        }
        if (parsed.displayName && !res.displayName) res.displayName = parsed.displayName;
      } catch {}
    }
    if (forgeEntry) {
      const txt = zip.readAsText(forgeEntry);
      if (/neoforge/i.test(txt) && !neoEntry) {
        res.detectedLoaders.push('neoforge');
      } else {
        res.detectedLoaders.push('forge');
      }
      try {
        const parsed = parseForgeToml(txt);
        for (const id of parsed.modIds || []) {
          if (!res.modIds.includes(id)) res.modIds.push(id);
        }
        if (parsed.displayName && !res.displayName) res.displayName = parsed.displayName;
      } catch {}
    }
  } catch {}
  return res;
}

async function enrichMetaWithCrossSourceIds(instDir, fileName, destPath, metaEntry) {
  try {
    if (!fs.existsSync(destPath) || !metaEntry) return metaEntry;
    if (/\.jar$/i.test(destPath)) {
      const inspected = inspectInstalledModJar(destPath);
      if (inspected.modIds.length) metaEntry.modIds = inspected.modIds;
      if (inspected.detectedLoaders.length) metaEntry.detectedLoaders = inspected.detectedLoaders;
    }

    if (metaEntry.source === 'curseforge' && !metaEntry.modrinthProjectId && /\.(jar|zip)$/i.test(destPath)) {
      try {
        const sha1 = sha1File(destPath);
        const r = await fetch(`${MODRINTH_API}/version_files`, {
          method: 'POST',
          headers: { 'User-Agent': USER_AGENT, 'Content-Type': 'application/json' },
          body: JSON.stringify({ hashes: [sha1], algorithm: 'sha1' }),
          signal: AbortSignal.timeout(4500)
        });
        if (r.ok) {
          const map = await r.json();
          const hit = map && map[sha1];
          if (hit && hit.project_id) {
            metaEntry.modrinthProjectId = hit.project_id;
          }
        }
      } catch {}
    }
    const meta = loadModMetaFile(instDir);
    meta[fileName] = metaEntry;
    saveModMetaFile(instDir, meta);
  } catch {}
  return metaEntry;
}

function buildInstalledModIndex(instDir, instanceLoader = '') {
  const modsDir = path.join(instDir, 'mods');
  const meta = loadModMetaFile(instDir);
  const projectIds = new Set();
  const normalizedKeys = new Set();
  const duplicates = [];
  const wrongLoader = [];

  const registerPackMetaAndKeys = (baseName, info) => {
    if (info.projectId) projectIds.add(String(info.projectId));
    if (info.modrinthProjectId) projectIds.add(String(info.modrinthProjectId));
    if (info.cfProjectId) projectIds.add(String(info.cfProjectId));

    const cleanFile = String(baseName || '')
      .replace(/\.(zip|jar)$/i, '')
      .replace(/[-_+ ]?r?\d[\d.a-zA-Z_-]*$/, '')
      .replace(/[-_+ ]?v\d[\d.a-zA-Z_-]*$/i, '');
    for (const c of [info.title, info.slug, cleanFile]) {
      const k = normalizeModKey(c);
      if (k && k.length >= 3) normalizedKeys.add(k);
    }
  };

  // 1) shaderpacks/ ve resourcepacks/ klasörlerini tara (dosya + klasör paketler)
  for (const sub of ['shaderpacks', 'resourcepacks']) {
    const packDir = path.join(instDir, sub);
    if (!fs.existsSync(packDir)) continue;
    let packEntries = [];
    try {
      packEntries = fs.readdirSync(packDir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of packEntries) {
      if (!e.isFile() && !e.isDirectory()) continue;
      const enabled = !e.name.endsWith('.disabled');
      const baseName = enabled ? e.name : e.name.slice(0, -'.disabled'.length);
      if (sub === 'resourcepacks' && baseName === LUMORA_MENU_PACK_FILE) continue;
      if (e.isFile() && !/\.(zip|jar)$/i.test(baseName)) continue;
      const info = meta[baseName] || {};
      registerPackMetaAndKeys(baseName, info);
    }
  }

  // 2) mods/ klasörünü tara (çift mod + uyumsuz loader denetimi sadece mods/ üzerinde)
  if (fs.existsSync(modsDir)) {
    const entries = fs.readdirSync(modsDir, { withFileTypes: true }).filter((e) => e.isFile());
    const byModId = new Map();
    const byProjectId = new Map();
    const jarRecords = [];

    for (const e of entries) {
      const enabled = !e.name.endsWith('.disabled');
      const baseName = enabled ? e.name : e.name.slice(0, -'.disabled'.length);
      if (!/\.(jar|zip)$/i.test(baseName)) continue;

      const fullPath = path.join(modsDir, e.name);
      const stat = fs.statSync(fullPath);
      const info = meta[baseName] || {};

      if (info.projectId) projectIds.add(String(info.projectId));
      if (info.modrinthProjectId) projectIds.add(String(info.modrinthProjectId));
      if (info.cfProjectId) projectIds.add(String(info.cfProjectId));

      const inspected = /\.jar$/i.test(baseName)
        ? inspectInstalledModJar(fullPath)
        : { modIds: info.modIds || [], displayName: info.title || '', detectedLoaders: info.detectedLoaders || [] };

      const candidates = [
        info.title,
        info.slug,
        inspected.displayName,
        ...(inspected.modIds || []),
        baseName.replace(/\.jar$/i, '').replace(/[-_+]\d.*$/, '')
      ];
      for (const c of candidates) {
        const k = normalizeModKey(c);
        if (k && k.length >= 3) normalizedKeys.add(k);
      }

      if (enabled && /\.jar$/i.test(baseName)) {
        jarRecords.push({
          fileName: e.name,
          mtimeMs: stat.mtimeMs,
          title: info.title || inspected.displayName || baseName,
          projectId: info.projectId ? String(info.projectId) : '',
          modIds: inspected.modIds || [],
          detectedLoaders: inspected.detectedLoaders || []
        });
      }
    }

    const hasConnector = jarRecords.some((r) =>
      r.modIds.some((id) => id === 'connector' || id === 'sinytra_connector')
    );

    for (const r of jarRecords) {
      const primaryModId = r.modIds.find((id) => id && id !== 'examplemod' && id.length >= 2) || '';
      if (primaryModId) {
        if (!byModId.has(primaryModId)) byModId.set(primaryModId, []);
        byModId.get(primaryModId).push(r);
      } else if (r.projectId) {
        if (!byProjectId.has(r.projectId)) byProjectId.set(r.projectId, []);
        byProjectId.get(r.projectId).push(r);
      }

      if (
        r.detectedLoaders.length > 0 &&
        instanceLoader &&
        ['fabric', 'quilt', 'forge', 'neoforge'].includes(instanceLoader)
      ) {
        const okLoader =
          r.detectedLoaders.includes(instanceLoader) ||
          (instanceLoader === 'quilt' && r.detectedLoaders.includes('fabric')) ||
          (hasConnector && (instanceLoader === 'forge' || instanceLoader === 'neoforge') && r.detectedLoaders.includes('fabric'));
        if (!okLoader) {
          wrongLoader.push({
            fileName: r.fileName,
            title: r.title,
            detectedLoaders: r.detectedLoaders,
            expectedLoader: instanceLoader
          });
        }
      }
    }

    for (const groupMap of [byModId, byProjectId]) {
      for (const [key, list] of groupMap.entries()) {
        if (list.length < 2) continue;
        const sorted = [...list].sort((a, b) => b.mtimeMs - a.mtimeMs);
        const keep = sorted[0];
        for (let i = 1; i < sorted.length; i++) {
          duplicates.push({
            fileName: sorted[i].fileName,
            keepFileName: keep.fileName,
            title: sorted[i].title,
            key
          });
        }
      }
    }
  }

  return {
    projectIds: Array.from(projectIds),
    normalizedKeys: Array.from(normalizedKeys),
    duplicates,
    wrongLoader
  };
}

ipcMain.handle('instance:healthScan', (_e, { instanceId }) => {
  const inst = loadInstances().find((x) => x.id === instanceId);
  if (!inst) return { ok: false, projectIds: [], normalizedKeys: [], duplicates: [], wrongLoader: [] };
  const instDir = getInstanceDir(inst.id);
  const res = buildInstalledModIndex(instDir, inst.loader);
  return { ok: true, ...res };
});

ipcMain.handle('instance:content:list', (_e, { instanceId, type }) => {
  const instDir = getInstanceDir(instanceId);
  const sub = folderForType(type);
  const targetDir = path.join(instDir, sub);
  fs.mkdirSync(targetDir, { recursive: true });

  const meta = loadModMetaFile(instDir);
  const entries = fs.readdirSync(targetDir, { withFileTypes: true });
  const items = [];

  const allowFolderPack = type === 'shader' || type === 'resourcepack';
  for (const e of entries) {
    if (!e.isFile() && !(allowFolderPack && e.isDirectory())) continue;
    const enabled = !e.name.endsWith('.disabled');
    const baseName = enabled ? e.name : e.name.slice(0, -'.disabled'.length);
    if (type === 'resourcepack' && baseName === LUMORA_MENU_PACK_FILE) continue;
    if (e.isFile() && !/\.(jar|zip)$/i.test(baseName)) continue;

    const fullPath = path.join(targetDir, e.name);
    const stat = fs.statSync(fullPath);
    const info = meta[baseName] || {};

    items.push({
      fileName: e.name,
      baseName,
      enabled,
      size: stat.size,
      title: info.title || baseName.replace(/\.(jar|zip)$/i, ''),
      versionNumber: info.versionNumber || '',
      projectId: info.projectId || null,
      modrinthProjectId: info.modrinthProjectId || null,
      source: info.source || '',
      versionId: info.versionId || null,
      iconUrl: info.iconUrl || null,
      author: info.author || '',
      modIds: info.modIds || [],
      detectedLoaders: info.detectedLoaders || []
    });
  }
  items.sort((a, b) => a.title.localeCompare(b.title));
  return items;
});

ipcMain.handle('instance:content:toggle', (_e, { instanceId, type, fileName }) => {
  const instDir = getInstanceDir(instanceId);
  const targetDir = path.join(instDir, folderForType(type));
  const oldPath = path.join(targetDir, fileName);
  if (!fs.existsSync(oldPath)) return { ok: false, error: 'Dosya bulunamadı' };

  const newName = fileName.endsWith('.disabled')
    ? fileName.slice(0, -'.disabled'.length)
    : `${fileName}.disabled`;
  const newPath = path.join(targetDir, newName);
  fs.renameSync(oldPath, newPath);
  return { ok: true, fileName: newName };
});

ipcMain.handle('instance:content:delete', (_e, { instanceId, type, fileName }) => {
  const instDir = getInstanceDir(instanceId);
  const targetDir = path.join(instDir, folderForType(type));
  const fullPath = path.join(targetDir, fileName);
  if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);

  const baseName = fileName.replace(/\.disabled$/i, '');
  const meta = loadModMetaFile(instDir);
  delete meta[baseName];
  saveModMetaFile(instDir, meta);
  return { ok: true };
});

// ---------------- Modrinth API Entegrasyonu (Akıllı Arama & Eksiksiz API/Bağımlılık Çözücü) ----------------
const KNOWN_API_MODRINTH_SLUGS = {
  'fabric': 'fabric-api',
  'fabric-api': 'fabric-api',
  'fabric-language-kotlin': 'fabric-language-kotlin',
  'kotlinforforge': 'kotlin-for-forge',
  'cloth-config': 'cloth-config',
  'cloth-config2': 'cloth-config',
  'architectury': 'architectury-api',
  'yet_another_config_lib_v3': 'yacl',
  'yet-another-config-lib': 'yacl',
  'yacl': 'yacl',
  'geckolib': 'geckolib',
  'geckolib3': 'geckolib',
  'owo': 'owo-lib',
  'owo-lib': 'owo-lib',
  'curios': 'curios',
  'trinkets': 'trinkets',
  'puzzleslib': 'puzzles-lib',
  'collective': 'collective',
  'balm': 'balm',
  'fzzy_config': 'fzzy-config',
  'resourcefullib': 'resourceful-lib',
  'moonlight': 'moonlight',
  'forgeconfigapiport': 'forge-config-api-port',
  'iceberg': 'iceberg',
  'prism': 'prism-lib',
  'bookshelf': 'bookshelf-lib',
  'placebo': 'placebo',
  'patchouli': 'patchouli',
  'modmenu': 'modmenu',
  'placeholder-api': 'placeholder-api',
  'midnightlib': 'midnightlib',
  'terrablender': 'terrablender',
  'azurelib': 'azurelib',
  'citadel': 'citadel',
  'framework': 'framework',
  'cupboard': 'cupboard',
  'coroutil': 'coroutil',
  'creativecore': 'creativecore',
  'playeranimator': 'playeranimator',
  'caelus': 'caelus'
};

function getMinorVersionFamily(mcVersion) {
  const m = String(mcVersion || '').match(/^(1\.\d+)(?:\.(\d+))?/);
  if (!m) return mcVersion ? [mcVersion] : [];
  const base = m[1];
  const patch = m[2] ? parseInt(m[2], 10) : 0;
  const list = [mcVersion];
  for (let p = patch; p >= 0; p--) {
    const v = p === 0 ? base : `${base}.${p}`;
    if (!list.includes(v)) list.push(v);
  }
  return list;
}

function getLoaderFacetList(loader) {
  if (!loader || loader === 'all' || loader === 'vanilla' || loader === 'optifine') return null;
  if (loader === 'quilt') return ['categories:quilt', 'categories:fabric'];
  return [`categories:${loader}`];
}

const KNOWN_MOD_LOADERS = ['fabric', 'forge', 'neoforge', 'quilt'];
function extractModrinthLoaders(hit) {
  const src = [
    ...(Array.isArray(hit && hit.loaders) ? hit.loaders : []),
    ...(Array.isArray(hit && hit.categories) ? hit.categories : [])
  ];
  const out = [];
  for (const item of src) {
    const l = String(item || '').toLowerCase();
    if (KNOWN_MOD_LOADERS.includes(l) && !out.includes(l)) out.push(l);
  }
  return out;
}

async function fetchModrinthSearchRaw({ query, facets, offset, limit, sort }) {
  const params = new URLSearchParams({
    query: query || '',
    limit: String(Math.min(100, Number(limit) || 48)),
    offset: String(offset || 0),
    index: sort || 'downloads',
    facets: JSON.stringify(facets)
  });
  const res = await fetch(`${MODRINTH_API}/search?${params.toString()}`, {
    headers: { 'User-Agent': USER_AGENT }
  });
  if (!res.ok) throw new Error(`Modrinth hatası (HTTP ${res.status})`);
  return res.json();
}

function normalizeSearchQuery(str) {
  return String(str || '')
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .replace(/ı/g, 'i')
    .replace(/Ş/g, 's')
    .replace(/ş/g, 's')
    .replace(/Ğ/g, 'g')
    .replace(/ğ/g, 'g')
    .replace(/Ü/g, 'u')
    .replace(/ü/g, 'u')
    .replace(/Ö/g, 'o')
    .replace(/ö/g, 'o')
    .replace(/Ç/g, 'c')
    .replace(/ç/g, 'c')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreModrinthHit(hit, queryRaw) {
  const q = normalizeSearchQuery(queryRaw);
  if (!q) return hit.compat === 'exact' ? 100 : 0;
  const qSlug = q.replace(/\s+/g, '-');
  const qWords = q.split(/\s+/).filter((w) => w.length >= 2);
  const title = normalizeSearchQuery(hit.title || '');
  const slug = normalizeSearchQuery(hit.slug || '');

  let score = 0;
  if (title === q || slug === q || slug === qSlug) {
    score += 1200;
  } else if (title.startsWith(q) || slug.startsWith(qSlug)) {
    score += 800;
  } else {
    const wordSafe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`(^|[^a-z0-9])${wordSafe}([^a-z0-9]|$)`).test(title)) {
      score += 520;
    } else if (title.includes(q) || slug.includes(qSlug)) {
      score += 340;
    } else if (qWords.length > 0 && qWords.every((w) => title.includes(w) || slug.includes(w))) {
      score += 220;
    }
  }

  if (hit.compat === 'exact') score += 180;
  score += Math.min(150, Math.log10(Math.max(1, Number(hit.downloads) || 1) + 1) * 19);
  return score;
}

ipcMain.handle('modrinth:search', async (_e, { query, projectType, mcVersion, loader, category = '', offset = 0, limit = 48, sort = 'downloads', strictOnly = false }) => {
  const pType = projectType || 'mod';
  const effMcVer = mcVersion && mcVersion !== 'all' ? mcVersion : '';
  const effLoader = loader && loader !== 'all' ? loader : '';
  let rawQuery = String(query || '').trim();
  let directHit = null;

  // Modrinth URL veya doğrudan slug yapıştırıldıysa direkt projeyi getir
  const urlMatch = rawQuery.match(/modrinth\.com\/(?:mod|modpack|shader|resourcepack|plugin|datapack)\/([a-zA-Z0-9_-]+)/i);
  if (urlMatch) {
    rawQuery = urlMatch[1];
  }
  const cleanQuery = normalizeSearchQuery(rawQuery);
  const slugCandidate = cleanQuery.replace(/\s+/g, '-');
  if (cleanQuery && !offset && /^[a-z0-9][a-z0-9_-]{1,64}$/.test(slugCandidate)) {
    try {
      const pRes = await fetch(`${MODRINTH_API}/project/${encodeURIComponent(slugCandidate)}`, {
        headers: { 'User-Agent': USER_AGENT }
      });
      if (pRes.ok) {
        const p = await pRes.json();
        if (p && p.id && (!pType || p.project_type === pType)) {
          const exactVer = !effMcVer || (Array.isArray(p.game_versions) && p.game_versions.includes(effMcVer));
          const exactLoader =
            pType !== 'mod' ||
            !effLoader ||
            effLoader === 'vanilla' ||
            effLoader === 'optifine' ||
            (Array.isArray(p.loaders) && (effLoader === 'quilt' ? p.loaders.includes('quilt') || p.loaders.includes('fabric') : p.loaders.includes(effLoader)));
          directHit = {
            source: 'modrinth',
            project_id: p.id,
            slug: p.slug,
            title: p.title,
            description: p.description || '',
            categories: p.categories || [],
            loaders: extractModrinthLoaders(p),
            downloads: p.downloads || 0,
            icon_url: p.icon_url || '',
            author: p.slug || 'Modrinth',
            compat: exactVer && exactLoader ? 'exact' : 'other'
          };
        }
      }
    } catch {}
  }

  const effectiveSort = cleanQuery && sort === 'downloads' ? 'relevance' : (sort || 'downloads');
  const loaderFacet = pType === 'mod' ? getLoaderFacetList(effLoader) : null;
  const loaderSlugs = loaderFacet ? loaderFacet.map((f) => f.replace('categories:', '')) : null;
  const shouldScoreRank = Boolean(cleanQuery) && sort !== 'newest' && sort !== 'updated';

  // Modpack kendi izole sürümüyle yeni profil kurar; "Yalnızca Tam Uyumlular" açık değilse aktif profil sürümüyle kısıtlama
  const applyStrictVerFilter = pType !== 'modpack' || strictOnly;
  const strictFacets = [[`project_type:${pType}`]];
  if (effMcVer && applyStrictVerFilter) strictFacets.push([`versions:${effMcVer}`]);
  if (loaderFacet) strictFacets.push(loaderFacet);
  if (category) strictFacets.push([`categories:${category}`]);

  // Kullanıcı arama metni yazdıysa: uyumlu sonuçlar + geniş relevance sonuçlarını paralel getir ve başlık/uyumluluğa göre sırala
  if (cleanQuery && !strictOnly && offset === 0) {
    const broadFacets = [[`project_type:${pType}`]];
    if (category) broadFacets.push([`categories:${category}`]);
    const [strictRes, broadRes] = await Promise.all([
      fetchModrinthSearchRaw({
        query: cleanQuery,
        facets: strictFacets,
        offset: 0,
        limit,
        sort: effectiveSort
      }),
      fetchModrinthSearchRaw({
        query: cleanQuery,
        facets: broadFacets,
        offset: 0,
        limit,
        sort: 'relevance'
      })
    ]);

    const strictHits = Array.isArray(strictRes.hits) ? strictRes.hits : [];
    const broadHits = Array.isArray(broadRes.hits) ? broadRes.hits : [];
    const exactIds = new Set(strictHits.map((h) => h.project_id));
    const seen = new Set();
    const merged = [];

    if (directHit) {
      seen.add(directHit.project_id);
      merged.push(directHit);
    }

    for (const h of strictHits) {
      if (seen.has(h.project_id)) continue;
      seen.add(h.project_id);
      merged.push({ ...h, source: 'modrinth', loaders: extractModrinthLoaders(h), compat: 'exact' });
    }

    let appendedOther = false;
    for (const h of broadHits) {
      if (seen.has(h.project_id)) continue;
      seen.add(h.project_id);
      const hasVer = pType === 'modpack' || !effMcVer || (Array.isArray(h.versions) && h.versions.includes(effMcVer));
      const hasLoader = !loaderSlugs || (Array.isArray(h.categories) && loaderSlugs.some((ls) => h.categories.includes(ls)));
      const compat = exactIds.has(h.project_id) || (hasVer && hasLoader) ? 'exact' : 'other';
      if (compat === 'other') appendedOther = true;
      merged.push({ ...h, source: 'modrinth', loaders: extractModrinthLoaders(h), compat });
    }

    if (shouldScoreRank) {
      merged.sort((a, b) => scoreModrinthHit(b, cleanQuery) - scoreModrinthHit(a, cleanQuery));
    }

    return {
      hits: merged.slice(0, limit),
      total_hits: Math.max(strictRes.total_hits || 0, broadRes.total_hits || 0, merged.length),
      relaxed: appendedOther
    };
  }

  let result = await fetchModrinthSearchRaw({
    query: cleanQuery,
    facets: strictFacets,
    offset,
    limit,
    sort: effectiveSort
  });
  if (Array.isArray(result.hits)) {
    result = { ...result, hits: result.hits.map((h) => ({ ...h, source: 'modrinth', loaders: extractModrinthLoaders(h), compat: 'exact' })) };
  }

  // 0 sonuçsa: aynı ana sürüm ailesi (1.21.4 -> 1.21.x) ile esnet
  if ((!result.hits || result.hits.length === 0) && !offset && effMcVer && !strictOnly) {
    const family = getMinorVersionFamily(effMcVer);
    const familyFacets = [[`project_type:${pType}`], family.map((v) => `versions:${v}`)];
    if (loaderFacet) familyFacets.push(loaderFacet);
    if (category) familyFacets.push([`categories:${category}`]);
    const r2 = await fetchModrinthSearchRaw({
      query: cleanQuery,
      facets: familyFacets,
      offset: 0,
      limit,
      sort: effectiveSort
    });
    if (r2.hits && r2.hits.length > 0) {
      result = {
        ...r2,
        hits: r2.hits.map((h) => ({ ...h, source: 'modrinth', loaders: extractModrinthLoaders(h), compat: 'other' })),
        relaxed: true
      };
    }
  }

  if (directHit) {
    const hits = Array.isArray(result.hits) ? result.hits : [];
    if (!hits.some((h) => h.project_id === directHit.project_id)) {
      result = {
        ...result,
        hits: [directHit, ...hits],
        total_hits: Math.max((result.total_hits || 0) + 1, hits.length + 1)
      };
    }
  }

  if (shouldScoreRank && !offset && Array.isArray(result.hits)) {
    result.hits.sort((a, b) => scoreModrinthHit(b, cleanQuery) - scoreModrinthHit(a, cleanQuery));
  }

  return result;
});

ipcMain.handle('modrinth:projectDetails', async (_e, { projectId, instanceId }) => {
  try {
    if (!projectId) return { ok: false, error: 'Geçersiz proje kimliği.' };
    const inst = loadInstances().find((x) => x.id === instanceId) || null;
    const mcVersion = inst ? inst.mcVersion : '';
    const loader = inst ? inst.loader : '';
    const instDir = inst ? getInstanceDir(inst.id) : null;

    const [pRes, vRes] = await Promise.all([
      fetch(`${MODRINTH_API}/project/${encodeURIComponent(projectId)}`, { headers: { 'User-Agent': USER_AGENT } }),
      fetch(`${MODRINTH_API}/project/${encodeURIComponent(projectId)}/version`, { headers: { 'User-Agent': USER_AGENT } })
    ]);
    if (!pRes.ok) throw new Error(`Modrinth proje bilgisi alınamadı (${pRes.status})`);
    const project = await pRes.json();
    const allVersions = vRes.ok ? await vRes.json() : [];

    // Kurulu proje ID ve dosya adlarını topla
    const installedIds = new Set();
    const installedSlugs = new Set();
    if (instDir) {
      const meta = loadModMetaFile(instDir);
      for (const [fileName, info] of Object.entries(meta)) {
        if (info && info.projectId) installedIds.add(info.projectId);
        installedSlugs.add(fileName.toLowerCase());
      }
      const modsPath = path.join(instDir, folderForType(project.project_type));
      if (fs.existsSync(modsPath)) {
        for (const f of fs.readdirSync(modsPath)) installedSlugs.add(f.toLowerCase());
      }
    }

    const loaderList =
      project.project_type === 'mod' && loader && loader !== 'vanilla' && loader !== 'optifine'
        ? loader === 'quilt'
          ? ['quilt', 'fabric']
          : [loader]
        : null;

    const versionsArr = Array.isArray(allVersions) ? allVersions : [];
    const family = mcVersion ? getMinorVersionFamily(mcVersion) : [];

    const matchLoader = (v) =>
      !loaderList || (Array.isArray(v.loaders) && loaderList.some((l) => v.loaders.includes(l)));
    const matchExactVer = (v) =>
      !mcVersion || (Array.isArray(v.game_versions) && v.game_versions.includes(mcVersion));
    const matchFamilyVer = (v) =>
      !family.length || (Array.isArray(v.game_versions) && family.some((fv) => v.game_versions.includes(fv)));

    let matchedVersion = versionsArr.find((v) => matchExactVer(v) && matchLoader(v)) || null;
    let compatType = matchedVersion ? 'exact' : 'other';
    if (!matchedVersion) {
      matchedVersion = versionsArr.find((v) => matchFamilyVer(v) && matchLoader(v)) || null;
      if (matchedVersion) compatType = 'family';
    }
    if (!matchedVersion && loaderList) {
      matchedVersion = versionsArr.find((v) => matchLoader(v)) || null;
    }
    if (!matchedVersion) {
      matchedVersion = versionsArr[0] || null;
    }

    // Gerekli ve isteğe bağlı API / bağımlılık modlarını çözümle
    const depMap = new Map();
    if (matchedVersion && Array.isArray(matchedVersion.dependencies)) {
      for (const dep of matchedVersion.dependencies) {
        const depType = dep.dependency_type === 'required' ? 'required' : dep.dependency_type === 'optional' ? 'optional' : null;
        if (!depType) continue;
        let depProjId = dep.project_id;
        if (!depProjId && dep.version_id) {
          try {
            const vr = await fetch(`${MODRINTH_API}/version/${encodeURIComponent(dep.version_id)}`, {
              headers: { 'User-Agent': USER_AGENT }
            });
            if (vr.ok) {
              const vd = await vr.json();
              if (vd && vd.project_id) depProjId = vd.project_id;
            }
          } catch {}
        }
        if (!depProjId) continue;
        const prev = depMap.get(depProjId);
        if (!prev || depType === 'required') {
          depMap.set(depProjId, depType);
        }
      }
    }

    let dependencies = [];
    const depIds = Array.from(depMap.keys());
    if (depIds.length > 0) {
      try {
        const pr = await fetch(`${MODRINTH_API}/projects?ids=${encodeURIComponent(JSON.stringify(depIds))}`, {
          headers: { 'User-Agent': USER_AGENT }
        });
        if (pr.ok) {
          const depProjects = await pr.json();
          if (Array.isArray(depProjects)) {
            dependencies = depProjects.map((dp) => {
              const slugLower = String(dp.slug || '').toLowerCase();
              const isInst =
                installedIds.has(dp.id) ||
                Array.from(installedSlugs).some((fn) => slugLower && fn.includes(slugLower));
              return {
                projectId: dp.id,
                slug: dp.slug,
                title: dp.title,
                iconUrl: dp.icon_url || '',
                description: dp.description || '',
                projectType: dp.project_type || 'mod',
                dependencyType: depMap.get(dp.id) || 'required',
                installed: isInst
              };
            });
            dependencies.sort((a, b) => (a.dependencyType === b.dependencyType ? 0 : a.dependencyType === 'required' ? -1 : 1));
          }
        }
      } catch {}
    }

    return {
      ok: true,
      project: {
        id: project.id,
        slug: project.slug,
        title: project.title,
        description: project.description || '',
        body: project.body || '',
        iconUrl: project.icon_url || '',
        downloads: project.downloads || 0,
        followers: project.followers || 0,
        categories: project.categories || [],
        loaders: project.loaders || [],
        gameVersions: project.game_versions || [],
        projectType: project.project_type || 'mod',
        license: (project.license && (project.license.name || project.license.id)) || '',
        sourceUrl: project.source_url || '',
        wikiUrl: project.wiki_url || '',
        url: `https://modrinth.com/${project.project_type || 'mod'}/${project.slug || project.id}`
      },
      matchedVersion: matchedVersion
        ? {
            id: matchedVersion.id,
            name: matchedVersion.name || matchedVersion.version_number,
            versionNumber: matchedVersion.version_number,
            gameVersions: matchedVersion.game_versions || [],
            loaders: matchedVersion.loaders || []
          }
        : null,
      compatType,
      isExactCompat: compatType === 'exact',
      installed: installedIds.has(project.id),
      dependencies
    };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

async function resolveModrinthVersion(projectIdOrSlug, mcVersion, loader, projectType) {
  const loaderList =
    projectType === 'mod' && loader && loader !== 'vanilla' && loader !== 'optifine'
      ? loader === 'quilt'
        ? ['quilt', 'fabric']
        : [loader]
      : null;

  // 1) Tam sürüm + yükleyici eşleşmesi
  const params = new URLSearchParams();
  if (mcVersion) params.set('game_versions', JSON.stringify([mcVersion]));
  if (loaderList) params.set('loaders', JSON.stringify(loaderList));

  const url = `${MODRINTH_API}/project/${encodeURIComponent(projectIdOrSlug)}/version?${params.toString()}`;
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) throw new Error(`Sürüm bilgisi alınamadı (${projectIdOrSlug})`);
  const versions = await res.json();
  if (Array.isArray(versions) && versions.length > 0) {
    return versions[0];
  }

  // 2) Esnek sürüm eşleşmesi: aynı 1.X minor serisindeki en yakın sürümü dene
  const allParams = new URLSearchParams();
  if (loaderList) allParams.set('loaders', JSON.stringify(loaderList));
  const resAll = await fetch(
    `${MODRINTH_API}/project/${encodeURIComponent(projectIdOrSlug)}/version?${allParams.toString()}`,
    { headers: { 'User-Agent': USER_AGENT } }
  );
  if (resAll.ok) {
    const allVers = await resAll.json();
    if (Array.isArray(allVers) && allVers.length > 0) {
      if (projectType !== 'mod') return allVers[0];
      const family = getMinorVersionFamily(mcVersion);
      for (const famVer of family) {
        const match = allVers.find((v) => Array.isArray(v.game_versions) && v.game_versions.includes(famVer));
        if (match) return match;
      }
    }
  }
  return null;
}

function extractRequiredApiSlugsFromJar(jarPath) {
  const slugs = new Set();
  try {
    const zip = new AdmZip(jarPath);
    const fabEntry = zip.getEntry('fabric.mod.json') || zip.getEntry('quilt.mod.json');
    if (fabEntry) {
      const json = JSON.parse(zip.readAsText(fabEntry).replace(/^\uFEFF/, ''));
      const root = json.quilt_loader || json;
      const deps = root.depends || json.depends || {};
      const keys = Array.isArray(deps)
        ? deps.map((d) => (typeof d === 'string' ? d : d && d.id)).filter(Boolean)
        : Object.keys(deps);
      for (const rawKey of keys) {
        const k = String(rawKey).toLowerCase().trim();
        if (k === 'fabric' || k.startsWith('fabric-')) {
          if (k === 'fabric-language-kotlin') slugs.add('fabric-language-kotlin');
          else if (k !== 'fabricloader') slugs.add('fabric-api');
        } else if (KNOWN_API_MODRINTH_SLUGS[k]) {
          slugs.add(KNOWN_API_MODRINTH_SLUGS[k]);
        }
      }
      return [...slugs];
    }

    const tomlEntry = zip.getEntry('META-INF/neoforge.mods.toml') || zip.getEntry('META-INF/mods.toml');
    if (tomlEntry) {
      const toml = zip.readAsText(tomlEntry);
      const depBlocks = toml.split(/\[\[dependencies\.[^\]]+\]\]/i).slice(1);
      for (const blk of depBlocks) {
        const depIdMatch = blk.match(/^\s*modId\s*=\s*"([^"]+)"/m);
        const mandatoryMatch = blk.match(/^\s*mandatory\s*=\s*(true|false)/m);
        const typeMatch = blk.match(/^\s*type\s*=\s*"([^"]+)"/m);
        const isRequired = typeMatch
          ? typeMatch[1].toLowerCase() === 'required'
          : mandatoryMatch
          ? mandatoryMatch[1] === 'true'
          : true;
        if (depIdMatch && isRequired) {
          const k = depIdMatch[1].toLowerCase().trim();
          if (KNOWN_API_MODRINTH_SLUGS[k]) slugs.add(KNOWN_API_MODRINTH_SLUGS[k]);
        }
      }
    }
  } catch {}
  return [...slugs];
}

async function downloadFileTo(url, destPath) {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`İndirme hatası (HTTP ${res.status})`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
}

async function downloadFileResilient(urls, destPath, { expectedSha1 = '', timeoutMs = 25000, retries = 3 } = {}) {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  const cacheDir = path.join(loadSettings().gameDir, 'mod-cache');
  const cleanSha1 = String(expectedSha1 || '').toLowerCase().trim();
  const cacheFile = cleanSha1 ? path.join(cacheDir, cleanSha1) : '';

  if (cacheFile && fs.existsSync(cacheFile)) {
    try {
      const st = fs.statSync(cacheFile);
      if (st.size > 0) {
        fs.copyFileSync(cacheFile, destPath);
        return { fromCache: true };
      }
    } catch {}
  }

  const urlList = Array.isArray(urls) ? urls.filter(Boolean) : [urls].filter(Boolean);
  let lastErr = new Error('İndirme URL listesi boş');

  for (const url of urlList) {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        const res = await fetch(url, {
          headers: { 'User-Agent': USER_AGENT },
          signal: AbortSignal.timeout(timeoutMs)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = Buffer.from(await res.arrayBuffer());
        if (!buf.length) throw new Error('Boş dosya');
        const tmp = `${destPath}.tmp-${process.pid}-${Math.random().toString(36).slice(2, 6)}`;
        fs.writeFileSync(tmp, buf);
        fs.renameSync(tmp, destPath);

        if (cacheFile) {
          try {
            fs.mkdirSync(cacheDir, { recursive: true });
            fs.copyFileSync(destPath, cacheFile);
          } catch {}
        }
        return { fromCache: false };
      } catch (err) {
        lastErr = err;
        if (attempt < retries) {
          await new Promise((r) => setTimeout(r, 350 * attempt));
        }
      }
    }
  }
  throw lastErr;
}

async function installModrinthProject({
  instance,
  projectId,
  title,
  iconUrl,
  author,
  projectType,
  visited = new Set(),
  exactVersionObj = null
}) {
  const visitKey = String(projectId || (exactVersionObj && exactVersionObj.project_id) || '').toLowerCase();
  if (!visitKey || visited.has(visitKey)) return [];
  visited.add(visitKey);

  const ver =
    exactVersionObj || (await resolveModrinthVersion(projectId, instance.mcVersion, instance.loader, projectType));
  if (!ver) {
    throw new Error(`${title || projectId} için ${instance.mcVersion} (${instance.loader}) uyumlu sürüm bulunamadı.`);
  }
  if (ver.project_id) visited.add(String(ver.project_id).toLowerCase());

  const primaryFile = ver.files.find((f) => f.primary) || ver.files[0];
  if (!primaryFile) throw new Error('İndirilebilir dosya bulunamadı.');

  const instDir = getInstanceDir(instance.id);
  const subFolder = folderForType(projectType);
  const destPath = path.join(instDir, subFolder, primaryFile.filename);

  send('modrinth:status', {
    projectId: ver.project_id || projectId,
    state: 'downloading',
    message: `${title || primaryFile.filename} indiriliyor...`
  });

  await downloadFileTo(primaryFile.url, destPath);

  const meta = loadModMetaFile(instDir);
  meta[primaryFile.filename] = {
    projectId: ver.project_id,
    source: 'modrinth',
    versionId: ver.id,
    versionNumber: ver.version_number,
    title: title || primaryFile.filename.replace(/\.(jar|zip)$/i, ''),
    iconUrl: iconUrl || null,
    author: author || '',
    projectType: projectType || 'mod',
    installedAt: Date.now()
  };
  saveModMetaFile(instDir, meta);
  await enrichMetaWithCrossSourceIds(instDir, primaryFile.filename, destPath, meta[primaryFile.filename]);

  const installedList = [primaryFile.filename];

  // 1) Modrinth API'de tanımlı zorunlu bağımlılıklar (hem project_id hem version_id destekli!)
  if (projectType === 'mod' && Array.isArray(ver.dependencies)) {
    for (const dep of ver.dependencies) {
      if (dep.dependency_type !== 'required') continue;
      let depProjectId = dep.project_id || null;
      let depExactVer = null;

      if (!depProjectId && dep.version_id) {
        try {
          const vRes = await fetch(`${MODRINTH_API}/version/${encodeURIComponent(dep.version_id)}`, {
            headers: { 'User-Agent': USER_AGENT }
          });
          if (vRes.ok) {
            depExactVer = await vRes.json();
            depProjectId = depExactVer && depExactVer.project_id;
          }
        } catch {}
      }

      if (depProjectId && !visited.has(String(depProjectId).toLowerCase())) {
        try {
          const pRes = await fetch(`${MODRINTH_API}/project/${encodeURIComponent(depProjectId)}`, {
            headers: { 'User-Agent': USER_AGENT }
          });
          const pInfo = pRes.ok ? await pRes.json() : { id: depProjectId, title: 'Gerekli Kütüphane' };
          const subInstalled = await installModrinthProject({
            instance,
            projectId: depProjectId,
            title: pInfo.title || depProjectId,
            iconUrl: pInfo.icon_url || null,
            author: '',
            projectType: 'mod',
            visited,
            exactVersionObj: depExactVer
          });
          installedList.push(...subInstalled);
        } catch (e) {
          send('game:log', { level: 'debug', msg: `[Modrinth]: Bağımlılık kurulamadı (${depProjectId}): ${e.message}` });
        }
      }
    }
  }

  // 2) JAR içi fabric.mod.json / mods.toml taramasıyla Modrinth'te eksik girilmiş popüler API modlarını yakala
  if (projectType === 'mod' && /\.jar$/i.test(destPath)) {
    const existingMeta = loadModMetaFile(instDir);
    const existingProjectIds = new Set(
      Object.values(existingMeta)
        .map((m) => String((m && m.projectId) || '').toLowerCase())
        .filter(Boolean)
    );
    const extraApiSlugs = extractRequiredApiSlugsFromJar(destPath);
    for (const slug of extraApiSlugs) {
      if (visited.has(slug)) continue;
      try {
        const pRes = await fetch(`${MODRINTH_API}/project/${encodeURIComponent(slug)}`, {
          headers: { 'User-Agent': USER_AGENT }
        });
        if (!pRes.ok) continue;
        const pInfo = await pRes.json();
        if (!pInfo || !pInfo.id) continue;
        const pidLower = String(pInfo.id).toLowerCase();
        if (visited.has(pidLower) || existingProjectIds.has(pidLower)) continue;
        const subInstalled = await installModrinthProject({
          instance,
          projectId: pInfo.id,
          title: pInfo.title || slug,
          iconUrl: pInfo.icon_url || null,
          author: '',
          projectType: 'mod',
          visited
        });
        installedList.push(...subInstalled);
      } catch {}
    }
  }

  return installedList;
}

ipcMain.handle('modrinth:install', async (_e, { instanceId, projectId, title, iconUrl, author, projectType }) => {
  const list = loadInstances();
  const instance = list.find((x) => x.id === instanceId);
  if (!instance) return { ok: false, error: 'Profil bulunamadı.' };

  if ((projectType || 'mod') === 'mod' && (instance.loader === 'vanilla' || instance.loader === 'optifine')) {
    return {
      ok: false,
      error: `Seçili profil ${instance.loader === 'optifine' ? 'OptiFine (Bağımsız)' : 'Vanilla'}! Mod kurmak için Fabric, Quilt veya Forge profili seçin (OptiFine'da doğrudan Shader ve Kaynak Paketi kurabilirsiniz).`
    };
  }

  try {
    const files = await installModrinthProject({
      instance,
      projectId,
      title,
      iconUrl,
      author,
      projectType: projectType || 'mod'
    });
    send('modrinth:status', { projectId, state: 'installed', files });
    return { ok: true, files };
  } catch (err) {
    send('modrinth:status', { projectId, state: 'error', message: err.message });
    return { ok: false, error: err.message || String(err) };
  }
});

// Kurulu modlar için tek tıkla güncelleme kontrolü (Modrinth SHA-1 + CurseForge dosya denetimi)
ipcMain.handle('modrinth:checkUpdates', async (_e, { instanceId }) => {
  const list = loadInstances();
  const instance = list.find((x) => x.id === instanceId);
  if (!instance) return { ok: false, error: 'Profil bulunamadı.' };

  const instDir = getInstanceDir(instanceId);
  const modsDir = path.join(instDir, 'mods');
  if (!fs.existsSync(modsDir)) return { ok: true, updates: [] };

  const files = fs.readdirSync(modsDir).filter((f) => /\.jar$/i.test(f));
  if (files.length === 0) return { ok: true, updates: [] };

  const hashToFile = {};
  for (const f of files) {
    const h = sha1File(path.join(modsDir, f));
    hashToFile[h] = f;
  }

  const meta = loadModMetaFile(instDir);
  const updates = [];
  const checkedFiles = new Set();

  // 1) Modrinth hash güncelleme sorgusu
  try {
    const res = await fetch(`${MODRINTH_API}/version_files/update`, {
      method: 'POST',
      headers: {
        'User-Agent': USER_AGENT,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        hashes: Object.keys(hashToFile),
        algorithm: 'sha1',
        loaders: [instance.loader === 'vanilla' ? 'fabric' : instance.loader],
        game_versions: [instance.mcVersion]
      }),
      signal: AbortSignal.timeout(15000)
    });
    if (res.ok) {
      const data = await res.json();
      for (const [oldHash, newVer] of Object.entries(data)) {
        const oldFileName = hashToFile[oldHash];
        const primary = newVer.files.find((f) => f.primary) || newVer.files[0];
        if (oldFileName && primary && primary.hashes && primary.hashes.sha1 !== oldHash) {
          checkedFiles.add(oldFileName);
          updates.push({
            source: 'modrinth',
            oldFileName,
            title: (meta[oldFileName] && meta[oldFileName].title) || oldFileName,
            newVersionNumber: newVer.version_number,
            newFileName: primary.filename,
            downloadUrl: primary.url,
            projectId: newVer.project_id,
            versionId: newVer.id
          });
        }
      }
    }
  } catch {}

  // 2) CurseForge kaynaklı modları (6 eşzamanlı worker ile) denetle
  const cfQueue = [];
  for (const f of files) {
    if (checkedFiles.has(f)) continue;
    const info = meta[f] || {};
    const pid = String(info.projectId || '');
    if (info.source === 'curseforge' || pid.startsWith('cf:')) {
      const cfId = pid.replace(/^cf:/, '').trim();
      if (/^\d+$/.test(cfId)) cfQueue.push({ fileName: f, cfId, info });
    }
  }
  if (cfQueue.length > 0) {
    let cursor = 0;
    const workers = Array.from({ length: Math.min(6, cfQueue.length) }, async () => {
      while (cursor < cfQueue.length) {
        const entry = cfQueue[cursor++];
        try {
          const { matchedFile, loaderMismatch } = await pickCurseForgeFile(
            entry.cfId,
            instance.mcVersion,
            instance.loader,
            'mod'
          );
          if (
            matchedFile &&
            !loaderMismatch &&
            matchedFile.downloadUrl &&
            String(matchedFile.id) !== String(entry.info.versionId || '') &&
            path.basename(matchedFile.fileName) !== entry.fileName
          ) {
            updates.push({
              source: 'curseforge',
              oldFileName: entry.fileName,
              title: entry.info.title || entry.fileName,
              newVersionNumber: matchedFile.displayName || matchedFile.fileName,
              newFileName: path.basename(matchedFile.fileName),
              downloadUrl: matchedFile.downloadUrl,
              projectId: `cf:${entry.cfId}`,
              versionId: String(matchedFile.id)
            });
          }
        } catch {}
      }
    });
    await Promise.all(workers);
  }

  return { ok: true, updates };
});

ipcMain.handle('modrinth:applyUpdates', async (_e, { instanceId, updates }) => {
  const instDir = getInstanceDir(instanceId);
  const modsDir = path.join(instDir, 'mods');
  const meta = loadModMetaFile(instDir);
  let count = 0;

  for (const u of updates || []) {
    const oldPath = path.join(modsDir, u.oldFileName);
    const newPath = path.join(modsDir, u.newFileName);
    await downloadFileResilient([u.downloadUrl], newPath, { timeoutMs: 30000, retries: 3 });
    if (u.oldFileName !== u.newFileName && fs.existsSync(oldPath)) {
      fs.unlinkSync(oldPath);
    }
    const prev = meta[u.oldFileName] || {};
    delete meta[u.oldFileName];
    meta[u.newFileName] = {
      ...prev,
      source: u.source || prev.source || 'modrinth',
      projectId: u.projectId,
      versionId: u.versionId,
      versionNumber: u.newVersionNumber,
      title: u.title,
      installedAt: Date.now()
    };
    saveModMetaFile(instDir, meta);
    await enrichMetaWithCrossSourceIds(instDir, u.newFileName, newPath, meta[u.newFileName]);
    count++;
  }
  return { ok: true, count };
});

// Tek Tıkla FPS / Performans Paketi Kurucu (Fabric / Quilt)
ipcMain.handle('modrinth:installFpsPack', async (_e, { instanceId }) => {
  const list = loadInstances();
  const instance = list.find((x) => x.id === instanceId);
  if (!instance) return { ok: false, error: 'Profil bulunamadı.' };
  if (instance.loader !== 'fabric' && instance.loader !== 'quilt') {
    return { ok: false, error: 'FPS Paketi yalnızca Fabric veya Quilt profillerinde kurulabilir.' };
  }

  const slugs = [
    { slug: 'fabric-api', title: 'Fabric API' },
    { slug: 'sodium', title: 'Sodium (FPS Artırıcı)' },
    { slug: 'lithium', title: 'Lithium (Fizik & AI Optimizasyonu)' },
    { slug: 'ferrite-core', title: 'FerriteCore (RAM Tasarrufu)' },
    { slug: 'entityculling', title: 'EntityCulling (Görünmeyen Varlıkları Gizler)' },
    { slug: 'immediatelyfast', title: 'ImmediatelyFast (Arayüz & Render Hızı)' }
  ];

  const installed = [];
  const skipped = [];
  const visited = new Set();

  for (const item of slugs) {
    try {
      const files = await installModrinthProject({
        instance,
        projectId: item.slug,
        title: item.title,
        iconUrl: null,
        author: 'Modrinth',
        projectType: 'mod',
        visited
      });
      installed.push(...files);
    } catch {
      skipped.push(item.title);
    }
  }
  return { ok: true, installed, skipped };
});

// ---------------- Modpack (.mrpack) İçe ve Dışa Aktarma + Modrinth Modpack Kurulumu ----------------
async function installMrpackArchive(zipPathOrBuffer, customName) {
  const zip = new AdmZip(zipPathOrBuffer);
  const indexEntry = zip.getEntry('modrinth.index.json');
  if (!indexEntry) {
    throw new Error('Geçersiz .mrpack dosyası (modrinth.index.json bulunamadı).');
  }
  const index = JSON.parse(zip.readAsText(indexEntry));
  const deps = index.dependencies || {};
  const mcVersion = deps.minecraft || '1.21.4';

  let loader = 'vanilla';
  let loaderVersion = '';
  if (deps['fabric-loader']) {
    loader = 'fabric';
    loaderVersion = deps['fabric-loader'];
  } else if (deps['quilt-loader']) {
    loader = 'quilt';
    loaderVersion = deps['quilt-loader'];
  } else if (deps.neoforge) {
    loader = 'neoforge';
    loaderVersion = deps.neoforge;
  } else if (deps.forge) {
    loader = 'forge';
    loaderVersion = deps.forge;
  }

  const packName = String(customName || index.name || 'Modpack Profili').trim().slice(0, 40);
  const id = 'inst-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  const inst = {
    id,
    name: packName,
    mcVersion,
    loader,
    loaderVersion,
    icon: loader,
    ramMax: 0,
    createdAt: Date.now(),
    lastPlayed: 0,
    playTimeMs: 0
  };

  const instDir = getInstanceDir(id);
  for (const sub of ['mods', 'resourcepacks', 'shaderpacks', 'config', 'saves', 'screenshots', 'backups']) {
    fs.mkdirSync(path.join(instDir, sub), { recursive: true });
  }

  // 1) Overrides klasöründeki dosyaları (config, options, vb.) çıkart
  for (const entry of zip.getEntries()) {
    if (entry.isDirectory) continue;
    const relMatch = entry.entryName.match(/^(?:overrides|client-overrides)\/(.+)$/);
    if (relMatch && relMatch[1]) {
      const safeRel = path.normalize(relMatch[1]).replace(/^(\.\.(\/|\\|$))+/, '');
      const dest = path.join(instDir, safeRel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, entry.getData());
    }
  }

  // 2) files dizisindeki mod / shader / kaynak paketlerini önbellek + mirror destekli 12 paralel işçiyle indir
  const files = (index.files || []).filter((f) => !f.env || f.env.client !== 'unsupported');
  let done = 0;
  const queue = [...files];
  const meta = loadModMetaFile(instDir);
  const failedFiles = [];

  const worker = async () => {
    while (queue.length) {
      const f = queue.shift();
      const safeRel = path.normalize(f.path).replace(/^(\.\.(\/|\\|$))+/, '');
      const dest = path.join(instDir, safeRel);
      const urls = Array.isArray(f.downloads) ? f.downloads : [];
      if (urls.length > 0) {
        try {
          await downloadFileResilient(urls, dest, {
            expectedSha1: f.hashes && f.hashes.sha1 ? f.hashes.sha1 : '',
            timeoutMs: 25000,
            retries: 3
          });
          const baseName = path.basename(dest);
          meta[baseName] = {
            title: baseName.replace(/\.(jar|zip)$/i, ''),
            versionNumber: '',
            installedAt: Date.now()
          };
        } catch (dlErr) {
          failedFiles.push(path.basename(dest));
          send('game:log', { level: 'debug', msg: `[Modpack]: ${path.basename(dest)} indirilemedi (${dlErr.message})` });
        }
      }
      done++;
      send('game:progress', { type: 'mrpack', task: done, total: files.length, label: packName });
    }
  };
  await Promise.all(Array.from({ length: 12 }, worker));
  saveModMetaFile(instDir, meta);

  const list = loadInstances();
  list.unshift(inst);
  saveInstances(list);

  const s = loadSettings();
  saveSettings({ ...s, activeInstanceId: id, version: mcVersion });
  return {
    ...enrichInstance(inst),
    failedCount: failedFiles.length,
    failedFiles
  };
}

ipcMain.handle('mrpack:importFile', async () => {
  const r = await dialog.showOpenDialog(win, {
    title: 'Modrinth Modpack (.mrpack) Dosyası Seç',
    filters: [{ name: 'Modrinth Modpack', extensions: ['mrpack', 'zip'] }],
    properties: ['openFile']
  });
  if (r.canceled || !r.filePaths[0]) return { ok: false, canceled: true };
  try {
    const inst = await installMrpackArchive(r.filePaths[0]);
    return { ok: true, instance: inst };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

ipcMain.handle('modrinth:installModpack', async (_e, { projectId, title }) => {
  try {
    const res = await fetch(`${MODRINTH_API}/project/${encodeURIComponent(projectId)}/version`, {
      headers: { 'User-Agent': USER_AGENT }
    });
    if (!res.ok) throw new Error('Modpack sürümleri alınamadı.');
    const versions = await res.json();
    if (!Array.isArray(versions) || !versions.length) {
      throw new Error('Bu modpack için indirilebilir sürüm bulunamadı.');
    }
    const ver = versions[0];
    const file = ver.files.find((f) => f.primary) || ver.files[0];
    if (!file || !file.url) throw new Error('Modpack dosyası bulunamadı.');

    send('game:log', { level: 'debug', msg: `[Modrinth]: ${title} (.mrpack) indiriliyor...` });
    send('game:progress', { type: 'mrpack', task: 0, total: 1, label: title });
    const dlRes = await fetch(file.url, { headers: { 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(60000) });
    if (!dlRes.ok) throw new Error(`Modpack indirilemedi (HTTP ${dlRes.status})`);
    const buf = Buffer.from(await dlRes.arrayBuffer());

    const inst = await installMrpackArchive(buf, title);
    return { ok: true, instance: inst };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

ipcMain.handle('mrpack:exportInstance', async (_e, { instanceId }) => {
  const list = loadInstances();
  const inst = list.find((x) => x.id === instanceId);
  if (!inst) return { ok: false, error: 'Profil bulunamadı.' };

  const saveDialog = await dialog.showSaveDialog(win, {
    title: 'Profili .mrpack Olarak Dışa Aktar',
    defaultPath: `${inst.name.replace(/[^a-zA-Z0-9_-]/g, '_')}.mrpack`,
    filters: [{ name: 'Modrinth Modpack', extensions: ['mrpack'] }]
  });
  if (saveDialog.canceled || !saveDialog.filePath) return { ok: false, canceled: true };

  try {
    const instDir = getInstanceDir(inst.id);
    const zip = new AdmZip();
    const dependencies = { minecraft: inst.mcVersion };
    if (inst.loader === 'fabric') dependencies['fabric-loader'] = inst.loaderVersion || '0.16.10';
    else if (inst.loader === 'quilt') dependencies['quilt-loader'] = inst.loaderVersion || '0.26.0';
    else if (inst.loader === 'neoforge') dependencies.neoforge = inst.loaderVersion || 'latest';
    else if (inst.loader === 'forge') dependencies.forge = inst.loaderVersion || 'latest';

    const indexJson = {
      formatVersion: 1,
      game: 'minecraft',
      versionId: '1.0.0',
      name: inst.name,
      summary: 'Lumora Launcher ile dışa aktarıldı',
      files: [],
      dependencies
    };

    zip.addFile('modrinth.index.json', Buffer.from(JSON.stringify(indexJson, null, 2), 'utf8'));

    for (const folder of ['mods', 'config', 'resourcepacks', 'shaderpacks']) {
      const full = path.join(instDir, folder);
      if (fs.existsSync(full)) {
        zip.addLocalFolder(full, `overrides/${folder}`);
      }
    }
    zip.writeZip(saveDialog.filePath);
    return { ok: true, filePath: saveDialog.filePath };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------- Dünya (Saves) Yöneticisi & Ekran Görüntüleri (Screenshots) ----------------
function getFolderSize(dir) {
  if (!fs.existsSync(dir)) return 0;
  let total = 0;
  const stack = [dir];
  while (stack.length) {
    const cur = stack.pop();
    let entries = [];
    try {
      entries = fs.readdirSync(cur, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of entries) {
      const p = path.join(cur, e.name);
      if (e.isDirectory()) stack.push(p);
      else if (e.isFile()) {
        try {
          total += fs.statSync(p).size;
        } catch {}
      }
    }
  }
  return total;
}

ipcMain.handle('worlds:list', (_e, { instanceId }) => {
  const instDir = getInstanceDir(instanceId);
  const savesDir = path.join(instDir, 'saves');
  const backupsDir = path.join(instDir, 'backups');
  fs.mkdirSync(savesDir, { recursive: true });
  fs.mkdirSync(backupsDir, { recursive: true });

  const entries = fs.readdirSync(savesDir, { withFileTypes: true }).filter((e) => e.isDirectory());
  const worlds = entries.map((e) => {
    const wDir = path.join(savesDir, e.name);
    const st = fs.statSync(wDir);
    const iconFile = path.join(wDir, 'icon.png');
    let iconData = null;
    if (fs.existsSync(iconFile)) {
      try {
        iconData = 'data:image/png;base64,' + fs.readFileSync(iconFile).toString('base64');
      } catch {}
    }
    return {
      folderName: e.name,
      lastModified: st.mtimeMs,
      sizeBytes: getFolderSize(wDir),
      iconData
    };
  });
  worlds.sort((a, b) => b.lastModified - a.lastModified);

  const backups = fs
    .readdirSync(backupsDir, { withFileTypes: true })
    .filter((e) => e.isFile() && /\.zip$/i.test(e.name))
    .map((e) => {
      const st = fs.statSync(path.join(backupsDir, e.name));
      return { fileName: e.name, sizeBytes: st.size, createdAt: st.mtimeMs };
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  return { worlds, backups };
});

ipcMain.handle('worlds:backup', (_e, { instanceId, folderName }) => {
  const instDir = getInstanceDir(instanceId);
  const worldDir = path.join(instDir, 'saves', folderName);
  if (!fs.existsSync(worldDir)) return { ok: false, error: 'Dünya klasörü bulunamadı.' };

  const backupsDir = path.join(instDir, 'backups');
  fs.mkdirSync(backupsDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const zipName = `${folderName}_${stamp}.zip`;
  const zipPath = path.join(backupsDir, zipName);

  const zip = new AdmZip();
  zip.addLocalFolder(worldDir, folderName);
  zip.writeZip(zipPath);
  return { ok: true, zipName };
});

ipcMain.handle('worlds:restore', (_e, { instanceId, backupFileName }) => {
  const instDir = getInstanceDir(instanceId);
  const zipPath = path.join(instDir, 'backups', backupFileName);
  if (!fs.existsSync(zipPath)) return { ok: false, error: 'Yedek dosyası bulunamadı.' };

  const savesDir = path.join(instDir, 'saves');
  fs.mkdirSync(savesDir, { recursive: true });
  const zip = new AdmZip(zipPath);
  zip.extractAllTo(savesDir, true);
  return { ok: true };
});

ipcMain.handle('worlds:delete', (_e, { instanceId, folderName }) => {
  const instDir = getInstanceDir(instanceId);
  const worldDir = path.join(instDir, 'saves', folderName);
  if (fs.existsSync(worldDir)) {
    fs.rmSync(worldDir, { recursive: true, force: true });
  }
  return { ok: true };
});

ipcMain.handle('screenshots:list', (_e, { instanceId }) => {
  const instDir = getInstanceDir(instanceId);
  const scDir = path.join(instDir, 'screenshots');
  fs.mkdirSync(scDir, { recursive: true });

  const files = fs
    .readdirSync(scDir, { withFileTypes: true })
    .filter((e) => e.isFile() && /\.(png|jpg|jpeg)$/i.test(e.name))
    .map((e) => {
      const full = path.join(scDir, e.name);
      const st = fs.statSync(full);
      let dataUrl = null;
      try {
        dataUrl = 'data:image/png;base64,' + fs.readFileSync(full).toString('base64');
      } catch {}
      return {
        fileName: e.name,
        fullPath: full,
        createdAt: st.mtimeMs,
        sizeBytes: st.size,
        dataUrl
      };
    })
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 36);
  return files;
});

// ---------------- Sunucu Listesi & Canlı Ping (Minecraft SLP) ----------------
const serversFile = () => path.join(app.getPath('userData'), 'servers.json');

function defaultServers() {
  return [
    { id: 'srv-hypixel', name: 'Hypixel Network', address: 'mc.hypixel.net' },
    { id: 'srv-wynncraft', name: 'Wynncraft MMORPG', address: 'play.wynncraft.com' },
    { id: 'srv-cubecraft', name: 'CubeCraft Games', address: 'play.cubecraft.net' },
    { id: 'srv-minemen', name: 'Minemen Club (PvP)', address: 'na.minemen.club' }
  ];
}

function loadServers() {
  try {
    const list = JSON.parse(fs.readFileSync(serversFile(), 'utf8'));
    if (Array.isArray(list)) return list;
    return defaultServers();
  } catch {
    return defaultServers();
  }
}

function saveServers(list) {
  fs.mkdirSync(path.dirname(serversFile()), { recursive: true });
  fs.writeFileSync(serversFile(), JSON.stringify(list, null, 2));
}

function writeVarInt(val) {
  const bytes = [];
  let v = val >>> 0;
  while ((v & ~0x7f) !== 0) {
    bytes.push((v & 0x7f) | 0x80);
    v >>>= 7;
  }
  bytes.push(v & 0x7f);
  return Buffer.from(bytes);
}

function readVarInt(buf, offset = 0) {
  let num = 0;
  let shift = 0;
  let pos = offset;
  while (pos < buf.length) {
    const b = buf[pos++];
    num |= (b & 0x7f) << shift;
    if ((b & 0x80) === 0) return { value: num, nextOffset: pos };
    shift += 7;
    if (shift > 35) break;
  }
  return null;
}

function pingMinecraftServer(address, timeoutMs = 4000) {
  const [host, portStr] = String(address || '').trim().split(':');
  const port = Number(portStr) || 25565;

  return new Promise((resolve) => {
    const start = Date.now();
    const socket = new net.Socket();
    let done = false;
    let chunks = Buffer.alloc(0);

    const finish = (res) => {
      if (done) return;
      done = true;
      try {
        socket.destroy();
      } catch {}
      resolve(res);
    };

    socket.setTimeout(timeoutMs);
    socket.on('timeout', () => finish({ online: false, error: 'Zaman aşımı' }));
    socket.on('error', () => finish({ online: false, error: 'Bağlanılamadı' }));

    socket.connect(port, host, () => {
      const pingMs = Date.now() - start;
      const hostBuf = Buffer.from(host, 'utf8');
      const portBuf = Buffer.alloc(2);
      portBuf.writeUInt16BE(port, 0);

      // Handshake packet (ID 0x00, protocol 767, host, port, nextState=1)
      const handshakeBody = Buffer.concat([
        writeVarInt(0x00),
        writeVarInt(767),
        writeVarInt(hostBuf.length),
        hostBuf,
        portBuf,
        writeVarInt(1)
      ]);
      const handshakePacket = Buffer.concat([writeVarInt(handshakeBody.length), handshakeBody]);
      const statusReqPacket = Buffer.from([0x01, 0x00]); // length 1, packet ID 0x00
      socket.write(Buffer.concat([handshakePacket, statusReqPacket]));

      socket.on('data', (chunk) => {
        chunks = Buffer.concat([chunks, chunk]);
        const lenInfo = readVarInt(chunks, 0);
        if (!lenInfo) return;
        if (chunks.length < lenInfo.nextOffset + lenInfo.value) return;

        const pktIdInfo = readVarInt(chunks, lenInfo.nextOffset);
        if (!pktIdInfo || pktIdInfo.value !== 0x00) return;

        const strLenInfo = readVarInt(chunks, pktIdInfo.nextOffset);
        if (!strLenInfo) return;

        const jsonStart = strLenInfo.nextOffset;
        const jsonEnd = jsonStart + strLenInfo.value;
        if (chunks.length < jsonEnd) return;

        try {
          const jsonStr = chunks.slice(jsonStart, jsonEnd).toString('utf8');
          const parsed = JSON.parse(jsonStr);
          let motd = '';
          if (typeof parsed.description === 'string') motd = parsed.description;
          else if (parsed.description && parsed.description.text) motd = parsed.description.text;
          else if (parsed.description && Array.isArray(parsed.description.extra)) {
            motd = parsed.description.extra.map((x) => x.text || '').join('');
          }
          motd = motd.replace(/§[0-9a-fk-or]/gi, '').trim();

          finish({
            online: true,
            pingMs,
            playersOnline: parsed.players ? parsed.players.online : 0,
            playersMax: parsed.players ? parsed.players.max : 0,
            versionName: parsed.version ? parsed.version.name : '',
            favicon: parsed.favicon || null,
            motd
          });
        } catch {
          finish({ online: true, pingMs, playersOnline: 0, playersMax: 0, versionName: '', motd: '' });
        }
      });
    });
  });
}

ipcMain.handle('servers:list', () => loadServers());
ipcMain.handle('servers:add', (_e, { name, address }) => {
  const list = loadServers();
  const srv = {
    id: 'srv-' + Date.now().toString(36),
    name: String(name || address || 'Minecraft Sunucusu').trim().slice(0, 40),
    address: String(address || '').trim()
  };
  list.push(srv);
  saveServers(list);
  return list;
});
ipcMain.handle('servers:delete', (_e, id) => {
  const list = loadServers().filter((x) => x.id !== id);
  saveServers(list);
  return list;
});
ipcMain.handle('servers:ping', (_e, address) => pingMinecraftServer(address));

// ---------------- Otomatik Güncelleyici (Sabit Resmi GitHub Deposu) ----------------
function compareSemver(a, b) {
  const parse = (v) => {
    const raw = String(v || '').replace(/^v/i, '').trim();
    const [core, pre] = raw.split('-', 2);
    const nums = core.split('.').map((n) => parseInt(n, 10) || 0);
    return { nums, pre: (pre || '').toLowerCase() };
  };
  const pa = parse(a);
  const pb = parse(b);
  for (let i = 0; i < 3; i++) {
    const diff = (pa.nums[i] || 0) - (pb.nums[i] || 0);
    if (diff !== 0) return diff > 0 ? 1 : -1;
  }
  if (!pa.pre && pb.pre) return 1;
  if (pa.pre && !pb.pre) return -1;
  if (pa.pre && pb.pre) return pa.pre.localeCompare(pb.pre, undefined, { numeric: true });
  return 0;
}

let directDownloadedInstallerPath = null;
let updateInstallStarted = false;

function runSilentUpdateInstall() {
  if (updateInstallStarted) return { ok: true };
  if (directDownloadedInstallerPath && fs.existsSync(directDownloadedInstallerPath)) {
    updateInstallStarted = true;
    isQuitting = true;
    const installer = directDownloadedInstallerPath;
    const exePath = process.execPath;
    const cmdPath = path.join(app.getPath('temp'), `lumora-update-${Date.now()}.cmd`);
    const batBody = [
      '@echo off',
      'timeout /t 2 /nobreak >nul',
      `start "" /wait "${installer}" /S`,
      `start "" "${exePath}"`,
      'del "%~f0"'
    ].join('\r\n');
    fs.writeFileSync(cmdPath, batBody, 'utf8');
    const child = spawn('cmd.exe', ['/d', '/s', '/c', `"${cmdPath}"`], {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
      windowsVerbatimArguments: true
    });
    child.unref();
    setTimeout(() => app.quit(), 250);
    return { ok: true };
  }
  if (app.isPackaged) {
    updateInstallStarted = true;
    isQuitting = true;
    // isSilent=true, isForceRunAfter=true -> Kurulum sihirbazı açılmadan sessizce kur ve yeniden başlat
    autoUpdater.quitAndInstall(true, true);
    return { ok: true };
  }
  return { ok: false, error: 'Yalnızca kurulu (.exe) sürümde yeniden başlatıp kurabilirsin.' };
}

function cleanReleaseNotes(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .trim();
}

function setupAutoUpdater() {
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.allowPrerelease = true;

  autoUpdater.on('download-progress', (p) => {
    send('update:event', {
      state: 'downloading',
      percent: Math.round(p.percent || 0),
      transferred: p.transferred,
      total: p.total,
      bytesPerSecond: p.bytesPerSecond
    });
  });

  autoUpdater.on('update-downloaded', (info) => {
    directDownloadedInstallerPath = null;
    send('update:event', {
      state: 'downloaded',
      version: info.version,
      message: 'Güncelleme indirildi! Kurulum sihirbazı açılmadan arka planda sessizce güncellenip yeniden başlatılıyor...'
    });
    setTimeout(() => runSilentUpdateInstall(), 1200);
  });

  autoUpdater.on('error', () => {
    // Hata durumunda update:download içindeki doğrudan GitHub .exe indiricisi devreye girer
  });
}

async function downloadInstallerDirectly(exeUrl, ymlUrlOverride = null, expectedSha256 = null) {
  const allowedPrefix = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/download/`;
  if (!exeUrl || !String(exeUrl).startsWith(allowedPrefix)) {
    throw new Error('Güvenlik uyarısı: Yalnızca resmi GitHub Release adresinden indirme yapılabilir.');
  }
  const dest = path.join(app.getPath('temp'), `Lumora-Launcher-Update-${Date.now()}.exe`);
  const res = await fetch(exeUrl, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) throw new Error(`İndirme hatası (HTTP ${res.status})`);
  const total = Number(res.headers.get('content-length')) || 0;
  const reader = res.body.getReader();
  const chunks = [];
  let transferred = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(Buffer.from(value));
    transferred += value.length;
    const percent = total > 0 ? Math.round((transferred / total) * 100) : 50;
    send('update:event', {
      state: 'downloading',
      percent,
      transferred,
      total
    });
  }

  const fileBuf = Buffer.concat(chunks);

  // Güvenlik: Release asset SHA-256 özeti veya aynı Release içindeki latest.yml / beta.yml SHA-512 imzası ile doğrula
  let verified = false;
  if (expectedSha256) {
    const actualSha256 = crypto.createHash('sha256').update(fileBuf).digest('hex').toLowerCase();
    if (actualSha256 !== expectedSha256.toLowerCase()) {
      throw new Error('İndirilen dosyanın SHA-256 özeti GitHub sürümüyle eşleşmiyor! Kurulum güvenlik nedeniyle iptal edildi.');
    }
    verified = true;
  } else if (ymlUrlOverride) {
    let ymlText = null;
    try {
      const ymlRes = await fetch(ymlUrlOverride, { headers: { 'User-Agent': USER_AGENT } });
      if (ymlRes.ok) ymlText = await ymlRes.text();
    } catch {}
    if (!ymlText) {
      throw new Error('Güncelleme doğrulama dosyası indirilemedi, kurulum güvenlik nedeniyle iptal edildi.');
    }
    const shaMatch = ymlText.match(/^sha512:\s*(\S+)/m);
    const actualSha512 = crypto.createHash('sha512').update(fileBuf).digest('base64');
    if (!shaMatch || shaMatch[1] !== actualSha512) {
      throw new Error('İndirilen dosyanın SHA-512 imzası resmi sürümle eşleşmiyor! Kurulum güvenlik nedeniyle iptal edildi.');
    }
    verified = true;
  }

  if (!verified) {
    throw new Error('Sürüm dosyası için doğrulama imzası bulunamadı, kurulum güvenlik nedeniyle iptal edildi.');
  }

  fs.writeFileSync(dest, fileBuf);
  directDownloadedInstallerPath = dest;
  send('update:event', {
    state: 'downloaded',
    version: 'Yeni Sürüm',
    message: 'Güncelleme indirildi ve doğrulandı! Arka planda sessizce güncellenip yeniden başlatılıyor...'
  });
  if (app.isPackaged) {
    setTimeout(() => runSilentUpdateInstall(), 1200);
  }
  return dest;
}

async function checkOfficialGithubRelease() {
  const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases?per_page=10`;
  const currentVer = getAppVersion();
  const res = await fetch(apiUrl, {
    headers: { 'User-Agent': `${APP_NAME}-Launcher/${currentVer}` }
  });
  if (res.status === 404) {
    return {
      state: 'no-release',
      currentVersion: currentVer,
      repoUrl: GITHUB_URL,
      message: 'Resmi GitHub deposunda henüz yeni bir Release yayınlanmadı (v' + currentVer + ' aktif).'
    };
  }
  if (!res.ok) {
    return { state: 'error', message: `GitHub sunucusuna ulaşılamadı (HTTP ${res.status})` };
  }
  const list = await res.json();
  const s = loadSettings();
  const allowBeta = isBetaChannel() || s.receiveBetaUpdates !== false;
  const validReleases = Array.isArray(list)
    ? list.filter((r) => !r.draft && (allowBeta || !r.prerelease))
    : [];
  if (!validReleases.length) {
    return {
      state: 'no-release',
      currentVersion: currentVer,
      repoUrl: GITHUB_URL,
      message: 'Resmi GitHub deposunda henüz yeni bir Release yayınlanmadı (v' + currentVer + ' aktif).'
    };
  }

  // En yüksek sürümü bul (pre-release / beta dahil)
  const data = [...validReleases].sort((a, b) =>
    compareSemver(String(b.tag_name || b.name || ''), String(a.tag_name || a.name || ''))
  )[0];

  const latestVer = String(data.tag_name || data.name || '').replace(/^v/i, '');
  const assets = Array.isArray(data.assets) ? data.assets : [];
  const exeAsset = assets.find((a) => /\.exe$/i.test(a.name)) || null;
  const ymlAsset = assets.find((a) => /^(beta|latest)\.yml$/i.test(a.name)) || null;
  const exeSha256 =
    exeAsset && typeof exeAsset.digest === 'string' && exeAsset.digest.startsWith('sha256:')
      ? exeAsset.digest.slice(7).toLowerCase()
      : null;
  const exeSize = exeAsset && exeAsset.size ? Number(exeAsset.size) : 0;

  if (compareSemver(latestVer, currentVer) > 0) {
    return {
      state: 'available',
      currentVersion: currentVer,
      version: latestVer,
      prerelease: !!data.prerelease,
      releaseName: data.name || `v${latestVer}`,
      releaseNotes: cleanReleaseNotes(data.body) || 'Yeni sürüm yayınlandı.',
      releaseDate: data.published_at,
      htmlUrl: data.html_url,
      downloadUrl: exeAsset ? exeAsset.browser_download_url : data.html_url,
      ymlUrl: ymlAsset ? ymlAsset.browser_download_url : null,
      exeSha256,
      exeSize,
      hasDirectExe: Boolean(exeAsset && exeAsset.browser_download_url),
      canAutoInstall: app.isPackaged
    };
  }
  return {
    state: 'up-to-date',
    currentVersion: currentVer,
    version: latestVer || currentVer,
    htmlUrl: data.html_url || GITHUB_URL,
    releaseNotes: cleanReleaseNotes(data.body) || '',
    releaseName: data.name || `v${latestVer || currentVer}`,
    message: `Lumora v${currentVer} güncel!`
  };
}

ipcMain.handle('update:check', async () => {
  send('update:event', {
    state: 'checking',
    message: 'Resmi GitHub deposu (lumora-launcher/lumora-launcher) kontrol ediliyor...'
  });

  try {
    const result = await checkOfficialGithubRelease();
    send('update:event', result);
    return result;
  } catch (err) {
    const errPayload = { state: 'error', message: err.message || 'Güncelleme kontrolü başarısız oldu.' };
    send('update:event', errPayload);
    return errPayload;
  }
});

ipcMain.handle('update:download', async (_e, fallbackUrl) => {
  try {
    const rel = await checkOfficialGithubRelease();
    const exeUrl =
      rel && rel.downloadUrl && /\.exe$/i.test(rel.downloadUrl)
        ? rel.downloadUrl
        : fallbackUrl && /\.exe$/i.test(fallbackUrl)
        ? fallbackUrl
        : null;

    if (exeUrl) {
      await downloadInstallerDirectly(exeUrl, rel ? rel.ymlUrl : null, rel ? rel.exeSha256 : null);
      return { ok: true, mode: 'direct-installer' };
    }
    const openUrl = (rel && rel.htmlUrl) || fallbackUrl;
    if (openUrl && /^https?:\/\//i.test(openUrl)) {
      shell.openExternal(openUrl);
      return { ok: true, mode: 'browser' };
    }
    return { ok: false, error: 'İndirilebilir kurulum dosyası bulunamadı.' };
  } catch (err) {
    const errMsg = err.message || String(err);
    send('update:event', { state: 'error', message: errMsg });
    return { ok: false, error: errMsg };
  }
});

ipcMain.handle('update:install', () => runSilentUpdateInstall());

// ---------------- Sürümler & Mod Yükleyiciler (Fabric / Quilt / Forge) ----------------
async function getManifest() {
  if (manifestCache) return manifestCache;
  const res = await fetch(MANIFEST_URL);
  if (!res.ok) throw new Error('Sürüm listesi alınamadı');
  manifestCache = await res.json();
  return manifestCache;
}

ipcMain.handle('versions:list', async () => {
  const m = await getManifest();
  return {
    latest: m.latest,
    versions: m.versions.map((v) => ({ id: v.id, type: v.type }))
  };
});

ipcMain.handle('versions:java', async (_e, id) => {
  try {
    const m = await getManifest();
    const v = m.versions.find((x) => x.id === id);
    if (!v) return null;
    const res = await fetch(v.url);
    const json = await res.json();
    return json.javaVersion ? json.javaVersion.majorVersion : 8;
  } catch {
    return null;
  }
});

async function prepareFabricOrQuiltProfile(loader, mcVersion, loaderVersion, gameDir) {
  const baseUrl = loader === 'quilt' ? 'https://meta.quiltmc.org/v3' : 'https://meta.fabricmc.net/v2';
  let chosenLoaderVer = loaderVersion;

  if (!chosenLoaderVer) {
    const lRes = await fetch(`${baseUrl}/versions/loader/${encodeURIComponent(mcVersion)}`);
    if (!lRes.ok) throw new Error(`${loader} bu Minecraft sürümünü (${mcVersion}) desteklemiyor.`);
    const lList = await lRes.json();
    if (!Array.isArray(lList) || lList.length === 0) {
      throw new Error(`${mcVersion} için ${loader} sürümü bulunamadı.`);
    }
    chosenLoaderVer = lList[0].loader.version;
  }

  const customId = `${loader}-loader-${chosenLoaderVer}-${mcVersion}`;
  const customDir = path.join(gameDir, 'versions', customId);
  const customJsonPath = path.join(customDir, `${customId}.json`);

  if (!fs.existsSync(customJsonPath)) {
    send('game:log', { level: 'debug', msg: `[Lumora]: ${loader.toUpperCase()} profili hazırlanıyor (${customId})...` });
    const pRes = await fetch(
      `${baseUrl}/versions/loader/${encodeURIComponent(mcVersion)}/${encodeURIComponent(chosenLoaderVer)}/profile/json`
    );
    if (!pRes.ok) throw new Error(`${loader} profil JSON dosyası indirilemedi.`);
    const profileJson = await pRes.json();
    fs.mkdirSync(customDir, { recursive: true });
    fs.writeFileSync(customJsonPath, JSON.stringify(profileJson, null, 2));
  }

  return customId;
}

async function prepareForgeInstaller(mcVersion, gameDir) {
  const promoRes = await fetch('https://files.minecraftforge.net/net/minecraftforge/forge/promotions_slim.json');
  if (!promoRes.ok) throw new Error('Forge sürüm listesi alınamadı.');
  const promoData = await promoRes.json();
  const promos = promoData.promos || {};
  const forgeVer = promos[`${mcVersion}-recommended`] || promos[`${mcVersion}-latest`];
  if (!forgeVer) {
    throw new Error(`Minecraft ${mcVersion} için uygun bir Forge sürümü bulunamadı.`);
  }

  const fullVer = `${mcVersion}-${forgeVer}`;
  const forgeDir = path.join(gameDir, 'forge-installers');
  const installerPath = path.join(forgeDir, `forge-${fullVer}-installer.jar`);

  if (!fs.existsSync(installerPath)) {
    send('game:log', { level: 'debug', msg: `[Lumora]: Forge ${fullVer} installer indiriliyor...` });
    const url = `https://maven.minecraftforge.net/net/minecraftforge/forge/${fullVer}/forge-${fullVer}-installer.jar`;
    await downloadFileTo(url, installerPath);
  }
  return installerPath;
}

function getNeoForgePrefixForMc(mcVersion) {
  const parts = String(mcVersion || '').split('.');
  // 1.21.4 -> 21.4. | 1.21 -> 21.0. | 26.1 -> 26.1.
  if (parts[0] === '1' && parts.length >= 2) {
    const minor = parts[1];
    const patch = parts[2] || '0';
    return `${minor}.${patch}.`;
  }
  return `${parts[0]}.${parts[1] || '0'}.`;
}

async function prepareNeoForgeProfile(mcVersion, gameDir, javaExe, preferredLoaderVer = '') {
  await ensureBaseVanillaVersion(mcVersion, gameDir);

  let chosenVer = preferredLoaderVer && preferredLoaderVer !== 'latest' ? preferredLoaderVer : '';
  if (!chosenVer) {
    const verRes = await fetch('https://maven.neoforged.net/api/maven/versions/releases/net/neoforged/neoforge', {
      headers: { 'User-Agent': USER_AGENT }
    });
    if (!verRes.ok) throw new Error('NeoForge sürüm listesi alınamadı.');
    const verData = await verRes.json();
    const prefix = getNeoForgePrefixForMc(mcVersion);
    const matches = (verData.versions || []).filter((v) => String(v).startsWith(prefix));
    if (!matches.length) {
      throw new Error(`Minecraft ${mcVersion} için uygun bir NeoForge sürümü bulunamadı.`);
    }
    const stable = matches.filter((v) => !/alpha|beta/i.test(v));
    chosenVer = stable.length ? stable[stable.length - 1] : matches[matches.length - 1];
  }

  const customId = `neoforge-${chosenVer}`;
  const customJsonPath = path.join(gameDir, 'versions', customId, `${customId}.json`);
  if (fs.existsSync(customJsonPath)) {
    return customId;
  }

  const installerDir = path.join(gameDir, 'forge-installers');
  const installerPath = path.join(installerDir, `neoforge-${chosenVer}-installer.jar`);
  if (!fs.existsSync(installerPath)) {
    send('game:log', { level: 'debug', msg: `[Lumora]: NeoForge ${chosenVer} installer indiriliyor...` });
    send('game:progress', { type: 'neoforge', task: 0, total: 1 });
    const url = `https://maven.neoforged.net/releases/net/neoforged/neoforge/${encodeURIComponent(chosenVer)}/neoforge-${encodeURIComponent(chosenVer)}-installer.jar`;
    await downloadFileTo(url, installerPath);
    send('game:progress', { type: 'neoforge', task: 1, total: 1 });
  }

  const lpFile = path.join(gameDir, 'launcher_profiles.json');
  if (!fs.existsSync(lpFile)) {
    fs.writeFileSync(lpFile, JSON.stringify({ profiles: {} }, null, 2));
  }

  send('game:log', { level: 'debug', msg: `[Lumora]: NeoForge ${chosenVer} sessiz olarak kuruluyor...` });
  const runJava = (javaExe || 'java').replace(/javaw\.exe$/i, 'java.exe');
  await new Promise((resolve, reject) => {
    execFile(
      runJava,
      ['-jar', installerPath, '--installClient', gameDir],
      { timeout: 120000, windowsHide: true },
      (err, stdout, stderr) => {
        if (err) {
          return reject(new Error(`NeoForge kurulum hatası: ${stderr || stdout || err.message}`));
        }
        resolve();
      }
    );
  });

  if (!fs.existsSync(customJsonPath)) {
    throw new Error(`NeoForge profili oluşturulamadı (${customId}).`);
  }
  return customId;
}

function matchesProfileJvmRule(rules) {
  if (!Array.isArray(rules) || rules.length === 0) return true;
  const osName = process.platform === 'win32' ? 'windows' : process.platform === 'darwin' ? 'osx' : 'linux';
  const osArch = process.arch === 'arm64' ? 'arm64' : process.arch === 'ia32' ? 'x86' : 'x86_64';
  let allow = false;
  for (const r of rules) {
    if (!r || typeof r !== 'object') continue;
    let match = true;
    if (r.os) {
      if (r.os.name && r.os.name !== osName) match = false;
      if (r.os.arch && !new RegExp(r.os.arch, 'i').test(osArch)) match = false;
    }
    if (r.features) {
      // İsteğe bağlı pencere/demo özellik kurallarını varsayılan false kabul et
      match = false;
    }
    if (match) allow = r.action === 'allow';
  }
  return allow;
}

function extractCustomProfileJvmArgs(customId, mcVersion, gameDir) {
  if (!customId) return [];
  const jsonPath = path.join(gameDir, 'versions', customId, `${customId}.json`);
  if (!fs.existsSync(jsonPath)) return [];

  let vjson = null;
  try {
    vjson = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  } catch {
    return [];
  }
  const rawJvm = vjson && vjson.arguments && Array.isArray(vjson.arguments.jvm) ? vjson.arguments.jvm : [];
  if (!rawJvm.length) return [];

  const libsDir = path.join(gameDir, 'libraries');
  const nativesDir = path.join(gameDir, 'natives', mcVersion);
  const sub = (str) =>
    String(str)
      .replace(/\$\{library_directory\}/g, libsDir)
      .replace(/\$\{classpath_separator\}/g, path.delimiter)
      .replace(/\$\{version_name\}/g, mcVersion)
      .replace(/\$\{natives_directory\}/g, nativesDir);

  const rawExpanded = [];
  for (const entry of rawJvm) {
    if (typeof entry === 'string') {
      rawExpanded.push(sub(entry));
    } else if (entry && typeof entry === 'object' && matchesProfileJvmRule(entry.rules)) {
      const vals = Array.isArray(entry.value) ? entry.value : entry.value ? [entry.value] : [];
      for (const v of vals) {
        if (typeof v === 'string') rawExpanded.push(sub(v));
      }
    }
  }

  // Modül yolundaki JAR'ları normalize et ve adlarını BootstrapLauncher -DignoreList'e ekle
  const modulePathJars = [];
  const finalArgs = [];
  for (let i = 0; i < rawExpanded.length; i++) {
    const arg = rawExpanded[i];
    if ((arg === '-p' || arg === '--module-path') && i + 1 < rawExpanded.length) {
      const normalized = rawExpanded[i + 1]
        .split(path.delimiter)
        .filter(Boolean)
        .map((p) => {
          const np = path.normalize(p);
          modulePathJars.push(path.basename(np));
          return np;
        })
        .join(path.delimiter);
      finalArgs.push(arg, normalized);
      i++;
      continue;
    }
    if (arg.startsWith('-Dclasspath=')) continue;
    finalArgs.push(arg);
  }

  const ignoreIdx = finalArgs.findIndex((a) => a.startsWith('-DignoreList='));
  if (ignoreIdx !== -1) {
    const existing = finalArgs[ignoreIdx]
      .slice('-DignoreList='.length)
      .split(',')
      .map((x) => x.trim())
      .filter(Boolean);
    const merged = Array.from(new Set([...existing, `${mcVersion}.jar`, `${customId}.jar`, ...modulePathJars]));
    finalArgs[ignoreIdx] = `-DignoreList=${merged.join(',')}`;
  }

  return finalArgs;
}

// Ana (Vanilla) sürüm dosyalarını denetle ve eksikse indir (Fabric/Forge/OptiFine ön koşulu)
async function ensureBaseVanillaVersion(mcVersion, gameDir) {
  const vDir = path.join(gameDir, 'versions', mcVersion);
  const jarPath = path.join(vDir, `${mcVersion}.jar`);
  const jsonPath = path.join(vDir, `${mcVersion}.json`);
  fs.mkdirSync(vDir, { recursive: true });

  let vjson = null;
  if (fs.existsSync(jsonPath)) {
    try {
      vjson = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    } catch {
      vjson = null;
    }
  }
  if (!vjson) {
    send('game:log', { level: 'debug', msg: `[Lumora]: Ana sürüm (${mcVersion}) meta verisi indiriliyor...` });
    vjson = await getVersionJson(mcVersion);
    fs.writeFileSync(jsonPath, JSON.stringify(vjson, null, 2));
  }

  const clientDl = vjson.downloads && vjson.downloads.client;
  if (!clientDl || !clientDl.url) {
    throw new Error(`${mcVersion} ana istemci (client.jar) indirme adresi bulunamadı.`);
  }

  let needDownload = !fs.existsSync(jarPath);
  if (!needDownload && clientDl.size) {
    const st = fs.statSync(jarPath);
    if (st.size !== clientDl.size) needDownload = true;
  }

  if (needDownload) {
    send('game:log', { level: 'debug', msg: `[Lumora]: Ana sürüm (${mcVersion}.jar) indiriliyor...` });
    send('game:progress', { type: 'base-jar', task: 0, total: 1 });
    await downloadFileTo(clientDl.url, jarPath);
    send('game:progress', { type: 'base-jar', task: 1, total: 1 });
  }
  return { vjson, jarPath, jsonPath };
}

ipcMain.handle('versions:ensureBase', async (_e, mcVersion) => {
  try {
    const s = loadSettings();
    await ensureBaseVanillaVersion(mcVersion, s.gameDir);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// OptiFine otomatik indirme ve sessiz kurulum (BMCLAPI aynası + LumoraOptiFineInstall)
async function prepareOptiFineProfile(mcVersion, gameDir, javaExe) {
  // Önce ana sürümün (.jar ve .json) tam olduğundan emin ol
  await ensureBaseVanillaVersion(mcVersion, gameDir);

  const listRes = await fetch('https://bmclapi2.bangbang93.com/optifine/versionList', {
    headers: { 'User-Agent': USER_AGENT }
  });
  if (!listRes.ok) throw new Error('OptiFine sürüm listesi alınamadı.');
  const all = await listRes.json();
  const matches = all.filter((x) => x.mcversion === mcVersion);
  if (!matches.length) {
    throw new Error(`Minecraft ${mcVersion} için henüz yayınlanmış bir OptiFine sürümü bulunamadı.`);
  }

  // Kararlı sürüm varsa onu, yoksa en son önizleme (pre) sürümünü seç
  const stable = matches.filter((x) => !x.patch || !/^pre/i.test(x.patch));
  const chosen = stable.length ? stable[stable.length - 1] : matches[matches.length - 1];
  const edition = chosen.patch ? `${chosen.type}_${chosen.patch}` : chosen.type;
  const customId = `${mcVersion}-OptiFine_${edition}`;
  const customJsonPath = path.join(gameDir, 'versions', customId, `${customId}.json`);

  if (fs.existsSync(customJsonPath)) {
    return customId;
  }

  const cacheDir = path.join(gameDir, 'optifine-installers');
  fs.mkdirSync(cacheDir, { recursive: true });
  const installerJar = path.join(cacheDir, chosen.filename || `OptiFine_${mcVersion}_${edition}.jar`);

  if (!fs.existsSync(installerJar)) {
    send('game:log', { level: 'debug', msg: `[Lumora]: OptiFine (${edition}) indiriliyor...` });
    send('game:progress', { type: 'optifine', task: 0, total: 1 });
    const dlUrl = `https://bmclapi2.bangbang93.com/optifine/${encodeURIComponent(chosen.mcversion)}/${encodeURIComponent(chosen.type)}/${encodeURIComponent(chosen.patch)}`;
    await downloadFileTo(dlUrl, installerJar);
    send('game:progress', { type: 'optifine', task: 1, total: 1 });
  }

  // OptiFine Installer'ın hata vermemesi için launcher_profiles.json hazırla
  const lpFile = path.join(gameDir, 'launcher_profiles.json');
  if (!fs.existsSync(lpFile)) {
    fs.writeFileSync(lpFile, JSON.stringify({ profiles: {} }, null, 2));
  }

  // LumoraOptiFineInstall.class dosyasını önbellek klasörüne kopyala ve çalıştır
  const helperSrc = path.join(__dirname, 'assets', 'LumoraOptiFineInstall.class');
  const helperDest = path.join(cacheDir, 'LumoraOptiFineInstall.class');
  fs.copyFileSync(helperSrc, helperDest);

  send('game:log', { level: 'debug', msg: `[Lumora]: OptiFine (${customId}) ana sürüm üzerine kuruluyor...` });
  const runJava = (javaExe || 'java').replace(/javaw\.exe$/i, 'java.exe');

  await new Promise((resolve, reject) => {
    execFile(
      runJava,
      ['-Djava.awt.headless=true', '-cp', `${cacheDir};${installerJar}`, 'LumoraOptiFineInstall', gameDir],
      { timeout: 60000, windowsHide: true },
      (err, stdout, stderr) => {
        if (err) {
          return reject(new Error(`OptiFine kurulum hatası: ${stderr || stdout || err.message}`));
        }
        resolve();
      }
    );
  });

  if (!fs.existsSync(customJsonPath)) {
    throw new Error(`OptiFine profili oluşturulamadı (${customId}).`);
  }
  return customId;
}

// ---------------- Java tespiti ----------------
function javaVersion(exe) {
  const checkExe = exe.replace(/javaw\.exe$/i, 'java.exe');
  return new Promise((resolve) => {
    execFile(checkExe, ['-version'], { timeout: 6000, windowsHide: true }, (err, stdout, stderr) => {
      const out = `${stderr}${stdout}`;
      const m = out.match(/version "([^"]+)"/);
      if (!m) return resolve({ version: null, major: null });
      const parts = m[1].split('.');
      const major = parts[0] === '1' ? parseInt(parts[1], 10) : parseInt(parts[0], 10);
      resolve({ version: m[1], major });
    });
  });
}

function findJavaExes(dir, depth, found) {
  if (depth < 0 || !fs.existsSync(dir)) return;
  const candidate = path.join(dir, 'bin', 'javaw.exe');
  if (fs.existsSync(candidate)) {
    found.add(candidate);
    return;
  }
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (e.isDirectory()) findJavaExes(path.join(dir, e.name), depth - 1, found);
  }
}

async function scanAllJavaInstallations() {
  const found = new Set();
  const pf = process.env['ProgramFiles'] || 'C:\\Program Files';
  const pf86 = process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
  const local = process.env['LOCALAPPDATA'] || '';
  const roots = [
    path.join(pf, 'Java'),
    path.join(pf, 'Eclipse Adoptium'),
    path.join(pf, 'Microsoft'),
    path.join(pf, 'Zulu'),
    path.join(pf, 'BellSoft'),
    path.join(pf, 'Amazon Corretto'),
    path.join(pf86, 'Java'),
    path.join(pf86, 'Minecraft Launcher', 'runtime'),
    path.join(local, 'Packages', 'Microsoft.4297127D64EC6_8wekyb3d8bbwe', 'LocalCache', 'Local', 'runtime'),
    path.join(app.getPath('appData'), '.minecraft', 'runtime'),
    path.join(loadSettings().gameDir, 'runtime')
  ];
  if (process.env.JAVA_HOME) findJavaExes(process.env.JAVA_HOME, 0, found);
  for (const r of roots) findJavaExes(r, 4, found);

  const list = [];
  for (const exe of found) {
    const info = await javaVersion(exe);
    if (info.major) list.push({ path: exe, ...info });
  }
  const pathJava = await javaVersion('java');
  if (pathJava.major) list.unshift({ path: 'javaw', version: pathJava.version, major: pathJava.major, isPath: true });
  list.sort((a, b) => b.major - a.major);
  return list;
}

ipcMain.handle('java:scan', async () => scanAllJavaInstallations());

// ---------------- Otomatik Java indirme (Mojang resmi runtime) ----------------
const JAVA_RUNTIME_URL =
  'https://launchermeta.mojang.com/v1/products/java-runtime/2ec0cc96c44e5a76b9c8b7c39df7210883d12871/all.json';

async function getVersionJson(id) {
  const m = await getManifest();
  const v = m.versions.find((x) => x.id === id);
  if (!v) throw new Error(`Sürüm bulunamadı: ${id}`);
  return (await fetch(v.url)).json();
}

async function downloadJavaRuntime(component, gameDir) {
  const platform = process.arch === 'ia32' ? 'windows-x86' : process.arch === 'arm64' ? 'windows-arm64' : 'windows-x64';
  const all = await (await fetch(JAVA_RUNTIME_URL)).json();
  const entry = all[platform] && all[platform][component] && all[platform][component][0];
  if (!entry) throw new Error(`Bu sistem için Java runtime bulunamadı (${component})`);

  const target = path.join(gameDir, 'runtime', component);
  const javaw = path.join(target, 'bin', 'javaw.exe');
  const marker = path.join(target, '.version');
  if (fs.existsSync(javaw) && fs.existsSync(marker) && fs.readFileSync(marker, 'utf8') === entry.version.name) {
    return javaw;
  }

  send('game:log', { level: 'debug', msg: `[Lumora]: Java ${entry.version.name} indiriliyor (${component})` });
  const manifest = await (await fetch(entry.manifest.url)).json();
  const files = Object.entries(manifest.files);
  for (const [rel, f] of files) {
    if (f.type === 'directory') fs.mkdirSync(path.join(target, rel), { recursive: true });
  }
  const toDownload = files.filter(([, f]) => f.type === 'file');
  let done = 0;
  const queue = [...toDownload];
  const worker = async () => {
    while (queue.length) {
      const [rel, f] = queue.shift();
      const dest = path.join(target, rel);
      const raw = f.downloads.raw;
      if (!(fs.existsSync(dest) && fs.statSync(dest).size === raw.size)) {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        let lastErr;
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            const res = await fetch(raw.url);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
            lastErr = null;
            break;
          } catch (e) {
            lastErr = e;
          }
        }
        if (lastErr) throw new Error(`Java dosyası indirilemedi: ${rel}`);
      }
      done++;
      send('game:progress', { type: 'java', task: done, total: toDownload.length });
    }
  };
  await Promise.all(Array.from({ length: 16 }, worker));
  fs.writeFileSync(marker, entry.version.name);
  return javaw;
}

// ---------------- Resmi Microsoft (Xbox Live) Hesap Girişi & Çoklu Hesap Yöneticisi ----------------
const MS_CLIENT_ID = '00000000402b5328';
const MS_REDIRECT_URI = 'https://login.live.com/oauth20_desktop.srf';
const MS_AUTH_URL =
  `https://login.live.com/oauth20_authorize.srf?client_id=${MS_CLIENT_ID}` +
  `&response_type=code&scope=${encodeURIComponent('service::user.auth.xboxlive.com::MBI_SSL')}` +
  `&redirect_uri=${encodeURIComponent(MS_REDIRECT_URI)}&prompt=select_account`;

// Hesap anahtarları (token) Windows DPAPI (Electron safeStorage) ile şifrelenerek saklanır
function encryptSecret(v) {
  if (!v) return '';
  try {
    if (safeStorage.isEncryptionAvailable()) {
      return 'enc:' + safeStorage.encryptString(String(v)).toString('base64');
    }
  } catch {}
  return v;
}

function decryptSecret(v) {
  if (typeof v !== 'string' || !v.startsWith('enc:')) return v || '';
  try {
    return safeStorage.decryptString(Buffer.from(v.slice(4), 'base64'));
  } catch {
    return '';
  }
}

function loadAccounts() {
  try {
    const list = JSON.parse(fs.readFileSync(accountsFile(), 'utf8'));
    if (!Array.isArray(list)) return [];
    return list.map((a) => ({
      ...a,
      accessToken: decryptSecret(a.accessToken),
      refreshToken: decryptSecret(a.refreshToken)
    }));
  } catch {
    return [];
  }
}

function saveAccounts(list) {
  fs.mkdirSync(path.dirname(accountsFile()), { recursive: true });
  const safeList = list.map((a) => ({
    ...a,
    accessToken: encryptSecret(a.accessToken),
    refreshToken: encryptSecret(a.refreshToken)
  }));
  fs.writeFileSync(accountsFile(), JSON.stringify(safeList, null, 2));
}

async function exchangeCodeOrRefreshForMcAccount(paramsObj) {
  // 1) Microsoft OAuth2 Token
  const tokenRes = await fetch('https://login.live.com/oauth20_token.srf', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: MS_CLIENT_ID,
      redirect_uri: MS_REDIRECT_URI,
      ...paramsObj
    }).toString()
  });
  if (!tokenRes.ok) {
    throw new Error(`Microsoft OAuth hatası (HTTP ${tokenRes.status})`);
  }
  const msToken = await tokenRes.json();

  // 2) Xbox Live (XBL) Doğrulaması
  const xblRes = await fetch('https://user.auth.xboxlive.com/user/authenticate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      Properties: {
        AuthMethod: 'RPS',
        SiteName: 'user.auth.xboxlive.com',
        RpsTicket: `d=${msToken.access_token}`
      },
      RelyingParty: 'http://auth.xboxlive.com',
      TokenType: 'JWT'
    })
  });
  if (!xblRes.ok) {
    throw new Error(`Xbox Live doğrulaması başarısız oldu (HTTP ${xblRes.status})`);
  }
  const xblData = await xblRes.json();
  const uhs = xblData.DisplayClaims?.xui?.[0]?.uhs;
  if (!uhs) throw new Error('Xbox Live kullanıcı kimliği (UHS) alınamadı.');

  // 3) XSTS Doğrulaması
  const xstsRes = await fetch('https://xsts.auth.xboxlive.com/xsts/authorize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      Properties: {
        SandboxId: 'RETAIL',
        UserTokens: [xblData.Token]
      },
      RelyingParty: 'rp://api.minecraftservices.com/',
      TokenType: 'JWT'
    })
  });
  if (!xstsRes.ok) {
    const errJson = await xstsRes.json().catch(() => ({}));
    if (errJson.XErr === 2148916233) {
      throw new Error('Bu Microsoft hesabına bağlı bir Xbox profili bulunamadı.');
    }
    if (errJson.XErr === 2148916238) {
      throw new Error('Reşit olmayan hesaplar için ebeveyn (Xbox Aile) izni gereklidir.');
    }
    throw new Error(`XSTS doğrulaması başarısız oldu (HTTP ${xstsRes.status})`);
  }
  const xstsData = await xstsRes.json();

  // 4) Minecraft Services Login
  const mcLoginRes = await fetch('https://api.minecraftservices.com/authentication/login_with_xbox', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      identityToken: `XBL3.0 x=${uhs};${xstsData.Token}`
    })
  });
  if (!mcLoginRes.ok) {
    throw new Error(`Minecraft oturumu açılamadı (HTTP ${mcLoginRes.status})`);
  }
  const mcLogin = await mcLoginRes.json();

  // 5) Minecraft Oyuncu Profili (Orijinal Lisans Kontrolü)
  const profileRes = await fetch('https://api.minecraftservices.com/minecraft/profile', {
    headers: { Authorization: `Bearer ${mcLogin.access_token}` }
  });
  if (!profileRes.ok) {
    throw new Error('Bu Microsoft hesabında orijinal Minecraft: Java Edition lisansı bulunamadı.');
  }
  const profile = await profileRes.json();
  if (!profile || !profile.id || !profile.name) {
    throw new Error('Minecraft oyuncu profili alınamadı.');
  }

  return {
    id: profile.id,
    uuid: profile.id,
    name: profile.name,
    type: 'microsoft',
    accessToken: mcLogin.access_token,
    refreshToken: msToken.refresh_token || paramsObj.refresh_token || '',
    expiresAt: Date.now() + (Number(mcLogin.expires_in) || 86400) * 1000 - 120000
  };
}

ipcMain.handle('auth:listAccounts', () => {
  const s = loadSettings();
  return {
    accounts: loadAccounts().map((a) => ({
      id: a.id,
      uuid: a.uuid,
      name: a.name,
      type: a.type
    })),
    authMode: s.authMode || 'offline',
    activeAccountId: s.activeAccountId || ''
  };
});

ipcMain.handle('auth:loginMicrosoft', async () => {
  return new Promise((resolve) => {
    const authWin = new BrowserWindow({
      width: 520,
      height: 660,
      parent: win || undefined,
      modal: true,
      title: 'Microsoft Hesabı ile Giriş Yap — Lumora Launcher',
      backgroundColor: '#0b0d14',
      autoHideMenuBar: true,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true
      }
    });

    let resolved = false;
    const finish = (result) => {
      if (resolved) return;
      resolved = true;
      try {
        if (!authWin.isDestroyed()) authWin.close();
      } catch {}
      resolve(result);
    };

    const handleUrl = async (urlStr) => {
      if (!urlStr || !urlStr.startsWith(MS_REDIRECT_URI)) return;
      try {
        const u = new URL(urlStr);
        const code = u.searchParams.get('code');
        const err = u.searchParams.get('error');
        if (err) {
          return finish({ ok: false, error: 'Microsoft girişi iptal edildi.' });
        }
        if (!code) return;

        const acc = await exchangeCodeOrRefreshForMcAccount({
          grant_type: 'authorization_code',
          code
        });

        const accounts = loadAccounts().filter((x) => x.id !== acc.id);
        accounts.unshift(acc);
        saveAccounts(accounts);

        const s = loadSettings();
        s.authMode = 'microsoft';
        s.activeAccountId = acc.id;
        s.username = acc.name;
        saveSettings(s);

        finish({
          ok: true,
          account: { id: acc.id, uuid: acc.uuid, name: acc.name, type: acc.type }
        });
      } catch (e) {
        finish({ ok: false, error: e.message || String(e) });
      }
    };

    authWin.webContents.on('will-redirect', (_e, url) => handleUrl(url));
    authWin.webContents.on('did-navigate', (_e, url) => handleUrl(url));
    authWin.on('closed', () => finish({ ok: false, error: 'Giriş penceresi kapatıldı.' }));
    authWin.loadURL(MS_AUTH_URL);
  });
});

ipcMain.handle('auth:selectAccount', (_e, { authMode, accountId }) => {
  const s = loadSettings();
  s.authMode = authMode === 'microsoft' ? 'microsoft' : 'offline';
  if (s.authMode === 'microsoft' && accountId) {
    const acc = loadAccounts().find((x) => x.id === accountId);
    if (acc) {
      s.activeAccountId = acc.id;
      s.username = acc.name;
    }
  }
  saveSettings(s);
  return { ok: true, settings: s };
});

ipcMain.handle('auth:removeAccount', (_e, accountId) => {
  const accounts = loadAccounts().filter((x) => x.id !== accountId);
  saveAccounts(accounts);
  const s = loadSettings();
  if (s.activeAccountId === accountId) {
    s.activeAccountId = accounts[0] ? accounts[0].id : '';
    if (!s.activeAccountId) s.authMode = 'offline';
    saveSettings(s);
  }
  return { ok: true };
});

function formatUuidWithDashes(hex32) {
  const clean = String(hex32 || '').replace(/-/g, '').toLowerCase();
  if (clean.length !== 32) return clean;
  return clean.replace(/^([0-9a-f]{8})([0-9a-f]{4})([0-9a-f]{4})([0-9a-f]{4})([0-9a-f]{12})$/, '$1-$2-$3-$4-$5');
}

function generateOfflineUuidForModel(username, preferSlim) {
  const buf = crypto.createHash('md5').update(`OfflinePlayer:${username}`).digest();
  // Standart RFC 4122 v3 UUID bitleri
  buf[6] = (buf[6] & 0x0f) | 0x30;
  buf[8] = (buf[8] & 0x3f) | 0x80;
  // Java UUID.hashCode() = int0 ^ int1 ^ int2 ^ int3; (hashCode & 1) === 1 -> Alex (slim), 0 -> Steve (classic)
  const hash = buf.readInt32BE(0) ^ buf.readInt32BE(4) ^ buf.readInt32BE(8) ^ buf.readInt32BE(12);
  const wantParity = preferSlim ? 1 : 0;
  if ((hash & 1) !== wantParity) {
    buf[15] ^= 1;
  }
  return formatUuidWithDashes(buf.toString('hex'));
}

async function getAuthorizationForLaunch(s) {
  if (s.authMode === 'microsoft') {
    const accounts = loadAccounts();
    let acc = accounts.find((x) => x.id === s.activeAccountId) || accounts[0];
    if (!acc) {
      throw new Error('Kayıtlı bir Microsoft hesabı bulunamadı. Lütfen önce Microsoft ile giriş yapın veya Çevrimdışı moda geçin.');
    }
    if (Date.now() > (acc.expiresAt || 0) && acc.refreshToken) {
      send('game:log', { level: 'debug', msg: `[Lumora]: Microsoft oturum anahtarı (${acc.name}) yenileniyor...` });
      acc = await exchangeCodeOrRefreshForMcAccount({
        grant_type: 'refresh_token',
        refresh_token: acc.refreshToken
      });
      const updated = accounts.map((x) => (x.id === acc.id ? acc : x));
      saveAccounts(updated);
    }
    return {
      access_token: acc.accessToken,
      client_token: acc.uuid,
      uuid: acc.uuid,
      name: acc.name,
      user_properties: '{}',
      meta: {
        type: 'msa',
        demo: false
      }
    };
  }

  // Çevrimdışı modda önce Mojang API'den gerçek UUID kontrol et (oyunda gerçek skin/Alex modelini gösterebilmek için)
  let resolvedUuid = null;
  try {
    const info = await Promise.race([
      lookupMojangSkinAndProfile(s.username),
      new Promise((resolve) => setTimeout(() => resolve(null), 3000))
    ]);
    if (info && info.found && info.uuid && !s.offlineSkinModelOverride) {
      resolvedUuid = formatUuidWithDashes(info.uuid);
    }
  } catch {}

  if (!resolvedUuid) {
    resolvedUuid = generateOfflineUuidForModel(s.username, s.offlineSkinModel === 'slim');
  }

  return {
    access_token: resolvedUuid,
    client_token: resolvedUuid,
    uuid: resolvedUuid,
    name: s.username,
    user_properties: '{}'
  };
}

// ---------------- Diğer Launcher'lardan Profil Göçü (Import Wizard) ----------------
function inspectExternalInstanceDir(dir, sourceName, fallbackName) {
  if (!fs.existsSync(dir)) return null;
  try {
    let name = fallbackName || path.basename(dir);
    let mcVersion = '1.21.4';
    let loader = 'vanilla';

    // 1) CurseForge: minecraftinstance.json
    const cfFile = path.join(dir, 'minecraftinstance.json');
    if (fs.existsSync(cfFile)) {
      try {
        const cf = JSON.parse(fs.readFileSync(cfFile, 'utf8'));
        if (cf.name) name = cf.name;
        if (cf.gameVersion) mcVersion = cf.gameVersion;
        const ml = JSON.stringify(cf.baseModLoader || {}).toLowerCase();
        if (ml.includes('fabric')) loader = 'fabric';
        else if (ml.includes('quilt')) loader = 'quilt';
        else if (ml.includes('neoforge')) loader = 'neoforge';
        else if (ml.includes('forge')) loader = 'forge';
      } catch {}
    }

    // 2) Prism / MultiMC: mmc-pack.json & instance.cfg
    const mmcRoot = fs.existsSync(path.join(dir, 'mmc-pack.json'))
      ? dir
      : fs.existsSync(path.join(path.dirname(dir), 'mmc-pack.json'))
      ? path.dirname(dir)
      : null;
    if (mmcRoot) {
      try {
        const mmc = JSON.parse(fs.readFileSync(path.join(mmcRoot, 'mmc-pack.json'), 'utf8'));
        for (const comp of mmc.components || []) {
          if (comp.uid === 'net.minecraft' && comp.version) mcVersion = comp.version;
          if (comp.uid === 'net.fabricmc.fabric-loader') loader = 'fabric';
          if (comp.uid === 'org.quiltmc.quilt-loader') loader = 'quilt';
          if (comp.uid === 'net.neoforged') loader = 'neoforge';
          if (comp.uid === 'net.minecraftforge') loader = 'forge';
        }
        const cfgPath = path.join(mmcRoot, 'instance.cfg');
        if (fs.existsSync(cfgPath)) {
          const cfgText = fs.readFileSync(cfgPath, 'utf8');
          const m = cfgText.match(/^name=(.+)$/m);
          if (m && m[1]) name = m[1].trim();
        }
      } catch {}
    }

    // 3) Resmi .minecraft / versions klasörü
    const versionsDir = path.join(dir, 'versions');
    if (fs.existsSync(versionsDir)) {
      try {
        const vers = fs.readdirSync(versionsDir);
        const rel = vers.find((v) => /^1\.\d+(\.\d+)?$/.test(v));
        if (rel) mcVersion = rel;
        if (vers.some((v) => /fabric/i.test(v))) loader = 'fabric';
        else if (vers.some((v) => /optifine/i.test(v))) loader = 'optifine';
        else if (vers.some((v) => /neoforge/i.test(v))) loader = 'neoforge';
        else if (vers.some((v) => /forge/i.test(v))) loader = 'forge';
      } catch {}
    }

    const modsCount = countDirFiles(path.join(dir, 'mods'), /\.jar(\.disabled)?$/i);
    const savesCount = fs.existsSync(path.join(dir, 'saves'))
      ? fs.readdirSync(path.join(dir, 'saves'), { withFileTypes: true }).filter((d) => d.isDirectory()).length
      : 0;
    const packsCount = countDirFiles(path.join(dir, 'resourcepacks'), /\.zip$/i);
    const shadersCount = countDirFiles(path.join(dir, 'shaderpacks'), /\.zip$/i);

    if (modsCount > 0 && loader === 'vanilla') loader = 'fabric';

    return {
      sourceName,
      name,
      dir,
      mcVersion,
      loader,
      modsCount,
      savesCount,
      packsCount,
      shadersCount
    };
  } catch {
    return null;
  }
}

ipcMain.handle('import:scanExternal', () => {
  const results = [];
  const appData = app.getPath('appData');
  const home = app.getPath('home');

  // 1) Resmi .minecraft
  const dotMc = path.join(appData, '.minecraft');
  if (fs.existsSync(dotMc)) {
    const info = inspectExternalInstanceDir(dotMc, 'Resmi Minecraft (.minecraft)', 'Resmi .minecraft Profilim');
    if (info) results.push(info);
  }

  // 2) CurseForge Instances
  const cfInstances = path.join(home, 'curseforge', 'minecraft', 'Instances');
  if (fs.existsSync(cfInstances)) {
    try {
      for (const d of fs.readdirSync(cfInstances, { withFileTypes: true })) {
        if (d.isDirectory()) {
          const info = inspectExternalInstanceDir(path.join(cfInstances, d.name), 'CurseForge', d.name);
          if (info) results.push(info);
        }
      }
    } catch {}
  }

  // 3) Prism Launcher & MultiMC Instances
  for (const [label, rootDir] of [
    ['Prism Launcher', path.join(appData, 'PrismLauncher', 'instances')],
    ['MultiMC', path.join(appData, 'MultiMC', 'instances')]
  ]) {
    if (fs.existsSync(rootDir)) {
      try {
        for (const d of fs.readdirSync(rootDir, { withFileTypes: true })) {
          if (!d.isDirectory() || d.name.startsWith('_')) continue;
          const mcSub = path.join(rootDir, d.name, '.minecraft');
          const minecraftSub = path.join(rootDir, d.name, 'minecraft');
          const target = fs.existsSync(mcSub) ? mcSub : fs.existsSync(minecraftSub) ? minecraftSub : null;
          if (target) {
            const info = inspectExternalInstanceDir(target, label, d.name);
            if (info) results.push(info);
          }
        }
      } catch {}
    }
  }

  // 4) Modrinth App Profiles
  for (const mrPath of [
    path.join(appData, 'ModrinthApp', 'profiles'),
    path.join(appData, 'com.modrinth.theseus', 'profiles')
  ]) {
    if (fs.existsSync(mrPath)) {
      try {
        for (const d of fs.readdirSync(mrPath, { withFileTypes: true })) {
          if (d.isDirectory()) {
            const info = inspectExternalInstanceDir(path.join(mrPath, d.name), 'Modrinth App', d.name);
            if (info) results.push(info);
          }
        }
      } catch {}
    }
  }

  return results;
});

function copyFolderRecursiveSync(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const sPath = path.join(src, entry.name);
    const dPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyFolderRecursiveSync(sPath, dPath);
    } else {
      fs.copyFileSync(sPath, dPath);
    }
  }
}

function migrateExternalDirectoryToLumora(info) {
  const list = loadInstances();
  const id = `migrated-${Date.now().toString(36)}`;
  const newInst = {
    id,
    name: String(info.name || 'İçe Aktarılan Profil').slice(0, 42),
    mcVersion: info.mcVersion || '1.21.4',
    loader: info.loader || 'fabric',
    loaderVersion: '',
    icon: info.loader || 'grass',
    ramMax: 0,
    createdAt: Date.now(),
    lastPlayed: 0,
    playTimeMs: 0
  };
  list.push(newInst);
  saveInstances(list);

  const destDir = getInstanceDir(id);
  for (const sub of ['mods', 'saves', 'shaderpacks', 'resourcepacks', 'config']) {
    const srcSub = path.join(info.dir, sub);
    if (fs.existsSync(srcSub)) {
      copyFolderRecursiveSync(srcSub, path.join(destDir, sub));
    }
  }
  for (const file of ['options.txt', 'optionsof.txt', 'servers.dat']) {
    const srcFile = path.join(info.dir, file);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, path.join(destDir, file));
    }
  }

  return enrichInstance(newInst);
}

ipcMain.handle('import:migrateFolder', async (_e, info) => {
  try {
    if (!info || !info.dir || !fs.existsSync(info.dir)) {
      throw new Error('Kaynak klasör bulunamadı.');
    }
    const inst = migrateExternalDirectoryToLumora(info);
    return { ok: true, instance: inst };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

ipcMain.handle('import:pickCustomFolder', async () => {
  const r = await dialog.showOpenDialog(win, {
    title: 'İçe Aktarılacak Minecraft / Profil Klasörünü Seçin',
    properties: ['openDirectory']
  });
  if (r.canceled || !r.filePaths[0]) return { ok: false, canceled: true };
  const chosenDir = r.filePaths[0];
  const subMc = path.join(chosenDir, '.minecraft');
  const actualDir = fs.existsSync(subMc) ? subMc : chosenDir;
  const info = inspectExternalInstanceDir(actualDir, 'Özel Klasör', path.basename(chosenDir));
  if (!info) return { ok: false, error: 'Seçilen klasör geçerli bir Minecraft klasörü değil.' };
  const inst = migrateExternalDirectoryToLumora(info);
  return { ok: true, instance: inst };
});

// ---------------- Gelişmiş Akıllı Çökme Analizcisi (Smart Crash Analyzer) ----------------
function readLatestCrashOrLogFile(instanceDir, sinceMs = 0) {
  if (!instanceDir || !fs.existsSync(instanceDir)) return { text: '', hasFreshCrashReport: false };
  let extra = '';
  let hasFreshCrashReport = false;
  try {
    const crashDir = path.join(instanceDir, 'crash-reports');
    if (fs.existsSync(crashDir)) {
      const files = fs
        .readdirSync(crashDir)
        .filter((f) => f.endsWith('.txt'))
        .map((f) => ({ name: f, mtime: fs.statSync(path.join(crashDir, f)).mtimeMs }))
        .filter((f) => !sinceMs || f.mtime >= sinceMs - 2000)
        .sort((a, b) => b.mtime - a.mtime);
      if (files[0]) {
        hasFreshCrashReport = true;
        extra += '\n' + fs.readFileSync(path.join(crashDir, files[0].name), 'utf8').slice(0, 20000);
      }
    }
    const latestLog = path.join(instanceDir, 'logs', 'latest.log');
    if (fs.existsSync(latestLog)) {
      const st = fs.statSync(latestLog);
      if (!sinceMs || st.mtimeMs >= sinceMs - 2000) {
        extra += '\n' + fs.readFileSync(latestLog, 'utf8').slice(-20000);
      }
    }
  } catch {}
  return { text: extra, hasFreshCrashReport };
}

function analyzeCrashLog(logsText, code, instanceDir, sinceMs = 0) {
  // Normal çıkışta (code === 0) kesinlikle çökme analizcisi açma!
  if (code === 0) return null;

  const { text: fileExtra, hasFreshCrashReport } = readLatestCrashOrLogFile(instanceDir, sinceMs);
  const combined = `${logsText || ''}\n${fileExtra}`;

  // Oyun kullanıcı tarafından normal kapatıldıysa ("Stopping!") ve taze crash-report yoksa açma
  if (sinceMs > 0 && !hasFreshCrashReport && /\[[^\]]*(?:Render|Server) thread\/INFO\][^\n]*Stopping!|Stopping server|Sound engine shut down/i.test(combined)) {
    return null;
  }

  if (/UnsupportedClassVersionError/i.test(combined)) {
    const classVer = combined.match(/class file version (\d+)\.0/i);
    const reqJava =
      classVer && Number(classVer[1]) >= 65
        ? 'Java 21'
        : classVer && Number(classVer[1]) >= 61
        ? 'Java 17'
        : 'daha yeni bir Java';
    return {
      title: `Java Sürümü Uyumsuzluğu (${reqJava} Gerekli)`,
      detail: `Seçili Minecraft sürümü veya kurulu modlardan biri ${reqJava} gerektiriyor. Ayarlar > Java kısmını "Otomatik" moda aldığınızda Lumora uygun resmi Java sürümünü kendisi indirip kullanacaktır.`,
      suggestedAction: 'java-auto'
    };
  }
  if (/OutOfMemoryError/i.test(combined)) {
    return {
      title: 'Yetersiz Bellek (Java Heap Space / RAM Doldu)',
      detail: 'Oyuna veya mod paketine ayrılan RAM miktarı yetersiz kaldı. Ayarlar sekmesinden RAM çubuğunu 4 GB veya 6 GB seviyesine yükseltip tekrar deneyin.',
      suggestedAction: 'increase-ram'
    };
  }
  if (/optifine/i.test(combined) && /(sodium|iris)/i.test(combined)) {
    return {
      title: 'OptiFine ile Sodium / Iris Çakışması',
      detail: 'OptiFine ve Sodium/Iris aynı anda çalışamaz. Profiller sekmesinden birini devre dışı bırakıp tekrar başlatın.',
      suggestedAction: 'open-mods'
    };
  }
  if (/Incompatible mods found|Mod resolution failed|net\.fabricmc\.loader\.impl\.FormattedException|MissingModsException/i.test(combined)) {
    const missingMatch =
      combined.match(/requires ([a-z0-9_-]{3,})/i) ||
      combined.match(/Mod ID:\s*'([a-z0-9_-]+)'/i);
    const missingMod = missingMatch ? missingMatch[1] : null;
    return {
      title: missingMod ? `Eksik Kütüphane Modu: "${missingMod}"` : 'Eksik veya Uyumsuz Mod Tespit Edildi',
      detail: missingMod
        ? `Yüklü modlardan biri çalışmak için "${missingMod}" (örn. Fabric API, Cloth Config, Architectury) kütüphanesine ihtiyaç duyuyor. Mağazadan bu modu tek tıkla kurabilirsiniz.`
        : 'Profildeki bazı modlar birbiriyle veya seçili Minecraft sürümüyle uyumsuz. Profiller sekmesinden son eklediğiniz modu kapatıp tekrar deneyin.',
      missingMod
    };
  }
  if (/MixinApplyError|MixinTransformerError|spongepowered\.asm\.mixin/i.test(combined)) {
    const mixinMatch = combined.match(/from mod ([a-z0-9_-]+)/i);
    return {
      title: mixinMatch ? `"${mixinMatch[1]}" Modu Çökmeye Sebep Oldu (Mixin Hatası)` : 'Mod Enjeksiyon (Mixin) Çakışması',
      detail: mixinMatch
        ? `"${mixinMatch[1]}" modu oyun koduna müdahale ederken çakışma yaşadı. Bu modu Profiller sekmesinden güncellemeyi veya devre dışı bırakmayı deneyin.`
        : 'İki farklı mod aynı oyun özelliğini değiştirmeye çalıştığı için çakıştı. Mod Güncellemelerini Denetle butonunu kullanın.'
    };
  }
  if (/GLFW error 65542|WGL: The driver does not appear to support OpenGL/i.test(combined)) {
    return {
      title: 'Ekran Kartı Sürücüsü (OpenGL) Hatası',
      detail: 'Ekran kartı sürücünüz güncel OpenGL sürümünü başlatamadı. Ekran kartı (NVIDIA / AMD / Intel) sürücünüzü güncelleyin.'
    };
  }

  // Otomatik çıkış sonrası taramada: yalnızca gerçekten ölümcül hata veya taze crash-report varsa uyarı göster
  const hasFatal =
    hasFreshCrashReport ||
    /Exception in thread|A fatal error has been detected|Minecraft has crashed|FATAL/i.test(combined) ||
    (sinceMs > 0 && Date.now() - sinceMs < 20000);
  if (sinceMs > 0 && !hasFatal) return null;

  return {
    title: code !== undefined && code !== 0 ? `Oyun Beklenmedik Şekilde Kapandı (Kod: ${code})` : 'Log Tarama Sonucu',
    detail: 'Kritik bir bilinen mod/Java çakışması imzası bulunamadı. Detaylı satırlar için Konsol çıktısını inceleyebilirsiniz.'
  };
}

ipcMain.handle('crash:analyzeInstance', (_e, { logsText } = {}) => {
  const s = loadSettings();
  const instances = loadInstances();
  const activeInst = instances.find((x) => x.id === s.activeInstanceId) || instances[0];
  const instanceDir = getInstanceDir(activeInst ? activeInst.id : 'default-vanilla', s.gameDir);
  return (
    analyzeCrashLog(logsText || '', 1, instanceDir) || {
      title: 'Sorun Tespit Edilmedi',
      detail: 'Aktif profilin son oyun kayıtlarında (latest.log / crash-reports) bilinen bir çökme hatası bulunmadı.'
    }
  );
});

// ---------------- Oyunu başlat (İzole Profil + Mod Yükleyici + Microsoft Auth Desteği) ----------------
ipcMain.handle('game:launch', async (_e, s) => {
  if (gameRunning) return { ok: false, error: 'Oyun zaten çalışıyor.' };
  const { launchJavaOverride, ...settingsPayload } = s || {};
  const savedSettings = loadSettings();
  const mergedSettings = { ...savedSettings, ...settingsPayload };
  saveSettings(mergedSettings);

  const instances = loadInstances();
  const activeInst = instances.find((x) => x.id === mergedSettings.activeInstanceId) || instances[0];
  const mcVersion = activeInst ? activeInst.mcVersion : mergedSettings.version;
  const loader = activeInst ? activeInst.loader : 'vanilla';
  const instanceDir = getInstanceDir(activeInst ? activeInst.id : 'default-vanilla', mergedSettings.gameDir);
  const ramMax = (activeInst && activeInst.ramMax > 0) ? activeInst.ramMax : mergedSettings.ramMax;

  const m = await getManifest().catch(() => null);
  const meta = m && m.versions.find((v) => v.id === mcVersion);
  const launcher = new Client();

  let recentLogs = '';
  const launchStart = Date.now();

  try {
    gameRunning = true;
    send('game:state', 'preparing');

    // 0) Hesap Doğrulaması (Microsoft Orijinal veya Offline)
    const authPayload = await getAuthorizationForLaunch(mergedSettings);

    // 1) Java hazırla (Otomatik Java sürüm değişince dinamik çözülür, ayarlara sabitlenmez)
    const vjson = await getVersionJson(mcVersion);
    const reqMajor = (vjson.javaVersion && vjson.javaVersion.majorVersion) || 8;
    const component = (vjson.javaVersion && vjson.javaVersion.component) || 'jre-legacy';
    const isJavaCompatible = (major) => (reqMajor <= 21 ? major === reqMajor : major >= reqMajor);

    let javaExe = '';
    const instJava = activeInst && activeInst.javaPath ? String(activeInst.javaPath).trim() : '';
    const manualJava = String(launchJavaOverride || mergedSettings.javaPath || '').trim();

    if (instJava) {
      const info = await javaVersion(instJava).catch(() => ({ major: 0 }));
      if (info.major) {
        javaExe = instJava;
        send('game:log', { level: 'debug', msg: `[Lumora]: Profil özel Java kullanılıyor: Java ${info.major}` });
      }
    }
    if (!javaExe && manualJava) {
      const info = await javaVersion(manualJava).catch(() => ({ major: 0 }));
      if (info.major && isJavaCompatible(info.major)) {
        javaExe = manualJava;
      } else {
        send('game:log', {
          level: 'debug',
          msg: `[Lumora]: Seçili Java (Java ${info.major || '?'}) ${mcVersion} (Java ${reqMajor}) ile uyumsuz — otomatik olarak uyumlu Java ${reqMajor} seçiliyor.`
        });
      }
    }
    if (!javaExe) {
      const scanned = await scanAllJavaInstallations();
      const matched = scanned.find((j) => isJavaCompatible(j.major));
      if (matched) {
        javaExe = matched.path;
        send('game:log', {
          level: 'debug',
          msg: `[Lumora]: Otomatik Java seçildi: Java ${matched.major} (${matched.path})`
        });
      } else {
        javaExe = await downloadJavaRuntime(component, mergedSettings.gameDir);
      }
    }

    // 2) Önce ana (Vanilla) sürümün (.jar + .json) tam olduğundan emin ol
    await ensureBaseVanillaVersion(mcVersion, mergedSettings.gameDir);

    // 3) Mod Loader (Fabric / Quilt / Forge / OptiFine) hazırla
    const versionConfig = {
      number: mcVersion,
      type: meta ? meta.type : 'release'
    };
    const vanillaDir = path.join(mergedSettings.gameDir, 'versions', mcVersion);
    const overrides = {
      detached: false,
      gameDirectory: instanceDir,
      cwd: instanceDir,
      directory: vanillaDir,
      versionJson: path.join(vanillaDir, `${mcVersion}.json`),
      minecraftJar: path.join(vanillaDir, `${mcVersion}.jar`),
      assetIndex: mcVersion
    };

    let forgeInstallerPath = null;
    if (loader === 'fabric' || loader === 'quilt') {
      versionConfig.custom = await prepareFabricOrQuiltProfile(
        loader,
        mcVersion,
        activeInst.loaderVersion,
        mergedSettings.gameDir
      );
    } else if (loader === 'optifine') {
      versionConfig.custom = await prepareOptiFineProfile(mcVersion, mergedSettings.gameDir, javaExe);
    } else if (loader === 'neoforge') {
      versionConfig.custom = await prepareNeoForgeProfile(
        mcVersion,
        mergedSettings.gameDir,
        javaExe,
        activeInst ? activeInst.loaderVersion : ''
      );
    } else if (loader === 'forge') {
      forgeInstallerPath = await prepareForgeInstaller(mcVersion, mergedSettings.gameDir);
    }

    const profileJvmArgs = versionConfig.custom
      ? extractCustomProfileJvmArgs(versionConfig.custom, mcVersion, mergedSettings.gameDir)
      : [];
    if (profileJvmArgs.length > 0) {
      send('game:log', {
        level: 'debug',
        msg: `[Lumora]: Profil JVM argümanları yüklendi (${profileJvmArgs.length} arg)`
      });
    }
    const userCustomArgs = (mergedSettings.jvmArgs || '')
      .split(' ')
      .map((a) => a.trim())
      .filter(Boolean);

    const opts = {
      authorization: authPayload,
      root: mergedSettings.gameDir,
      version: versionConfig,
      javaPath: javaExe,
      memory: {
        max: `${ramMax}M`,
        min: `${Math.min(1024, ramMax)}M`
      },
      window: mergedSettings.fullscreen
        ? { fullscreen: true }
        : { width: Number(mergedSettings.width) || 1280, height: Number(mergedSettings.height) || 720 },
      customArgs: [...profileJvmArgs, ...userCustomArgs],
      overrides
    };
    if (forgeInstallerPath) opts.forge = forgeInstallerPath;

    // Doğrudan sunucuya veya dünyaya bağlanma (QuickPlay - 1.20+ ve Legacy desteği)
    if (s.quickPlayServer) {
      const minor = parseInt(String(mcVersion).split('.')[1], 10);
      const isModern = String(mcVersion).startsWith('26.') || minor >= 20;
      opts.quickPlay = {
        type: isModern ? 'multiplayer' : 'legacy',
        identifier: s.quickPlayServer
      };
    } else if (s.quickPlayWorld) {
      opts.quickPlay = {
        type: 'singleplayer',
        identifier: s.quickPlayWorld
      };
    }

    const modsCount = countDirFiles(path.join(instanceDir, 'mods'), /\.jar$/i);
    if (mergedSettings.autoLumoraClientUi !== false && activeInst) {
      try {
        await ensureLumoraClientUiForLaunch(activeInst, instanceDir, {
          theme: mergedSettings.theme || 'aurora',
          neon: !!mergedSettings.neonEffectsEnabled
        });
      } catch (uiErr) {
        send('game:log', {
          level: 'debug',
          msg: `[Lumora Client UI]: Otomatik kurulum atlandı (${uiErr.message})`
        });
      }
    }

    setDiscordActivity({
      details: `${activeInst ? activeInst.name : 'Minecraft'} (${loader.toUpperCase()} ${mcVersion})`,
      state: s.quickPlayServer
        ? `Sunucu: ${s.quickPlayServer}`
        : modsCount > 0
        ? `${modsCount} Mod ile oynuyor`
        : 'Oyunda',
      startTimestamp: launchStart
    });

    launcher.on('debug', (msg) => {
      const str = redactSecrets(msg);
      recentLogs += str + '\n';
      send('game:log', { level: 'debug', msg: str });
    });
    launcher.on('data', (msg) => {
      const str = redactSecrets(msg);
      recentLogs += str + '\n';
      if (recentLogs.length > 40000) recentLogs = recentLogs.slice(-30000);
      send('game:log', { level: 'game', msg: str });
    });
    launcher.on('progress', (p) => send('game:progress', p));
    launcher.on('download-status', (d) => send('game:download', d));
    launcher.on('arguments', () => {
      send('game:state', 'running');
      if (mergedSettings.ramSaverOnLaunch) {
        ramSaverActive = true;
        setTimeout(() => {
          if (gameRunning && win && !win.isDestroyed()) {
            win.destroy();
            win = null;
          }
        }, 2000);
      } else if (mergedSettings.closeOnLaunch) {
        setTimeout(() => win && !win.isDestroyed() && win.hide(), 2500);
      }
    });
    launcher.on('close', (code) => {
      gameRunning = false;
      const wasRamSaved = ramSaverActive || !win || win.isDestroyed();
      ramSaverActive = false;
      setDiscordActivity({
        details: 'Menüde Geziyor',
        state: 'Hazır',
        startTimestamp: Date.now()
      });
      // Oynama süresini kaydet
      if (activeInst) {
        const list = loadInstances();
        const idx = list.findIndex((x) => x.id === activeInst.id);
        if (idx !== -1) {
          list[idx].lastPlayed = Date.now();
          list[idx].playTimeMs = (list[idx].playTimeMs || 0) + (Date.now() - launchStart);
          saveInstances(list);
        }
      }
      const crashInfo = analyzeCrashLog(recentLogs, code, instanceDir, launchStart);
      if (wasRamSaved) {
        const restoredWin = ensureMainWindow();
        if (restoredWin) {
          restoredWin.webContents.once('did-finish-load', () => {
            send('game:state', 'closed');
            send('game:log', { level: 'debug', msg: `Oyun kapandı (kod: ${code}) — RAM Tasarrufu penceresi yeniden açıldı.` });
            if (crashInfo) send('game:crash', crashInfo);
          });
        }
      } else {
        send('game:state', 'closed');
        send('game:log', { level: 'debug', msg: `Oyun kapandı (kod: ${code})` });
        if (win && !win.isVisible()) win.show();
        if (crashInfo) send('game:crash', crashInfo);
      }
    });

    const proc = await launcher.launch(opts);
    if (!proc) throw new Error('Oyun başlatılamadı. Konsolu kontrol et.');
    return { ok: true };
  } catch (err) {
    gameRunning = false;
    send('game:state', 'closed');
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------- Log Paylaşımı (mclo.gs) ----------------
ipcMain.handle('logs:share', async (_e, { consoleText } = {}) => {
  try {
    const s = loadSettings();
    const instances = loadInstances();
    const activeInst = instances.find((x) => x.id === s.activeInstanceId) || instances[0];
    const instanceDir = getInstanceDir(activeInst ? activeInst.id : 'default-vanilla', s.gameDir);
    const latestLog = path.join(instanceDir, 'logs', 'latest.log');

    let content = '';
    if (fs.existsSync(latestLog)) content = fs.readFileSync(latestLog, 'utf8');
    if (!content.trim()) content = String(consoleText || '');
    if (!content.trim()) return { ok: false, error: 'Paylaşılacak log bulunamadı. Önce oyunu bir kez başlatın.' };

    // mclo.gs sınırı: 25.000 satır / 10 MB -> son satırları gönder
    const lines = redactSecrets(content).split(/\r?\n/);
    const trimmed = lines.slice(-25000).join('\n').slice(-9 * 1024 * 1024);

    const res = await fetch('https://api.mclo.gs/1/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': USER_AGENT },
      body: new URLSearchParams({ content: trimmed }).toString()
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success || !data.url) {
      return { ok: false, error: data.error || `mclo.gs yükleme hatası (HTTP ${res.status})` };
    }
    clipboard.writeText(data.url);
    return { ok: true, url: data.url };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------- Uygulama İçi Config & options.txt Düzenleyici ----------------
const CONFIG_EXT_RE = /\.(json|toml|properties|cfg|yml|yaml|txt|ini)$/i;

function resolveSafeInstancePath(instDir, relPath) {
  const root = path.resolve(instDir);
  const fullPath = path.resolve(root, String(relPath || ''));
  if (!fullPath.startsWith(root + path.sep)) {
    throw new Error('Geçersiz veya izin verilmeyen dosya yolu.');
  }
  return fullPath;
}

ipcMain.handle('config:list', (_e, { instanceId }) => {
  const instDir = getInstanceDir(instanceId);
  const files = [];

  for (const rootFile of ['options.txt', 'optionsof.txt']) {
    const p = path.join(instDir, rootFile);
    if (fs.existsSync(p)) {
      try {
        const st = fs.statSync(p);
        if (st.isFile()) {
          files.push({
            relPath: rootFile,
            name: rootFile,
            size: st.size,
            mtime: st.mtimeMs
          });
        }
      } catch {}
    }
  }

  const configDir = path.join(instDir, 'config');
  if (fs.existsSync(configDir)) {
    const walk = (dir, depth) => {
      if (depth > 2) return;
      let entries = [];
      try {
        entries = fs.readdirSync(dir, { withFileTypes: true });
      } catch {
        return;
      }
      for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) {
          walk(full, depth + 1);
        } else if (e.isFile() && CONFIG_EXT_RE.test(e.name)) {
          try {
            const st = fs.statSync(full);
            const relPath = path.relative(instDir, full).replace(/\\/g, '/');
            files.push({
              relPath,
              name: e.name,
              size: st.size,
              mtime: st.mtimeMs
            });
          } catch {}
        }
      }
    };
    walk(configDir, 0);
  }

  files.sort((a, b) => a.relPath.localeCompare(b.relPath));
  return files;
});

ipcMain.handle('config:read', (_e, { instanceId, relPath }) => {
  try {
    const instDir = getInstanceDir(instanceId);
    const fullPath = resolveSafeInstancePath(instDir, relPath);
    if (!fs.existsSync(fullPath)) {
      return { ok: false, error: 'Dosya bulunamadı.' };
    }
    const st = fs.statSync(fullPath);
    if (!st.isFile()) {
      return { ok: false, error: 'Seçilen yol bir dosya değil.' };
    }
    if (st.size > 512 * 1024) {
      return { ok: false, error: 'Dosya çok büyük (maksimum 512 KB düzenlenebilir).' };
    }
    const content = fs.readFileSync(fullPath, 'utf8');
    return { ok: true, content };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

ipcMain.handle('config:save', (_e, { instanceId, relPath, content }) => {
  try {
    const instDir = getInstanceDir(instanceId);
    const fullPath = resolveSafeInstancePath(instDir, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, String(content ?? ''), 'utf8');
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------- Skin Stüdyosu (Resmi Mojang Skin Çözücü, PNG İndirme & Microsoft Hesabına Yükleme) ----------------
const skinLookupCache = new Map();

function detectSlimFromSkinPng(pngBuffer) {
  try {
    const img = nativeImage.createFromBuffer(pngBuffer);
    const { width, height } = img.getSize();
    if (width >= 64 && height >= width) {
      const bmp = img.toBitmap();
      const px = Math.floor((54 / 64) * width);
      const py = Math.floor((20 / 64) * height);
      const idx = (py * width + px) * 4 + 3;
      if (idx < bmp.length && bmp[idx] === 0) return 'slim';
    }
  } catch {}
  return 'classic';
}

async function fetchImageAsPngBuffer(url) {
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) return null;
  const ct = res.headers.get('content-type') || '';
  if (ct && !ct.includes('image') && !ct.includes('octet-stream')) return null;
  return Buffer.from(await res.arrayBuffer());
}

async function lookupMojangSkinAndProfile(username, { forceRefresh = false } = {}) {
  const cleanName = String(username || '').trim();
  if (!cleanName || !/^[A-Za-z0-9_]{1,16}$/.test(cleanName)) {
    return { ok: true, found: false, name: cleanName || 'Steve', model: 'classic', skinDataUrl: null, capeDataUrl: null };
  }

  const cacheKey = cleanName.toLowerCase();
  const cached = skinLookupCache.get(cacheKey);
  if (!forceRefresh && cached && Date.now() - cached.ts < 5 * 60 * 1000) {
    return cached.data;
  }

  let found = false;
  let uuid = null;
  let canonicalName = cleanName;
  let model = 'classic';
  let skinDataUrl = null;
  let capeDataUrl = null;

  try {
    const profRes = await fetch(`https://api.mojang.com/users/profiles/minecraft/${encodeURIComponent(cleanName)}`, {
      headers: { 'User-Agent': USER_AGENT },
      signal: AbortSignal.timeout(5000)
    });
    if (profRes.ok) {
      const prof = await profRes.json();
      if (prof && prof.id) {
        found = true;
        uuid = prof.id;
        canonicalName = prof.name || cleanName;
        const sessRes = await fetch(`https://sessionserver.mojang.com/session/minecraft/profile/${uuid}`, {
          headers: { 'User-Agent': USER_AGENT },
          signal: AbortSignal.timeout(5000)
        });
        if (sessRes.ok) {
          const sess = await sessRes.json();
          const texProp = Array.isArray(sess.properties) ? sess.properties.find((p) => p.name === 'textures') : null;
          if (texProp && texProp.value) {
            const decoded = JSON.parse(Buffer.from(texProp.value, 'base64').toString('utf8'));
            const skinTex = decoded?.textures?.SKIN;
            if (skinTex && skinTex.url) {
              model = skinTex.metadata?.model === 'slim' ? 'slim' : 'classic';
              const pngBuf = await fetchImageAsPngBuffer(skinTex.url);
              if (pngBuf) {
                skinDataUrl = `data:image/png;base64,${pngBuf.toString('base64')}`;
                if (!skinTex.metadata?.model) {
                  model = detectSlimFromSkinPng(pngBuf);
                }
              }
            }
            const capeTex = decoded?.textures?.CAPE;
            if (capeTex && capeTex.url) {
              const capeBuf = await fetchImageAsPngBuffer(capeTex.url);
              if (capeBuf) capeDataUrl = `data:image/png;base64,${capeBuf.toString('base64')}`;
            }
          }
        }
      }
    }
  } catch {}

  // Yedek kaynak (Mojang API erişilemezse veya isim Mojang'da kayıtlı değilse)
  if (!skinDataUrl) {
    for (const fallbackUrl of [
      `https://mc-heads.net/skin/${encodeURIComponent(cleanName)}`,
      `https://minotar.net/skin/${encodeURIComponent(cleanName)}`
    ]) {
      try {
        const pngBuf = await fetchImageAsPngBuffer(fallbackUrl);
        if (pngBuf && pngBuf.length > 100) {
          skinDataUrl = `data:image/png;base64,${pngBuf.toString('base64')}`;
          model = detectSlimFromSkinPng(pngBuf);
          break;
        }
      } catch {}
    }
  }

  const data = {
    ok: true,
    found,
    uuid,
    name: canonicalName,
    model,
    skinDataUrl,
    capeDataUrl
  };
  if (found && skinDataUrl) {
    skinLookupCache.set(cacheKey, { ts: Date.now(), data });
  }
  return data;
}

ipcMain.handle('skin:lookup', async (_e, { username, forceRefresh = false } = {}) => {
  try {
    return await lookupMojangSkinAndProfile(username, { forceRefresh });
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

ipcMain.handle('skin:pickLocalPng', async (_e, { model } = {}) => {
  try {
    const r = await dialog.showOpenDialog(win, {
      title: 'Özel Yerel Skin (.png) Dosyasını Seç',
      filters: [{ name: 'Minecraft Skin (PNG)', extensions: ['png'] }],
      properties: ['openFile']
    });
    if (r.canceled || !r.filePaths[0]) return { ok: false, canceled: true };

    const buf = fs.readFileSync(r.filePaths[0]);
    const img = nativeImage.createFromBuffer(buf);
    const { width, height } = img.getSize();
    if (width < 64 || height < 32) {
      return { ok: false, error: 'Geçersiz skin dosyası (en az 64x32 piksel PNG olmalıdır).' };
    }

    const detectedModel = model === 'slim' || model === 'classic' ? model : detectSlimFromSkinPng(buf);
    const dest = path.join(app.getPath('userData'), 'custom-skin.png');
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, buf);

    const skinDataUrl = `data:image/png;base64,${buf.toString('base64')}`;
    const s = loadSettings();
    saveSettings({
      ...s,
      customSkinDataUrl: skinDataUrl,
      offlineSkinModel: detectedModel
    });

    return { ok: true, skinDataUrl, model: detectedModel };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

ipcMain.handle('skin:clearLocalPng', () => {
  const s = loadSettings();
  saveSettings({ ...s, customSkinDataUrl: '' });
  const customFile = path.join(app.getPath('userData'), 'custom-skin.png');
  try {
    if (fs.existsSync(customFile)) fs.unlinkSync(customFile);
  } catch {}
  return { ok: true };
});

ipcMain.handle('skin:downloadPng', async (_e, { username } = {}) => {
  const cleanName = String(username || 'Steve').trim() || 'Steve';
  const saveRes = await dialog.showSaveDialog(win, {
    title: 'Skin (.png) Kaydet',
    defaultPath: `${cleanName.replace(/[^a-zA-Z0-9_-]/g, '_')}-skin.png`,
    filters: [{ name: 'PNG Görseli', extensions: ['png'] }]
  });
  if (saveRes.canceled || !saveRes.filePath) return { ok: false, canceled: true };

  try {
    const lookedUp = await lookupMojangSkinAndProfile(cleanName, { forceRefresh: true });
    if (lookedUp && lookedUp.skinDataUrl && lookedUp.skinDataUrl.includes(',')) {
      const b64 = lookedUp.skinDataUrl.split(',')[1];
      fs.writeFileSync(saveRes.filePath, Buffer.from(b64, 'base64'));
      return { ok: true, filePath: saveRes.filePath };
    }
    const res = await fetch(`https://mc-heads.net/download/${encodeURIComponent(cleanName)}`, {
      headers: { 'User-Agent': USER_AGENT }
    });
    if (!res.ok) throw new Error(`Skin indirilemedi (HTTP ${res.status})`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(saveRes.filePath, buf);
    return { ok: true, filePath: saveRes.filePath };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

ipcMain.handle('skin:uploadMicrosoft', async (_e, { variant } = {}) => {
  try {
    const s = loadSettings();
    const accounts = loadAccounts();
    let acc = accounts.find((x) => x.id === s.activeAccountId) || accounts[0];
    if (!acc) {
      return {
        ok: false,
        error: 'Skin yüklemek için önce bir Microsoft (Orijinal) hesabı ile giriş yapmalısınız.'
      };
    }

    const pickRes = await dialog.showOpenDialog(win, {
      title: 'Yüklenecek Skin (.png) Dosyasını Seç',
      filters: [{ name: 'Minecraft Skin (64x64 PNG)', extensions: ['png'] }],
      properties: ['openFile']
    });
    if (pickRes.canceled || !pickRes.filePaths[0]) return { ok: false, canceled: true };

    if (Date.now() > (acc.expiresAt || 0) && acc.refreshToken) {
      acc = await exchangeCodeOrRefreshForMcAccount({
        grant_type: 'refresh_token',
        refresh_token: acc.refreshToken
      });
      saveAccounts(accounts.map((x) => (x.id === acc.id ? acc : x)));
    }

    const fileBuf = fs.readFileSync(pickRes.filePaths[0]);
    const form = new FormData();
    form.append('variant', variant === 'slim' ? 'slim' : 'classic');
    form.append('file', new Blob([fileBuf], { type: 'image/png' }), 'skin.png');

    const uploadRes = await fetch('https://api.minecraftservices.com/minecraft/profile/skins', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${acc.accessToken}`
      },
      body: form
    });
    if (!uploadRes.ok) {
      const errText = await uploadRes.text().catch(() => '');
      throw new Error(`Skin yüklenemedi (HTTP ${uploadRes.status})${errText ? ': ' + errText.slice(0, 120) : ''}`);
    }
    skinLookupCache.delete(acc.name.toLowerCase());
    return { ok: true, accountName: acc.name };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------- Sürükle-Bırak Akıllı İçerik Kurulumu (.jar / .zip / .mrpack) ----------------
ipcMain.handle('instance:installDroppedFiles', async (_e, { instanceId, filePaths }) => {
  try {
    if (!Array.isArray(filePaths) || filePaths.length === 0) {
      return { ok: false, error: 'Kurulacak dosya bulunamadı.' };
    }
    const instDir = getInstanceDir(instanceId || 'default-vanilla');
    fs.mkdirSync(path.join(instDir, 'mods'), { recursive: true });
    fs.mkdirSync(path.join(instDir, 'resourcepacks'), { recursive: true });
    fs.mkdirSync(path.join(instDir, 'shaderpacks'), { recursive: true });

    const meta = loadModMetaFile(instDir);
    let metaChanged = false;
    const installed = [];
    const skipped = [];
    let newInstanceId = null;

    for (const rawPath of filePaths) {
      if (!rawPath || typeof rawPath !== 'string') continue;
      const fp = path.resolve(rawPath);
      if (!fs.existsSync(fp)) {
        skipped.push(path.basename(fp));
        continue;
      }
      let st;
      try {
        st = fs.statSync(fp);
      } catch {
        skipped.push(path.basename(fp));
        continue;
      }
      if (!st.isFile()) {
        skipped.push(path.basename(fp));
        continue;
      }

      const ext = path.extname(fp).toLowerCase();
      const baseName = path.basename(fp);

      if (ext === '.mrpack') {
        const inst = await installMrpackArchive(fp);
        newInstanceId = inst.id;
        installed.push({ file: baseName, kind: 'mrpack', instance: inst });
      } else if (ext === '.jar') {
        const dest = path.join(instDir, 'mods', baseName);
        fs.copyFileSync(fp, dest);
        meta[baseName] = {
          title: baseName.replace(/\.jar$/i, ''),
          versionNumber: '',
          installedAt: Date.now()
        };
        metaChanged = true;
        installed.push({ file: baseName, kind: 'mod' });
      } else if (ext === '.zip') {
        let isCfModpack = false;
        let isShader = false;
        try {
          const zip = new AdmZip(fp);
          const cfManifest = zip.getEntry('manifest.json');
          if (cfManifest) {
            const parsed = JSON.parse(zip.readAsText(cfManifest));
            if (parsed && parsed.minecraft && Array.isArray(parsed.files)) {
              isCfModpack = true;
            }
          }
          if (!isCfModpack) {
            const entries = zip.getEntries();
            isShader = entries.some((e) => {
              const norm = String(e.entryName || '').replace(/\\/g, '/').toLowerCase();
              return norm.startsWith('shaders/') || norm.includes('/shaders/');
            });
          }
        } catch {
          isShader = /shader/i.test(baseName);
        }

        if (isCfModpack) {
          const cfRes = await installCurseForgeArchive(fp);
          newInstanceId = cfRes.instance.id;
          installed.push({
            file: baseName,
            kind: 'curseforge',
            instance: cfRes.instance,
            downloadedCount: cfRes.downloadedCount,
            totalFiles: cfRes.totalFiles,
            manualDownloads: cfRes.manualDownloads || []
          });
        } else {
          const folder = isShader ? 'shaderpacks' : 'resourcepacks';
          const kind = isShader ? 'shader' : 'resourcepack';
          fs.copyFileSync(fp, path.join(instDir, folder, baseName));
          meta[baseName] = {
            title: baseName.replace(/\.zip$/i, ''),
            versionNumber: '',
            installedAt: Date.now()
          };
          metaChanged = true;
          installed.push({ file: baseName, kind });
        }
      } else {
        skipped.push(baseName);
      }
    }

    if (metaChanged) {
      saveModMetaFile(instDir, meta);
    }

    return { ok: true, installed, skipped, newInstanceId };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------- İndirici Önbelleği Temizleyici ----------------
function calcDirSize(dirPath) {
  let total = 0;
  if (!fs.existsSync(dirPath)) return 0;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    try {
      if (entry.isDirectory()) total += calcDirSize(full);
      else if (entry.isFile()) total += fs.statSync(full).size;
    } catch {
      // okunamayan dosyayı yoksay
    }
  }
  return total;
}

ipcMain.handle('cache:clear', () => {
  try {
    const s = loadSettings();
    const dirs = [
      path.join(s.gameDir, 'forge-installers'),
      path.join(s.gameDir, 'optifine-installers')
    ];
    let freedBytes = 0;
    for (const dir of dirs) {
      if (!fs.existsSync(dir)) continue;
      freedBytes += calcDirSize(dir);
      try {
        fs.rmSync(dir, { recursive: true, force: true });
      } catch {
        // meşgul dosya varsa yoksay
      }
    }
    return {
      ok: true,
      freedBytes,
      freedMb: Number((freedBytes / 1024 / 1024).toFixed(2))
    };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------- Ekran Görüntüsü Panoya Kopyalama ----------------
ipcMain.handle('screenshots:copy', (_e, { instanceId, fileName }) => {
  try {
    const safeName = path.basename(String(fileName || ''));
    if (!safeName) return { ok: false, error: 'Geçersiz dosya adı.' };
    const fp = path.join(getInstanceDir(instanceId || 'default-vanilla'), 'screenshots', safeName);
    if (!fs.existsSync(fp)) return { ok: false, error: 'Ekran görüntüsü bulunamadı.' };
    const img = nativeImage.createFromPath(fp);
    if (img.isEmpty()) return { ok: false, error: 'Görsel okunamadı.' };
    clipboard.writeImage(img);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------- Oyun Öncesi Mod & Bağımlılık Doktoru ----------------
function stripTomlComment(line) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle && line[i - 1] !== '\\') inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble) return line.slice(0, i);
  }
  return line;
}

function parseTomlKV(line) {
  const clean = stripTomlComment(line).trim();
  if (!clean) return null;
  const eq = clean.indexOf('=');
  if (eq === -1) return null;
  const key = clean.slice(0, eq).trim();
  let val = clean.slice(eq + 1).trim();
  if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
    val = val.slice(1, -1);
  }
  return { key, val };
}

function parseForgeToml(tomlText) {
  const modIds = [];
  let displayName = '';
  const requiredDeps = [];

  const lines = String(tomlText || '').split(/\r?\n/);
  let section = '';
  let curMod = null;
  let curDep = null;

  const flushCurMod = () => {
    if (curMod && curMod.modId) {
      modIds.push(curMod.modId.toLowerCase());
      if (!displayName && curMod.displayName) displayName = curMod.displayName;
    }
    curMod = null;
  };
  const flushCurDep = () => {
    if (curDep && curDep.modId) {
      const side = String(curDep.side || 'BOTH').toUpperCase();
      if (side !== 'SERVER') {
        const hasType = curDep.type !== undefined;
        const hasMandatory = curDep.mandatory !== undefined;
        const isReq = hasType
          ? curDep.type.toLowerCase() === 'required'
          : hasMandatory
          ? curDep.mandatory === 'true'
          : true;
        if (isReq) {
          requiredDeps.push({
            modId: curDep.modId.trim(),
            versionRange: curDep.versionRange || ''
          });
        }
      }
    }
    curDep = null;
  };

  for (const rawLine of lines) {
    const line = stripTomlComment(rawLine).trim();
    if (!line) continue;

    if (line.startsWith('[[')) {
      flushCurMod();
      flushCurDep();
      const m = line.match(/^\[\[([^\]]+)\]\]/);
      section = m ? m[1].trim().toLowerCase() : '';
      if (section === 'mods') curMod = {};
      else if (section.startsWith('dependencies.')) curDep = {};
      continue;
    }
    if (line.startsWith('[')) {
      flushCurMod();
      flushCurDep();
      const m = line.match(/^\[([^\]]+)\]/);
      section = m ? m[1].trim().toLowerCase() : '';
      continue;
    }

    const kv = parseTomlKV(line);
    if (!kv) continue;
    if (section === 'mods' && curMod) {
      if (kv.key === 'modId') curMod.modId = kv.val.trim();
      else if (kv.key === 'displayName') curMod.displayName = kv.val.trim();
    } else if (section.startsWith('dependencies.') && curDep) {
      curDep[kv.key] = kv.val;
    }
  }
  flushCurMod();
  flushCurDep();

  return { modIds, displayName, requiredDeps };
}

function addNestedJarIds(entryName, registerIdFn) {
  const base = path.basename(entryName, '.jar').toLowerCase();
  if (!base) return;
  const clean = base.replace(/[-_](?:mc\d[\w.+]*|v?\d+\.\d+[\w.+-]*)$/i, '');
  if (clean) registerIdFn(clean);
  if (clean.includes('-')) {
    const parts = clean.split('-');
    for (let i = 1; i <= parts.length; i++) {
      const prefix = parts.slice(0, i).join('-');
      if (prefix.length >= 3) registerIdFn(prefix);
    }
  }
}

function collectNestedModIdsFromZip(zip, registerIdFn, depth = 0) {
  if (depth > 2) return;
  // JarJar metadata.json içindeki embedded mod/artifact id'lerini de ekle
  const jjMeta = zip.getEntry('META-INF/jarjar/metadata.json');
  if (jjMeta) {
    try {
      const jjm = JSON.parse(zip.readAsText(jjMeta).replace(/^\uFEFF/, ''));
      if (Array.isArray(jjm.jars)) {
        for (const item of jjm.jars) {
          const art = item && item.identifier && item.identifier.artifact;
          if (art) registerIdFn(String(art));
        }
      }
    } catch {}
  }

  for (const ze of zip.getEntries()) {
    const en = String(ze.entryName || '').replace(/\\/g, '/');
    if (!(en.startsWith('META-INF/jars/') || en.startsWith('META-INF/jarjar/')) || !en.endsWith('.jar')) continue;
    addNestedJarIds(en, registerIdFn);
    try {
      const innerZip = new AdmZip(ze.getData());
      const fEntry = innerZip.getEntry('fabric.mod.json') || innerZip.getEntry('quilt.mod.json');
      if (fEntry) {
        const fj = JSON.parse(innerZip.readAsText(fEntry).replace(/^\uFEFF/, ''));
        const fRoot = fj.quilt_loader || fj;
        if (fRoot.id || fj.id) registerIdFn(String(fRoot.id || fj.id));
        if (Array.isArray(fj.provides)) {
          for (const p of fj.provides) if (p) registerIdFn(String(p));
        } else if (fj.provides && typeof fj.provides === 'object') {
          for (const p of Object.keys(fj.provides)) if (p) registerIdFn(p);
        }
      }
      const tEntry = innerZip.getEntry('META-INF/neoforge.mods.toml') || innerZip.getEntry('META-INF/mods.toml');
      if (tEntry) {
        const parsed = parseForgeToml(innerZip.readAsText(tEntry));
        for (const mid of parsed.modIds) registerIdFn(mid);
      }
      collectNestedModIdsFromZip(innerZip, registerIdFn, depth + 1);
    } catch {}
  }
}

ipcMain.handle('mods:doctor', (_e, { instanceId }) => {
  try {
    const inst = loadInstances().find((x) => x.id === instanceId);
    if (!inst) return { ok: false, error: 'Profil bulunamadı.' };

    const modsDir = path.join(getInstanceDir(inst.id), 'mods');
    if (!fs.existsSync(modsDir)) return { ok: true, modsScanned: 0, issues: [] };

    const jarFiles = fs
      .readdirSync(modsDir, { withFileTypes: true })
      .filter((e) => e.isFile() && /\.jar$/i.test(e.name))
      .map((e) => e.name);

    const installedIds = new Set();
    const installedNormIds = new Set();
    let hasFabricApi = false;
    let hasSinytraConnector = false;

    const registerInstalledId = (rawId) => {
      const id = String(rawId || '').toLowerCase().trim();
      if (!id) return;
      installedIds.add(id);
      installedNormIds.add(id.replace(/[-_]/g, ''));
      if (
        id === 'fabric-api' ||
        id === 'fabric' ||
        id === 'quilted_fabric_api' ||
        id === 'qsl' ||
        id === 'forgified_fabric_api' ||
        id === 'ffapi'
      ) {
        hasFabricApi = true;
      }
      if (id === 'connector' || id === 'sinytra_connector') {
        hasSinytraConnector = true;
      }
    };

    for (const builtin of [
      'minecraft',
      'java',
      'fabricloader',
      'quilt_loader',
      'quilt_base',
      'forge',
      'neoforge',
      'fml',
      'javafml',
      'lowcodefml',
      'mclanguage',
      'mixinextras',
      'com_llamalad7_mixinextras',
      'fabric-api-base'
    ]) {
      registerInstalledId(builtin);
    }

    const parsedMods = [];

    for (const fileName of jarFiles) {
      const fullPath = path.join(modsDir, fileName);
      try {
        const zip = new AdmZip(fullPath);
        const fabricEntry = zip.getEntry('fabric.mod.json') || zip.getEntry('quilt.mod.json');
        const tomlEntry = zip.getEntry('META-INF/neoforge.mods.toml') || zip.getEntry('META-INF/mods.toml');
        const hasFabricDesc = Boolean(fabricEntry);
        const hasForgeDesc = Boolean(tomlEntry);

        // Hem Fabric/Quilt hem NeoForge/Forge deskriptörü varsa profil yükleyicisine göre doğru olanı oku
        const preferForge = inst.loader === 'forge' || inst.loader === 'neoforge';
        if (hasForgeDesc && (preferForge || !hasFabricDesc)) {
          const parsed = parseForgeToml(zip.readAsText(tomlEntry));
          const primaryId = parsed.modIds[0] || '';
          const modName = parsed.displayName || primaryId || fileName;
          for (const mid of parsed.modIds) registerInstalledId(mid);
          if (Array.isArray(parsed.requiredDeps)) {
            collectNestedModIdsFromZip(zip, registerInstalledId, 0);
          }
          parsedMods.push({
            fileName,
            modId: primaryId,
            modName,
            loaderType: 'forge',
            hasFabricDesc,
            hasForgeDesc,
            forgeDeps: parsed.requiredDeps
          });
          continue;
        }

        if (hasFabricDesc) {
          let rawText = zip.readAsText(fabricEntry).replace(/^\uFEFF/, '');
          const json = JSON.parse(rawText);
          const root = json.quilt_loader || json;
          const id = String(root.id || json.id || '').toLowerCase().trim();
          const modName = String((root.metadata && root.metadata.name) || json.name || id || fileName);
          registerInstalledId(id);

          if (Array.isArray(json.provides)) {
            for (const p of json.provides) registerInstalledId(p);
          } else if (json.provides && typeof json.provides === 'object') {
            for (const p of Object.keys(json.provides)) registerInstalledId(p);
          }
          if (Array.isArray(json.jars)) {
            for (const j of json.jars) {
              if (j && j.file) addNestedJarIds(j.file, registerInstalledId);
            }
          }
          collectNestedModIdsFromZip(zip, registerInstalledId, 0);

          const depends = root.depends || json.depends || {};
          parsedMods.push({
            fileName,
            modId: id,
            modName,
            loaderType: 'fabric',
            hasFabricDesc,
            hasForgeDesc,
            depends
          });
        } else {
          // Language-loader veya kütüphane JAR'ları (Sinytra Connector, Kotlin for Forge vb.)
          collectNestedModIdsFromZip(zip, registerInstalledId, 0);
          addNestedJarIds(fileName, registerInstalledId);
          parsedMods.push({
            fileName,
            modId: '',
            modName: fileName,
            loaderType: 'library',
            hasFabricDesc: false,
            hasForgeDesc: false
          });
        }
      } catch {
        // Bozuk veya standart dışı JAR dosyalarını yoksay
      }
    }

    const ALIAS_GROUPS = [
      ['cloth-config', 'cloth_config', 'cloth-config2'],
      ['curios', 'curios_api'],
      ['geckolib', 'geckolib3', 'geckolib4'],
      ['sodium', 'embeddium', 'rubidium', 'xenon'],
      ['iris', 'oculus'],
      ['kotlinforforge', 'kff', 'thedarkcolour.kotlinforforge']
    ];

    const isDepSatisfied = (depKeyRaw) => {
      const k = String(depKeyRaw || '').toLowerCase().trim();
      if (!k) return true;
      const kn = k.replace(/[-_]/g, '');
      if (installedIds.has(k) || installedNormIds.has(kn)) return true;
      if ((k === 'fabric' || k.startsWith('fabric-') || k === 'fabricloader') && hasFabricApi) return true;
      for (const grp of ALIAS_GROUPS) {
        if (grp.includes(k) && grp.some((alt) => installedIds.has(alt) || installedNormIds.has(alt.replace(/[-_]/g, '')))) {
          return true;
        }
      }
      return false;
    };

    const instMinorMatch = String(inst.mcVersion || '').match(/^(1\.\d+|2\d\.\d+)/);
    const instMinor = instMinorMatch ? instMinorMatch[1] : '';
    const issues = [];
    const seenIssues = new Set();

    for (const m of parsedMods) {
      // Çapraz yükleyici uyuşmazlığı denetimi (örn. NeoForge içine Sinytra olmadan Fabric-only mod atılması)
      if ((inst.loader === 'forge' || inst.loader === 'neoforge') && m.loaderType === 'fabric' && !m.hasForgeDesc && !hasSinytraConnector) {
        const key = `ldr:${m.fileName}`;
        if (!seenIssues.has(key)) {
          seenIssues.add(key);
          issues.push({
            type: 'mc_mismatch',
            modName: m.modName,
            fileName: m.fileName,
            depId: 'loader',
            requiredVer: 'Fabric Mod',
            currentVer: `${inst.loader} ${inst.mcVersion}`
          });
        }
        continue;
      }
      if ((inst.loader === 'fabric' || inst.loader === 'quilt') && m.loaderType === 'forge' && !m.hasFabricDesc) {
        const key = `ldr:${m.fileName}`;
        if (!seenIssues.has(key)) {
          seenIssues.add(key);
          issues.push({
            type: 'mc_mismatch',
            modName: m.modName,
            fileName: m.fileName,
            depId: 'loader',
            requiredVer: 'Forge/NeoForge Mod',
            currentVer: `${inst.loader} ${inst.mcVersion}`
          });
        }
        continue;
      }

      if (m.loaderType === 'fabric' && m.depends && typeof m.depends === 'object') {
        const entries = Array.isArray(m.depends)
          ? m.depends
              .filter((d) => !(typeof d === 'object' && d && d.optional === true))
              .map((d) => [typeof d === 'string' ? d : d && d.id, typeof d === 'object' && d ? d.versions : '*'])
          : Object.entries(m.depends);

        for (const [depKeyRaw, depVal] of entries) {
          if (!depKeyRaw) continue;
          const depKey = String(depKeyRaw).trim();
          const k = depKey.toLowerCase();
          if (k === 'java' || k === 'fabricloader' || k === 'quilt_loader' || (m.modId && k === m.modId)) continue;

          if (k === 'minecraft') {
            if (typeof depVal === 'string' && instMinor) {
              const trimVal = depVal.trim();
              if (!/[>*x]/i.test(trimVal)) {
                const explicitMatch = trimVal.match(/^[=~]?\s*(1\.\d+|2\d\.\d+)(?:\.\d+)?$/);
                if (explicitMatch && explicitMatch[1] !== instMinor) {
                  const key = `mc:${m.fileName}`;
                  if (!seenIssues.has(key)) {
                    seenIssues.add(key);
                    issues.push({
                      type: 'mc_mismatch',
                      modName: m.modName,
                      fileName: m.fileName,
                      depId: 'minecraft',
                      requiredVer: trimVal,
                      currentVer: inst.mcVersion
                    });
                  }
                }
              }
            }
            continue;
          }

          if (isDepSatisfied(depKey)) continue;
          const searchQuery = k === 'fabric' || k.startsWith('fabric-') ? 'fabric-api' : depKey;
          const key = `dep:${m.fileName}:${k}`;
          if (!seenIssues.has(key)) {
            seenIssues.add(key);
            issues.push({
              type: 'missing_dep',
              modName: m.modName,
              fileName: m.fileName,
              depId: depKey,
              searchQuery
            });
          }
        }
      } else if (m.loaderType === 'forge' && Array.isArray(m.forgeDeps)) {
        for (const depObj of m.forgeDeps) {
          const depKey = typeof depObj === 'string' ? depObj : depObj.modId;
          const k = String(depKey || '').toLowerCase().trim();
          if (!k || (m.modId && k === m.modId)) continue;
          if (k === 'minecraft') continue;
          if (isDepSatisfied(depKey)) continue;

          const key = `dep:${m.fileName}:${k}`;
          if (!seenIssues.has(key)) {
            seenIssues.add(key);
            issues.push({
              type: 'missing_dep',
              modName: m.modName,
              fileName: m.fileName,
              depId: depKey,
              searchQuery: depKey
            });
          }
        }
      }
    }

    return { ok: true, modsScanned: parsedMods.length, issues };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------- CurseForge Modpack (.zip) İçe Aktarma ----------------
async function resolveCurseForgeFileMeta(projectID, fileID) {
  const endpoints = [
    `https://api.curse.tools/v1/cf/mods/${projectID}/files/${fileID}`,
    `https://api.curseforge.com/v1/mods/${projectID}/files/${fileID}`
  ];
  for (const url of endpoints) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' } });
      if (!res.ok) continue;
      const json = await res.json();
      if (json && json.data) return json.data;
    } catch {
      // sonraki uç noktayı dene
    }
  }
  return null;
}

async function installCurseForgeArchive(zipPath, customName = '') {
  const zip = new AdmZip(zipPath);
  const manifestEntry = zip.getEntry('manifest.json');
  if (!manifestEntry) {
    throw new Error('Geçersiz CurseForge paketi (manifest.json bulunamadı).');
  }
  const manifest = JSON.parse(zip.readAsText(manifestEntry));
  if (!manifest || !manifest.minecraft) {
    throw new Error('Geçersiz CurseForge manifest.json yapısı.');
  }

  const mcVersion = String(manifest.minecraft.version || '1.20.1').trim();
  const loaders = Array.isArray(manifest.minecraft.modLoaders) ? manifest.minecraft.modLoaders : [];
  const primaryLoader = loaders.find((l) => l && l.primary) || loaders[0] || null;
  const loaderId = String((primaryLoader && primaryLoader.id) || '').toLowerCase();

  let loader = 'vanilla';
  let loaderVersion = '';
  if (loaderId.startsWith('fabric-')) {
    loader = 'fabric';
    loaderVersion = loaderId.slice('fabric-'.length);
  } else if (loaderId.startsWith('neoforge-')) {
    loader = 'neoforge';
    loaderVersion = loaderId.slice('neoforge-'.length);
  } else if (loaderId.startsWith('forge-')) {
    loader = 'forge';
    loaderVersion = loaderId.slice('forge-'.length);
  } else if (loaderId.startsWith('quilt-')) {
    loader = 'quilt';
    loaderVersion = loaderId.slice('quilt-'.length);
  }

  const packName = String(customName || manifest.name || path.basename(zipPath, '.zip') || 'CurseForge Modpack')
    .trim()
    .slice(0, 40);
  const id = 'inst-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  const inst = {
    id,
    name: packName,
    mcVersion,
    loader,
    loaderVersion,
    icon: loader === 'vanilla' ? 'fire' : loader,
    ramMax: 0,
    createdAt: Date.now(),
    lastPlayed: 0,
    playTimeMs: 0
  };

  const list = loadInstances();
  list.unshift(inst);
  saveInstances(list);

  const instDir = getInstanceDir(id);
  for (const sub of ['mods', 'resourcepacks', 'shaderpacks', 'config', 'saves', 'screenshots', 'backups']) {
    fs.mkdirSync(path.join(instDir, sub), { recursive: true });
  }

  // 1) Overrides klasörünü çıkart
  const overridesPrefix = String(manifest.overrides || 'overrides').replace(/^\/+|\/+$/g, '') + '/';
  for (const entry of zip.getEntries()) {
    if (entry.isDirectory) continue;
    const normName = String(entry.entryName || '').replace(/\\/g, '/');
    if (normName.startsWith(overridesPrefix)) {
      const rel = normName.slice(overridesPrefix.length);
      if (!rel) continue;
      const safeRel = path.normalize(rel).replace(/^(\.\.(\/|\\|$))+/, '');
      const dest = path.join(instDir, safeRel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, entry.getData());
    }
  }

  // 2) Manifest dosyalarını indir (3. parti indirmeye kapalı modları manuel listeye topla)
  const files = Array.isArray(manifest.files) ? manifest.files : [];
  const queue = [...files];
  const meta = loadModMetaFile(instDir);
  const manualDownloads = [];
  let done = 0;
  let downloadedCount = 0;

  const worker = async () => {
    while (queue.length) {
      const item = queue.shift();
      const projectID = item && item.projectID;
      const fileID = item && item.fileID;
      if (!projectID || !fileID) {
        done++;
        send('game:progress', { type: 'curseforge', task: done, total: files.length });
        continue;
      }

      const fileInfo = await resolveCurseForgeFileMeta(projectID, fileID);
      const fileName =
        (fileInfo && fileInfo.fileName && path.basename(fileInfo.fileName)) || `cf-${projectID}-${fileID}.jar`;
      const isZipPack = /\.zip$/i.test(fileName);
      const targetSub = isZipPack ? 'resourcepacks' : 'mods';
      const dest = path.join(instDir, targetSub, fileName);

      let dlUrl = (fileInfo && fileInfo.downloadUrl) || null;
      if (!dlUrl && fileInfo && fileInfo.fileName) {
        const major = Math.floor(Number(fileID) / 1000);
        const minor = Number(fileID) % 1000;
        dlUrl = `https://edge.forgecdn.net/files/${major}/${minor}/${encodeURIComponent(fileInfo.fileName)}`;
      }

      let ok = false;
      if (dlUrl) {
        try {
          await downloadFileResilient([dlUrl], dest, { timeoutMs: 25000, retries: 3 });
          ok = true;
          downloadedCount++;
          meta[fileName] = {
            title: (fileInfo && fileInfo.displayName) || fileName.replace(/\.(jar|zip)$/i, ''),
            versionNumber: '',
            installedAt: Date.now()
          };
        } catch {
          ok = false;
        }
      }

      if (!ok) {
        manualDownloads.push({
          projectID,
          fileID,
          fileName,
          displayName: (fileInfo && fileInfo.displayName) || fileName,
          pageUrl: `https://www.curseforge.com/projects/${projectID}/files/${fileID}`
        });
      }

      done++;
      send('game:progress', { type: 'curseforge', task: done, total: files.length, label: packName });
    }
  };

  await Promise.all(Array.from({ length: 12 }, worker));
  saveModMetaFile(instDir, meta);

  const s = loadSettings();
  saveSettings({ ...s, activeInstanceId: id, version: mcVersion });
  return {
    instance: enrichInstance(inst),
    totalFiles: files.length,
    downloadedCount,
    manualDownloads
  };
}

ipcMain.handle('curseforge:importFile', async () => {
  const r = await dialog.showOpenDialog(win, {
    title: 'CurseForge Modpack (.zip) Dosyası Seç',
    filters: [{ name: 'CurseForge Modpack (.zip)', extensions: ['zip'] }],
    properties: ['openFile']
  });
  if (r.canceled || !r.filePaths[0]) return { ok: false, canceled: true };
  try {
    const res = await installCurseForgeArchive(r.filePaths[0]);
    return { ok: true, ...res };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------- CurseForge Mağaza Arama & Tek Tıkla Kurulum ----------------
const CURSEFORGE_API = 'https://api.curse.tools/v1/cf';

const CF_CATEGORY_MAP = {
  mod: {
    optimization: 6814,
    utility: 5191,
    worldgen: 406,
    magic: 419,
    technology: 412,
    adventure: 422,
    decoration: 424
  },
  modpack: {
    optimization: 4481,
    utility: 5128,
    worldgen: 4476,
    magic: 4473,
    technology: 4472,
    adventure: 4475,
    decoration: 4478
  },
  shader: {
    optimization: 6555,
    magic: 6554,
    decoration: 6553
  },
  resourcepack: {
    utility: 4465,
    magic: 403,
    adventure: 402,
    decoration: 401
  }
};

function cfClassForType(projectType) {
  if (projectType === 'modpack') return 4471;
  if (projectType === 'shader') return 6552;
  if (projectType === 'resourcepack') return 12;
  return 6; // mod
}

function cfLoaderNum(loader) {
  if (loader === 'forge') return 1;
  if (loader === 'fabric') return 4;
  if (loader === 'quilt') return 5;
  if (loader === 'neoforge') return 6;
  return null;
}

function cfLoaderNameFromNum(num) {
  if (num === 1) return 'forge';
  if (num === 4) return 'fabric';
  if (num === 5) return 'quilt';
  if (num === 6) return 'neoforge';
  return '';
}

function mapCfModToHit(m, compat = 'exact') {
  const loaders = [];
  if (Array.isArray(m.latestFilesIndexes)) {
    for (const idx of m.latestFilesIndexes) {
      const name = cfLoaderNameFromNum(idx && idx.modLoader);
      if (name && !loaders.includes(name)) loaders.push(name);
    }
  }
  return {
    source: 'curseforge',
    project_id: `cf:${m.id}`,
    cfId: m.id,
    slug: m.slug || String(m.id),
    title: m.name || `Mod #${m.id}`,
    description: m.summary || '',
    categories: Array.isArray(m.categories) ? m.categories.map((c) => c && c.name).filter(Boolean).slice(0, 3) : [],
    loaders,
    downloads: m.downloadCount || 0,
    icon_url: (m.logo && (m.logo.thumbnailUrl || m.logo.url)) || '',
    author: (Array.isArray(m.authors) && m.authors[0] && m.authors[0].name) || 'CurseForge',
    websiteUrl: (m.links && m.links.websiteUrl) || `https://www.curseforge.com/projects/${m.id}`,
    compat
  };
}

async function fetchCfSearchRaw({ classId, searchFilter = '', gameVersion = '', modLoaderType = null, categoryId = null, sortField = 2, index = 0, pageSize = 36 }) {
  const params = new URLSearchParams({
    gameId: '432',
    classId: String(classId),
    sortField: String(sortField),
    sortOrder: 'desc',
    index: String(index),
    pageSize: String(Math.min(50, pageSize || 36))
  });
  if (searchFilter) params.set('searchFilter', searchFilter);
  if (gameVersion) params.set('gameVersion', gameVersion);
  if (modLoaderType) params.set('modLoaderType', String(modLoaderType));
  if (categoryId) params.set('categoryId', String(categoryId));
  const res = await fetch(`${CURSEFORGE_API}/mods/search?${params.toString()}`, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
    signal: AbortSignal.timeout(15000)
  });
  if (!res.ok) throw new Error(`CurseForge arama hatası (HTTP ${res.status})`);
  return res.json();
}

ipcMain.handle('curseforge:search', async (_e, { query, projectType, mcVersion, loader, category = '', offset = 0, limit = 36, sort = 'downloads', strictOnly = false }) => {
  const pType = projectType || 'mod';
  const classId = cfClassForType(pType);
  const effMcVer = mcVersion && mcVersion !== 'all' ? mcVersion : '';
  const effLoader = loader && loader !== 'all' ? loader : '';
  const cleanQuery = normalizeSearchQuery(query || '');
  const cfLoader = pType === 'mod' ? cfLoaderNum(effLoader) : null;
  const catMap = CF_CATEGORY_MAP[pType] || {};
  const categoryId = category && catMap[category] ? catMap[category] : null;
  const sortField = sort === 'downloads' ? 6 : sort === 'updated' ? 3 : sort === 'newest' ? 11 : 2;
  const applyStrictVer = (pType !== 'modpack' && Boolean(effMcVer)) || (pType === 'modpack' && strictOnly && Boolean(effMcVer));

  if (cleanQuery && !strictOnly && offset === 0) {
    const [strictRes, broadRes] = await Promise.all([
      fetchCfSearchRaw({
        classId,
        searchFilter: cleanQuery,
        gameVersion: applyStrictVer ? effMcVer : '',
        modLoaderType: cfLoader,
        categoryId,
        sortField,
        index: 0,
        pageSize: limit
      }).catch(() => ({ data: [] })),
      fetchCfSearchRaw({
        classId,
        searchFilter: cleanQuery,
        gameVersion: '',
        modLoaderType: null,
        categoryId,
        sortField: 2,
        index: 0,
        pageSize: limit
      }).catch(() => ({ data: [] }))
    ]);

    const sData = Array.isArray(strictRes.data) ? strictRes.data : [];
    const bData = Array.isArray(broadRes.data) ? broadRes.data : [];
    const seen = new Set();
    const merged = [];

    for (const m of sData) {
      if (!m || seen.has(m.id)) continue;
      seen.add(m.id);
      merged.push(mapCfModToHit(m, 'exact'));
    }
    let appendedOther = false;
    for (const m of bData) {
      if (!m || seen.has(m.id)) continue;
      seen.add(m.id);
      const hit = mapCfModToHit(m, 'other');
      const loaderOk = !effLoader || pType !== 'mod' || effLoader === 'vanilla' || effLoader === 'optifine' || hit.loaders.includes(effLoader) || (effLoader === 'quilt' && hit.loaders.includes('fabric'));
      const isExact = pType === 'modpack' || (!effMcVer && loaderOk);
      if (!isExact) appendedOther = true;
      hit.compat = isExact ? 'exact' : 'other';
      merged.push(hit);
    }

    if (sort !== 'newest' && sort !== 'updated') {
      merged.sort((a, b) => scoreModrinthHit(b, cleanQuery) - scoreModrinthHit(a, cleanQuery));
    }
    return {
      hits: merged.slice(0, limit),
      total_hits: Math.max((strictRes.pagination && strictRes.pagination.totalCount) || 0, (broadRes.pagination && broadRes.pagination.totalCount) || 0, merged.length),
      relaxed: appendedOther
    };
  }

  const raw = await fetchCfSearchRaw({
    classId,
    searchFilter: cleanQuery,
    gameVersion: applyStrictVer ? effMcVer : '',
    modLoaderType: cfLoader,
    categoryId,
    sortField,
    index: offset,
    pageSize: limit
  });
  const list = Array.isArray(raw.data) ? raw.data : [];
  const hits = list.map((m) => mapCfModToHit(m, 'exact'));
  if (cleanQuery && !offset && sort !== 'newest' && sort !== 'updated') {
    hits.sort((a, b) => scoreModrinthHit(b, cleanQuery) - scoreModrinthHit(a, cleanQuery));
  }
  return {
    hits,
    total_hits: (raw.pagination && raw.pagination.totalCount) || hits.length,
    relaxed: false
  };
});

async function pickCurseForgeFile(cfId, mcVersion, loader, projectType) {
  const cfLoader = projectType === 'mod' ? cfLoaderNum(loader) : null;
  const family = mcVersion ? getMinorVersionFamily(mcVersion) : [];
  const endpoints = [];
  if (mcVersion && cfLoader) {
    endpoints.push(`${CURSEFORGE_API}/mods/${cfId}/files?gameVersion=${encodeURIComponent(mcVersion)}&modLoaderType=${cfLoader}&pageSize=30`);
  }
  if (mcVersion) {
    endpoints.push(`${CURSEFORGE_API}/mods/${cfId}/files?gameVersion=${encodeURIComponent(mcVersion)}&pageSize=30`);
  }
  endpoints.push(`${CURSEFORGE_API}/mods/${cfId}/files?pageSize=40`);

  let allFiles = [];
  for (const url of endpoints) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
      if (!r.ok) continue;
      const json = await r.json();
      const arr = Array.isArray(json.data) ? json.data : [];
      if (arr.length > 0) {
        allFiles = arr;
        break;
      }
    } catch {}
  }
  if (!allFiles.length) return { matchedFile: null, compatType: 'other', loaderMismatch: false, supportedLoaders: [] };

  const supportedLoaders = [];
  for (const f of allFiles) {
    const gvs = Array.isArray(f.gameVersions) ? f.gameVersions.map((x) => String(x).toLowerCase()) : [];
    for (const l of KNOWN_MOD_LOADERS) {
      if (gvs.includes(l) && !supportedLoaders.includes(l)) supportedLoaders.push(l);
    }
  }

  const requiresStrictLoader =
    projectType === 'mod' && loader && ['fabric', 'forge', 'neoforge', 'quilt'].includes(loader.toLowerCase());
  const matchVer = (f, ver) => Array.isArray(f.gameVersions) && f.gameVersions.includes(ver);
  const matchLoader = (f) => {
    if (!requiresStrictLoader) return true;
    const gvs = Array.isArray(f.gameVersions) ? f.gameVersions.map((x) => String(x).toLowerCase()) : [];
    const target = loader.toLowerCase();
    return gvs.includes(target) || (target === 'quilt' && gvs.includes('fabric'));
  };

  let matched = mcVersion ? allFiles.find((f) => matchVer(f, mcVersion) && matchLoader(f)) : null;
  let compatType = matched ? 'exact' : 'other';
  if (!matched && family.length) {
    for (const fv of family) {
      matched = allFiles.find((f) => matchVer(f, fv) && matchLoader(f));
      if (matched) {
        compatType = 'family';
        break;
      }
    }
  }
  if (!matched) matched = allFiles.find((f) => matchLoader(f)) || null;

  if (!matched && requiresStrictLoader) {
    return {
      matchedFile: null,
      compatType: 'incompatible',
      loaderMismatch: true,
      supportedLoaders
    };
  }
  return { matchedFile: matched, compatType, loaderMismatch: false, supportedLoaders };
}

ipcMain.handle('curseforge:projectDetails', async (_e, { modId, instanceId }) => {
  try {
    const cfId = String(modId || '').replace(/^cf:/, '').trim();
    if (!cfId) return { ok: false, error: 'Geçersiz CurseForge proje kimliği.' };

    const inst = loadInstances().find((x) => x.id === instanceId) || null;
    const mcVersion = inst ? inst.mcVersion : '';
    const loader = inst ? inst.loader : '';
    const instDir = inst ? getInstanceDir(inst.id) : null;

    const pRes = await fetch(`${CURSEFORGE_API}/mods/${cfId}`, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
      signal: AbortSignal.timeout(15000)
    });
    if (!pRes.ok) throw new Error(`CurseForge proje bilgisi alınamadı (HTTP ${pRes.status})`);
    const pJson = await pRes.json();
    const m = pJson && pJson.data;
    if (!m) throw new Error('Proje bulunamadı.');

    const projectType =
      m.classId === 4471 ? 'modpack' : m.classId === 6552 ? 'shader' : m.classId === 12 ? 'resourcepack' : 'mod';

    const { matchedFile, compatType, supportedLoaders } = await pickCurseForgeFile(cfId, mcVersion, loader, projectType);

    const instHealth = instDir ? buildInstalledModIndex(instDir, loader) : { projectIds: [], normalizedKeys: [] };
    const installedIds = new Set(instHealth.projectIds);
    const installedNormKeys = new Set(instHealth.normalizedKeys);
    const installedNames = new Set();
    if (instDir) {
      const subDir = path.join(instDir, folderForType(projectType));
      if (fs.existsSync(subDir)) {
        for (const fn of fs.readdirSync(subDir)) installedNames.add(fn.toLowerCase());
      }
    }

    let dependencies = [];
    if (matchedFile && Array.isArray(matchedFile.dependencies)) {
      const relDeps = matchedFile.dependencies
        .filter((d) => d && (d.relationType === 3 || d.relationType === 2) && d.modId)
        .slice(0, 8);
      const depResults = await Promise.all(
        relDeps.map(async (d) => {
          try {
            const dr = await fetch(`${CURSEFORGE_API}/mods/${d.modId}`, {
              headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
              signal: AbortSignal.timeout(10000)
            });
            if (!dr.ok) return null;
            const dj = await dr.json();
            const dm = dj && dj.data;
            if (!dm) return null;
            const pid = `cf:${dm.id}`;
            const slugL = String(dm.slug || '').toLowerCase();
            return {
              source: 'curseforge',
              projectId: pid,
              cfId: dm.id,
              slug: dm.slug || String(dm.id),
              title: dm.name,
              iconUrl: (dm.logo && (dm.logo.thumbnailUrl || dm.logo.url)) || '',
              description: dm.summary || '',
              projectType: 'mod',
              dependencyType: d.relationType === 3 ? 'required' : 'optional',
              installed: installedIds.has(pid) || Array.from(installedNames).some((fn) => slugL && fn.includes(slugL))
            };
          } catch {
            return null;
          }
        })
      );
      dependencies = depResults.filter(Boolean);
    }

    return {
      ok: true,
      source: 'curseforge',
      project: {
        id: `cf:${m.id}`,
        cfId: m.id,
        slug: m.slug || String(m.id),
        title: m.name,
        description: m.summary || '',
        body: m.summary || '',
        iconUrl: (m.logo && (m.logo.thumbnailUrl || m.logo.url)) || '',
        downloads: m.downloadCount || 0,
        followers: m.thumbsUpCount || 0,
        categories: Array.isArray(m.categories) ? m.categories.map((c) => c && c.name).filter(Boolean) : [],
        loaders: supportedLoaders && supportedLoaders.length ? supportedLoaders : (loader ? [loader] : []),
        gameVersions: Array.isArray(matchedFile && matchedFile.gameVersions) ? matchedFile.gameVersions : [],
        projectType,
        license: 'CurseForge',
        url: (m.links && m.links.websiteUrl) || `https://www.curseforge.com/projects/${m.id}`
      },
      matchedVersion: matchedFile
        ? {
            id: String(matchedFile.id),
            name: matchedFile.displayName || matchedFile.fileName,
            versionNumber: matchedFile.fileName
          }
        : null,
      compatType: projectType === 'modpack' ? 'exact' : compatType,
      isExactCompat: compatType === 'exact',
      installed:
        installedIds.has(`cf:${m.id}`) ||
        installedNormKeys.has(normalizeModKey(m.slug)) ||
        installedNormKeys.has(normalizeModKey(m.name)),
      dependencies
    };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

async function installCurseForgeProject({
  instance,
  cfId,
  title,
  iconUrl,
  projectType = 'mod',
  websiteUrl = '',
  visited = new Set()
}) {
  const cleanId = String(cfId || '').replace(/^cf:/, '').trim();
  if (!cleanId || visited.has(cleanId)) return { files: [], manualDeps: [] };
  visited.add(cleanId);

  const { matchedFile, loaderMismatch, supportedLoaders } = await pickCurseForgeFile(
    cleanId,
    instance.mcVersion,
    instance.loader,
    projectType
  );
  if (loaderMismatch) {
    const supTxt = supportedLoaders && supportedLoaders.length ? supportedLoaders.join(', ') : 'uyumlu sürüm yok';
    const err = new Error(
      `${title || 'Bu mod'} seçili profil yükleyicisi (${instance.loader}) ile uyumlu değil (Desteklenenler: ${supTxt}).`
    );
    err.loaderMismatch = true;
    throw err;
  }
  if (!matchedFile) throw new Error('Bu içerik için uygun CurseForge dosyası bulunamadı.');

  const dlUrl = matchedFile.downloadUrl;
  if (!dlUrl) {
    const manualUrl = websiteUrl || `https://www.curseforge.com/projects/${cleanId}/files/${matchedFile.id}`;
    const err = new Error('Geliştirici 3. parti indirmeyi kapattığı için tarayıcıdan indirip sürükle-bırak ile kurabilirsiniz.');
    err.manualUrl = manualUrl;
    throw err;
  }

  const instDir = getInstanceDir(instance.id);
  const fileName = path.basename(matchedFile.fileName);
  const dest = path.join(instDir, folderForType(projectType), fileName);
  await downloadFileResilient([dlUrl], dest, { timeoutMs: 30000, retries: 3 });

  const meta = loadModMetaFile(instDir);
  meta[fileName] = {
    projectId: `cf:${cleanId}`,
    cfProjectId: cleanId,
    source: 'curseforge',
    versionId: String(matchedFile.id),
    versionNumber: matchedFile.displayName || fileName,
    title: title || matchedFile.displayName || fileName,
    iconUrl: iconUrl || null,
    author: 'CurseForge',
    projectType,
    installedAt: Date.now()
  };
  saveModMetaFile(instDir, meta);
  await enrichMetaWithCrossSourceIds(instDir, fileName, dest, meta[fileName]);

  const files = [fileName];
  const manualDeps = [];

  // Zorunlu CurseForge bağımlılıklarını (relationType === 3) otomatik çöz
  if (projectType === 'mod' && Array.isArray(matchedFile.dependencies)) {
    const existingIndex = buildInstalledModIndex(instDir, instance.loader);
    const existingIds = new Set(existingIndex.projectIds);
    const reqDeps = matchedFile.dependencies.filter((d) => d && d.relationType === 3 && d.modId).slice(0, 6);

    for (const dep of reqDeps) {
      const depId = String(dep.modId);
      if (visited.has(depId) || existingIds.has(`cf:${depId}`)) continue;
      try {
        const dr = await fetch(`${CURSEFORGE_API}/mods/${depId}`, {
          headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
          signal: AbortSignal.timeout(10000)
        });
        if (!dr.ok) continue;
        const dj = await dr.json();
        const dm = dj && dj.data;
        if (!dm) continue;
        const depTitle = dm.name || `Mod #${depId}`;
        const depUrl = (dm.links && dm.links.websiteUrl) || `https://www.curseforge.com/projects/${depId}`;
        try {
          const subRes = await installCurseForgeProject({
            instance,
            cfId: depId,
            title: depTitle,
            iconUrl: (dm.logo && (dm.logo.thumbnailUrl || dm.logo.url)) || null,
            projectType: 'mod',
            websiteUrl: depUrl,
            visited
          });
          files.push(...subRes.files);
          manualDeps.push(...subRes.manualDeps);
        } catch (depErr) {
          if (depErr && depErr.manualUrl) {
            manualDeps.push({ title: depTitle, url: depErr.manualUrl });
          }
        }
      } catch {}
    }
  }

  return { files, manualDeps };
}

ipcMain.handle('curseforge:installMod', async (_e, { instanceId, modId, title, iconUrl, projectType, websiteUrl }) => {
  try {
    const cfId = String(modId || '').replace(/^cf:/, '').trim();
    const inst = loadInstances().find((x) => x.id === instanceId);
    if (!inst) return { ok: false, error: 'Profil bulunamadı.' };

    const pType = projectType || 'mod';
    if (pType === 'mod' && (inst.loader === 'vanilla' || inst.loader === 'optifine')) {
      return {
        ok: false,
        error: `Seçili profil ${inst.loader === 'optifine' ? 'OptiFine (Bağımsız)' : 'Vanilla'}! Mod kurmak için Fabric, Quilt, Forge veya NeoForge profili seçin.`
      };
    }

    const res = await installCurseForgeProject({
      instance: inst,
      cfId,
      title,
      iconUrl,
      projectType: pType,
      websiteUrl
    });
    return { ok: true, files: res.files, manualDeps: res.manualDeps };
  } catch (err) {
    return {
      ok: false,
      manualUrl: (err && err.manualUrl) || undefined,
      error: err.message || String(err)
    };
  }
});

ipcMain.handle('curseforge:installModpack', async (_e, { modId, title, websiteUrl }) => {
  const cfId = String(modId || '').replace(/^cf:/, '').trim();
  const tmpZip = path.join(os.tmpdir(), `lumora-cf-${cfId}-${Date.now()}.zip`);
  try {
    const r = await fetch(`${CURSEFORGE_API}/mods/${cfId}/files?pageSize=20`, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
      signal: AbortSignal.timeout(15000)
    });
    if (!r.ok) throw new Error(`CurseForge paket dosyaları alınamadı (HTTP ${r.status})`);
    const json = await r.json();
    const files = Array.isArray(json.data) ? json.data : [];
    const file = files.find((f) => f && f.downloadUrl) || files[0];
    if (!file) throw new Error('Modpack dosyası bulunamadı.');
    if (!file.downloadUrl) {
      return {
        ok: false,
        manualUrl: websiteUrl || `https://www.curseforge.com/projects/${cfId}/files/${file.id}`,
        error: 'Geliştirici 3. parti modpack indirmesini kapattığı için tarayıcıdan .zip indirip "CurseForge .zip" ile içe aktarabilirsiniz.'
      };
    }

    send('game:log', { level: 'debug', msg: `[CurseForge]: ${title} (.zip) indiriliyor...` });
    send('game:progress', { type: 'curseforge', task: 0, total: 1, label: title });
    await downloadFileResilient([file.downloadUrl], tmpZip, { timeoutMs: 60000, retries: 3 });

    const res = await installCurseForgeArchive(tmpZip, title);
    return { ok: true, ...res };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  } finally {
    try {
      if (fs.existsSync(tmpZip)) fs.unlinkSync(tmpZip);
    } catch {}
  }
});

// ---------------- Dahili Lumora Client UI v2 (Dikişsiz 3D Panorama + LabyMod/Badlion FancyMenu Düzeni) ----------------
const LUMORA_MENU_PACK_FILE = 'Lumora-Menu-Theme.zip';
const LUMORA_MENU_PACK_ENTRY = `file/${LUMORA_MENU_PACK_FILE}`;
const LUMORA_FM_LAYOUT_FILE = 'lumora_title_screen.txt';

function crc32Buf(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makePngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32Buf(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

function encodeRgbaPng(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0;
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 6 });
  return Buffer.concat([
    sig,
    makePngChunk('IHDR', ihdr),
    makePngChunk('IDAT', idat),
    makePngChunk('IEND', Buffer.alloc(0))
  ]);
}

// Gerçek 3D küp-harita (cubemap) yön vektörüyle sıfır dikişli 360° Aurora + Dağ Silüeti + Yıldızlı Gece Panoraması
function cubemapDir(faceIdx, u, v) {
  switch (faceIdx) {
    case 0: return [u, v, 1];     // +Z (front)
    case 1: return [1, v, -u];    // +X (right)
    case 2: return [-u, v, -1];   // -Z (back)
    case 3: return [-1, v, u];    // -X (left)
    case 4: return [u, 1, -v];    // +Y (top)
    default: return [u, -1, v];   // -Y (bottom)
  }
}

function getInGameThemePalette(themeName = 'aurora', neonEnabled = false) {
  const t = String(themeName || 'aurora').toLowerCase();
  const neon = !!neonEnabled;
  const presets = {
    aurora: {
      skyBase: [8, 11, 22],
      horizonGlow: neon ? [24, 34, 72] : [18, 24, 46],
      aurora1: neon ? [116, 68, 220] : [58, 72, 138],
      aurora2: neon ? [26, 178, 168] : [72, 92, 152],
      mountainRim: [30, 38, 68],
      accentRgb: neon ? [124, 92, 255] : [95, 117, 238],
      accent2Rgb: neon ? [32, 214, 168] : [143, 162, 255],
      accentHex: neon ? '#7C5CFF' : '#5F75EE',
      bgHex: '#0A0D18',
      borderHex: neon ? '#32406A' : '#262F48',
      auroraStrength: neon ? 0.62 : 0.28
    },
    emerald: {
      skyBase: [7, 15, 12],
      horizonGlow: neon ? [16, 56, 38] : [14, 34, 26],
      aurora1: neon ? [16, 185, 129] : [36, 108, 82],
      aurora2: neon ? [132, 204, 22] : [54, 128, 96],
      mountainRim: [22, 54, 40],
      accentRgb: neon ? [16, 185, 129] : [54, 157, 120],
      accent2Rgb: neon ? [163, 230, 53] : [110, 194, 162],
      accentHex: neon ? '#10B981' : '#369D78',
      bgHex: '#08120E',
      borderHex: '#1F3A2F',
      auroraStrength: neon ? 0.60 : 0.26
    },
    nether: {
      skyBase: [16, 7, 9],
      horizonGlow: neon ? [74, 22, 24] : [42, 16, 19],
      aurora1: neon ? [230, 62, 62] : [132, 48, 52],
      aurora2: neon ? [249, 138, 28] : [156, 74, 62],
      mountainRim: [64, 24, 28],
      accentRgb: neon ? [255, 77, 77] : [201, 88, 88],
      accent2Rgb: neon ? [255, 159, 28] : [223, 137, 118],
      accentHex: neon ? '#FF4D4D' : '#C95858',
      bgHex: '#13080A',
      borderHex: '#3D1E22',
      auroraStrength: neon ? 0.60 : 0.26
    },
    cyber: {
      skyBase: [10, 7, 20],
      horizonGlow: neon ? [54, 20, 68] : [28, 20, 48],
      aurora1: neon ? [235, 42, 133] : [112, 72, 168],
      aurora2: neon ? [0, 225, 245] : [136, 102, 192],
      mountainRim: [42, 26, 72],
      accentRgb: neon ? [255, 42, 133] : [149, 103, 216],
      accent2Rgb: neon ? [0, 240, 255] : [185, 151, 235],
      accentHex: neon ? '#FF2A85' : '#9567D8',
      bgHex: '#0A0714',
      borderHex: '#32244D',
      auroraStrength: neon ? 0.62 : 0.26
    },
    frost: {
      skyBase: [7, 13, 22],
      horizonGlow: neon ? [20, 52, 84] : [16, 34, 54],
      aurora1: neon ? [56, 189, 248] : [58, 116, 166],
      aurora2: neon ? [129, 140, 248] : [86, 136, 188],
      mountainRim: [28, 56, 86],
      accentRgb: neon ? [56, 189, 248] : [76, 158, 217],
      accent2Rgb: neon ? [129, 140, 248] : [125, 189, 232],
      accentHex: neon ? '#38BDF8' : '#4C9ED9',
      bgHex: '#071019',
      borderHex: '#1E344D',
      auroraStrength: neon ? 0.60 : 0.26
    }
  };
  return { ...(presets[t] || presets.aurora), name: t, neon };
}

function generatePanoramaFacePng(faceIdx, size = 384, palette = getInGameThemePalette()) {
  const rgba = Buffer.alloc(size * size * 4);
  const st = palette.auroraStrength;
  for (let y = 0; y < size; y++) {
    const v = 1 - (2 * (y + 0.5)) / size;
    for (let x = 0; x < size; x++) {
      const u = (2 * (x + 0.5)) / size - 1;
      const [dx, dy, dz] = cubemapDir(faceIdx, u, v);
      const len = Math.hypot(dx, dy, dz) || 1;
      const nx = dx / len;
      const ny = dy / len;
      const nz = dz / len;

      const az = Math.atan2(nx, nz);
      const el = Math.asin(Math.max(-1, Math.min(1, ny)));

      const skyUp = Math.max(0, el / (Math.PI * 0.5));
      const horizonGlow = Math.exp(-Math.pow((el - 0.02) * 5.2, 2));

      let r = palette.skyBase[0] + horizonGlow * palette.horizonGlow[0] + (1 - skyUp) * 4;
      let g = palette.skyBase[1] + horizonGlow * palette.horizonGlow[1] + (1 - skyUp) * 6;
      let b = palette.skyBase[2] + horizonGlow * palette.horizonGlow[2] + (1 - skyUp) * 10;

      if (el > -0.18) {
        const w1 = 0.24 + Math.sin(az * 2.0 + 0.6) * 0.13 + Math.cos(az * 3.0 - 0.4) * 0.06;
        const w2 = 0.14 + Math.cos(az * 2.0 - 1.1) * 0.11 + Math.sin(az * 4.0) * 0.05;
        const curtain1 = Math.exp(-Math.pow((el - w1) * 6.5, 2)) * (0.55 + 0.45 * Math.sin(az * 5.0 + el * 6.0));
        const curtain2 = Math.exp(-Math.pow((el - w2) * 7.5, 2)) * (0.55 + 0.45 * Math.cos(az * 4.0 - el * 5.0));
        const shimmer = (0.72 + 0.28 * Math.sin(az * 14.0 + el * 8.0)) * st;

        r += (curtain1 * palette.aurora1[0] + curtain2 * palette.aurora2[0]) * shimmer;
        g += (curtain1 * palette.aurora1[1] + curtain2 * palette.aurora2[1]) * shimmer;
        b += (curtain1 * palette.aurora1[2] + curtain2 * palette.aurora2[2]) * shimmer;
      }

      if (el > 0.04) {
        const gx = Math.floor((nx + 1) * 150);
        const gy = Math.floor((ny + 1) * 150);
        const gz = Math.floor((nz + 1) * 150);
        const h = Math.sin(gx * 127.1 + gy * 311.7 + gz * 74.7) * 43758.5453;
        const frac = h - Math.floor(h);
        if (frac > 0.992) {
          const star = Math.min(1, (frac - 0.992) / 0.008) * Math.min(1, (el - 0.04) * 4.5);
          r += star * 190;
          g += star * 200;
          b += star * 225;
        }
      }

      const farPeak =
        -0.04 +
        Math.sin(az * 3.0 + 0.5) * 0.055 +
        Math.sin(az * 7.0 - 1.2) * 0.025 +
        Math.cos(az * 13.0) * 0.012;
      const nearPeak =
        -0.11 +
        Math.cos(az * 4.0 - 0.3) * 0.045 +
        Math.sin(az * 9.0 + 1.8) * 0.022 +
        Math.cos(az * 17.0) * 0.01;

      if (el < farPeak) {
        const rim = Math.exp(-Math.pow((farPeak - el) * 42, 2));
        r = palette.skyBase[0] + rim * palette.mountainRim[0];
        g = palette.skyBase[1] + rim * palette.mountainRim[1];
        b = palette.skyBase[2] + rim * palette.mountainRim[2];
      }
      if (el < nearPeak) {
        const depth = Math.max(0, Math.min(1, (nearPeak - el) * 3.5));
        r = Math.max(4, palette.skyBase[0] * (0.75 - depth * 0.3));
        g = Math.max(5, palette.skyBase[1] * (0.75 - depth * 0.3));
        b = Math.max(8, palette.skyBase[2] * (0.75 - depth * 0.25));
      }

      const idx = (y * size + x) * 4;
      rgba[idx] = Math.max(0, Math.min(255, Math.round(r)));
      rgba[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
      rgba[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
      rgba[idx + 3] = 255;
    }
  }
  return encodeRgbaPng(size, size, rgba);
}

function generateThemedBackdropPng(w = 640, h = 360, palette = getInGameThemePalette()) {
  const rgba = Buffer.alloc(w * h * 4);
  const st = palette.auroraStrength;
  for (let y = 0; y < h; y++) {
    const ny = y / (h - 1);
    for (let x = 0; x < w; x++) {
      const nx = x / (w - 1);
      // Sağ kısım hafif daha aydınlık, sol/alt kısım koyu (temiz metin okunabilirliği)
      const vignette = 0.58 + nx * 0.42 - Math.max(0, ny - 0.65) * 0.55;
      const horizon = Math.exp(-Math.pow((ny - 0.54) * 4.5, 2));

      let r = palette.skyBase[0] + horizon * palette.horizonGlow[0] * 0.9;
      let g = palette.skyBase[1] + horizon * palette.horizonGlow[1] * 0.9;
      let b = palette.skyBase[2] + horizon * palette.horizonGlow[2] * 0.9;

      if (ny < 0.58) {
        const wave = 0.22 + Math.sin(nx * 5.2 + 0.8) * 0.08;
        const glow = Math.exp(-Math.pow((ny - wave) * 6.5, 2)) * (0.5 + 0.5 * Math.sin(nx * 9.0)) * st;
        r += glow * (palette.aurora1[0] * 0.55 + palette.aurora2[0] * 0.45);
        g += glow * (palette.aurora1[1] * 0.55 + palette.aurora2[1] * 0.45);
        b += glow * (palette.aurora1[2] * 0.55 + palette.aurora2[2] * 0.45);
      }

      const ridge1 = 0.56 - Math.sin(nx * 4.5 + 0.2) * 0.08 - Math.cos(nx * 11.0) * 0.03;
      const ridge2 = 0.64 - Math.cos(nx * 5.8 - 0.9) * 0.055 - Math.sin(nx * 15.0) * 0.02;
      if (ny > ridge1) {
        const rim = Math.exp(-Math.pow((ny - ridge1) * 55, 2));
        r = palette.skyBase[0] * 0.9 + rim * palette.mountainRim[0];
        g = palette.skyBase[1] * 0.9 + rim * palette.mountainRim[1];
        b = palette.skyBase[2] * 0.9 + rim * palette.mountainRim[2];
      }
      if (ny > ridge2) {
        r = palette.skyBase[0] * 0.65;
        g = palette.skyBase[1] * 0.65;
        b = palette.skyBase[2] * 0.7;
      }

      const idx = (y * w + x) * 4;
      rgba[idx] = Math.max(0, Math.min(255, Math.round(r * vignette)));
      rgba[idx + 1] = Math.max(0, Math.min(255, Math.round(g * vignette)));
      rgba[idx + 2] = Math.max(0, Math.min(255, Math.round(b * vignette)));
      rgba[idx + 3] = 255;
    }
  }
  return encodeRgbaPng(w, h, rgba);
}

function generateModernButtonPng(mode, w = 200, h = 24, palette = getInGameThemePalette()) {
  const rgba = Buffer.alloc(w * h * 4);
  const [ar, ag, ab] = palette.accentRgb;
  const [a2r, a2g, a2b] = palette.accent2Rgb;
  for (let y = 0; y < h; y++) {
    const ny = y / (h - 1);
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const nx = x / (w - 1);
      const cornerDist =
        (x < 2 && y < 2 && x + y < 2) ||
        (x >= w - 2 && y < 2 && w - 1 - x + y < 2) ||
        (x < 2 && y >= h - 2 && x + (h - 1 - y) < 2) ||
        (x >= w - 2 && y >= h - 2 && w - 1 - x + (h - 1 - y) < 2);
      if (cornerDist) {
        rgba[idx + 3] = 0;
        continue;
      }

      const isBorder = x === 0 || y === 0 || x === w - 1 || y === h - 1;
      const isInnerTop = y === 1 && x >= 1 && x <= w - 2;
      const isInnerBottom = y === h - 2 && x >= 1 && x <= w - 2;
      const isLeftAccent = x <= 2 && y >= 2 && y <= h - 3;

      if (mode === 'disabled') {
        rgba[idx] = isBorder ? 48 : 16;
        rgba[idx + 1] = isBorder ? 52 : 19;
        rgba[idx + 2] = isBorder ? 68 : 28;
        rgba[idx + 3] = isBorder ? 150 : 135;
      } else if (mode === 'primary' || mode === 'primary_hover') {
        const boost = mode === 'primary_hover' ? 18 : 0;
        const mix = palette.neon ? nx * 0.38 : 0.12 * nx;
        const bevel = isInnerTop ? 24 : isInnerBottom ? -26 : 0;
        const pr = Math.max(0, Math.round(ar * (1 - mix) + a2r * mix + (1 - ny) * 8 + boost + bevel));
        const pg = Math.max(0, Math.round(ag * (1 - mix) + a2g * mix + (1 - ny) * 8 + boost + bevel));
        const pb = Math.max(0, Math.round(ab * (1 - mix) + a2b * mix + (1 - ny) * 8 + boost + bevel));
        rgba[idx] = Math.min(255, pr);
        rgba[idx + 1] = Math.min(255, pg);
        rgba[idx + 2] = Math.min(255, pb);
        rgba[idx + 3] = isBorder ? 255 : 246;
      } else if (mode === 'highlighted') {
        if (isBorder || isLeftAccent) {
          rgba[idx] = Math.min(255, Math.round(ar * 0.78 + a2r * 0.22));
          rgba[idx + 1] = Math.min(255, Math.round(ag * 0.78 + a2g * 0.22));
          rgba[idx + 2] = Math.min(255, Math.round(ab * 0.78 + a2b * 0.22));
          rgba[idx + 3] = isBorder ? 215 : 255;
        } else {
          const bevel = isInnerTop ? 14 : isInnerBottom ? -12 : 0;
          rgba[idx] = Math.max(0, Math.min(255, Math.round(24 + (1 - ny) * 6 + bevel)));
          rgba[idx + 1] = Math.max(0, Math.min(255, Math.round(28 + (1 - ny) * 7 + bevel)));
          rgba[idx + 2] = Math.max(0, Math.min(255, Math.round(38 + (1 - ny) * 8 + bevel)));
          rgba[idx + 3] = 240;
        }
      } else {
        if (isBorder) {
          rgba[idx] = 255;
          rgba[idx + 1] = 255;
          rgba[idx + 2] = 255;
          rgba[idx + 3] = 48;
        } else {
          const bevel = isInnerTop ? 12 : isInnerBottom ? -10 : 0;
          rgba[idx] = Math.max(0, Math.min(255, Math.round(15 + (1 - ny) * 5 + palette.skyBase[0] * 0.2 + bevel)));
          rgba[idx + 1] = Math.max(0, Math.min(255, Math.round(18 + (1 - ny) * 5 + palette.skyBase[1] * 0.2 + bevel)));
          rgba[idx + 2] = Math.max(0, Math.min(255, Math.round(25 + (1 - ny) * 6 + palette.skyBase[2] * 0.2 + bevel)));
          rgba[idx + 3] = 228;
        }
      }
    }
  }
  return encodeRgbaPng(w, h, rgba);
}

function generateGlassSidebarPng(w = 64, h = 64, palette = getInGameThemePalette()) {
  const rgba = Buffer.alloc(w * h * 4);
  const [ar, ag, ab] = palette.accentRgb;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const isOuter = x === 0 || y === 0 || y === h - 1;
      if (x === w - 1) {
        rgba[idx] = ar;
        rgba[idx + 1] = ag;
        rgba[idx + 2] = ab;
        rgba[idx + 3] = palette.neon ? 130 : 82;
      } else if (isOuter) {
        rgba[idx] = 255;
        rgba[idx + 1] = 255;
        rgba[idx + 2] = 255;
        rgba[idx + 3] = 34;
      } else {
        rgba[idx] = palette.skyBase[0];
        rgba[idx + 1] = palette.skyBase[1];
        rgba[idx + 2] = palette.skyBase[2];
        rgba[idx + 3] = 216;
      }
    }
  }
  return encodeRgbaPng(w, h, rgba);
}

function generateLoadingCardPng(w = 320, h = 148, palette = getInGameThemePalette()) {
  const rgba = Buffer.alloc(w * h * 4);
  const rCorner = 14;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = Math.max(0, rCorner - Math.min(x, w - 1 - x));
      const dy = Math.max(0, rCorner - Math.min(y, h - 1 - y));
      const dist = Math.hypot(dx, dy);
      if (dx > 0 && dy > 0 && dist > rCorner) continue;
      const idx = (y * w + x) * 4;
      const isEdge =
        x === 0 ||
        y === 0 ||
        x === w - 1 ||
        y === h - 1 ||
        (dx > 0 && dy > 0 && dist >= rCorner - 1.3);
      if (isEdge) {
        rgba[idx] = palette.neon ? palette.accentRgb[0] : 255;
        rgba[idx + 1] = palette.neon ? palette.accentRgb[1] : 255;
        rgba[idx + 2] = palette.neon ? palette.accentRgb[2] : 255;
        rgba[idx + 3] = palette.neon ? 130 : 48;
      } else {
        rgba[idx] = palette.skyBase[0];
        rgba[idx + 1] = palette.skyBase[1];
        rgba[idx + 2] = palette.skyBase[2];
        rgba[idx + 3] = 222;
      }
    }
  }
  return encodeRgbaPng(w, h, rgba);
}

// 5x7 piksel font ile temaya uyumlu "LUMORA CLIENT" PNG üretici
const PIXEL_FONT_5X7 = {
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000']
};

function generateLumoraLogoPng(w = 320, h = 92, palette = getInGameThemePalette()) {
  const rgba = Buffer.alloc(w * h * 4);
  const putPx = (x, y, r, g, b, a = 255) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const idx = (y * w + x) * 4;
    rgba[idx] = r;
    rgba[idx + 1] = g;
    rgba[idx + 2] = b;
    rgba[idx + 3] = a;
  };

  const [ar, ag, ab] = palette.accentRgb;
  const [a2r, a2g, a2b] = palette.accent2Rgb;

  const bx = 12;
  const by = 16;
  const bs = 52;
  for (let y = 0; y < bs; y++) {
    for (let x = 0; x < bs; x++) {
      const dx = Math.min(x, bs - 1 - x);
      const dy = Math.min(y, bs - 1 - y);
      if (dx + dy < 8) continue;
      const t = (x + y) / (bs * 2);
      const r = Math.round(ar + t * (a2r - ar));
      const g = Math.round(ag + t * (a2g - ag));
      const b = Math.round(ab + t * (a2b - ab));
      putPx(bx + x, by + y, r, g, b, 255);
      const cx = Math.abs(x - bs / 2);
      const cy = Math.abs(y - bs / 2);
      const d = cx + cy;
      if (d >= 12 && d <= 16) putPx(bx + x, by + y, 255, 255, 255, 245);
    }
  }

  const word = 'LUMORA';
  const scale = 6;
  const startX = 80;
  const startY = 18;
  for (let ci = 0; ci < word.length; ci++) {
    const glyph = PIXEL_FONT_5X7[word[ci]];
    if (!glyph) continue;
    for (let gy = 0; gy < 7; gy++) {
      for (let gx = 0; gx < 5; gx++) {
        if (glyph[gy][gx] !== '1') continue;
        const t = (ci * 6 + gx) / (word.length * 6);
        const r = Math.round(240 + t * (a2r - 240) * 0.25);
        const g = Math.round(242 + t * (a2g - 242) * 0.25);
        const b = Math.round(250 + t * (a2b - 250) * 0.25);
        for (let sy = 0; sy < scale; sy++) {
          for (let sx = 0; sx < scale; sx++) {
            const px = startX + ci * (6 * scale) + gx * scale + sx;
            const py = startY + gy * scale + sy;
            putPx(px + 2, py + 2, 8, 10, 20, 175);
            putPx(px, py, r, g, b, 255);
          }
        }
      }
    }
  }

  const sub = 'CLIENT';
  const subScale = 2;
  const subX = 82;
  const subY = 66;
  for (let ci = 0; ci < sub.length; ci++) {
    const glyph = PIXEL_FONT_5X7[sub[ci]];
    if (!glyph) continue;
    for (let gy = 0; gy < 7; gy++) {
      for (let gx = 0; gx < 5; gx++) {
        if (glyph[gy][gx] !== '1') continue;
        for (let sy = 0; sy < subScale; sy++) {
          for (let sx = 0; sx < subScale; sx++) {
            putPx(subX + ci * (8 * subScale) + gx * subScale + sx, subY + gy * subScale + sy, a2r, a2g, a2b, 240);
          }
        }
      }
    }
  }

  return encodeRgbaPng(w, h, rgba);
}

function buildLumoraMenuPackZip(destZipPath, palette = getInGameThemePalette()) {
  const zip = new AdmZip();
  // Hem klasik 1.20–1.21.8 (pack_format + supported_formats) hem de yeni 1.21.9 / 26.x (min_format + max_format) tam uyumlu!
  const mcmeta = {
    pack: {
      pack_format: 46,
      min_format: 15,
      max_format: 999,
      supported_formats: [15, 999],
      description: `§bLumora Client UI §7(${palette.name} · All-Version Panorama & Glass UI)`
    }
  };
  zip.addFile('pack.mcmeta', Buffer.from(JSON.stringify(mcmeta, null, 2), 'utf8'));

  const iconFile = path.join(__dirname, 'assets', 'icon.png');
  if (fs.existsSync(iconFile)) {
    zip.addFile('pack.png', fs.readFileSync(iconFile));
  }

  for (let i = 0; i < 6; i++) {
    zip.addFile(
      `assets/minecraft/textures/gui/title/background/panorama_${i}.png`,
      generatePanoramaFacePng(i, 384, palette)
    );
  }

  const overlay = Buffer.alloc(16 * 16 * 4);
  for (let i = 0; i < overlay.length; i += 4) {
    overlay[i] = palette.skyBase[0];
    overlay[i + 1] = palette.skyBase[1];
    overlay[i + 2] = palette.skyBase[2];
    overlay[i + 3] = 56;
  }
  zip.addFile('assets/minecraft/textures/gui/title/background/panorama_overlay.png', encodeRgbaPng(16, 16, overlay));

  zip.addFile('assets/minecraft/textures/gui/sprites/widget/button.png', generateModernButtonPng('normal', 200, 20, palette));
  zip.addFile('assets/minecraft/textures/gui/sprites/widget/button_highlighted.png', generateModernButtonPng('highlighted', 200, 20, palette));
  zip.addFile('assets/minecraft/textures/gui/sprites/widget/button_disabled.png', generateModernButtonPng('disabled', 200, 20, palette));

  const splashes = [
    'Lumora Client UI Active!',
    'Open Source & Fast!',
    'Modrinth + CurseForge Ready!',
    '3D Skin Studio Inside!',
    'Zero Ads, Pure Minecraft!',
    'Low-RAM Mode Ready!'
  ].join('\n');
  zip.addFile('assets/minecraft/texts/splashes.txt', Buffer.from(splashes, 'utf8'));

  fs.mkdirSync(path.dirname(destZipPath), { recursive: true });
  zip.writeZip(destZipPath);
}

function patchFancyMenuOptions(fmRoot) {
  const fmOptsPath = path.join(fmRoot, 'options.txt');
  const desiredBySection = {
    customization: {
      "B:modpack_mode": "'true'",
      "B:show_customization_overlay": "'false'",
      "B:advanced_customization_mode": "'false'"
    },
    window: {
      "S:custom_window_title": "'Lumora Client'"
    }
  };

  let raw = '';
  if (fs.existsSync(fmOptsPath)) {
    raw = fs.readFileSync(fmOptsPath, 'utf8');
  } else {
    raw = '##[general]\n\nB:enable_custom_loading_screen = \'true\';\n\n##[customization]\n\n##[window]\n';
  }

  const lines = raw.split(/\r?\n/);
  const seenInSection = { customization: new Set(), window: new Set() };
  let curSection = '';

  const flushMissingFor = (sec, out) => {
    if (!desiredBySection[sec]) return;
    for (const [key, val] of Object.entries(desiredBySection[sec])) {
      if (!seenInSection[sec].has(key)) {
        out.push(`${key} = ${val};`);
        seenInSection[sec].add(key);
      }
    }
  };

  const outLines = [];
  for (const line of lines) {
    const secMatch = line.match(/^\s*##\[([^\]]+)\]\s*$/);
    if (secMatch) {
      if (curSection) flushMissingFor(curSection, outLines);
      curSection = secMatch[1].trim().toLowerCase();
      outLines.push(line);
      continue;
    }

    if (curSection && desiredBySection[curSection]) {
      let replaced = false;
      for (const [key, val] of Object.entries(desiredBySection[curSection])) {
        const keyRe = new RegExp(`^\\s*${key.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')}\\s*=`);
        if (keyRe.test(line)) {
          outLines.push(`${key} = ${val};`);
          seenInSection[curSection].add(key);
          replaced = true;
          break;
        }
      }
      if (replaced) continue;
    }
    outLines.push(line);
  }
  if (curSection) flushMissingFor(curSection, outLines);

  for (const sec of Object.keys(desiredBySection)) {
    const missingAny = Object.keys(desiredBySection[sec]).some((k) => !seenInSection[sec].has(k));
    if (missingAny) {
      outLines.push('');
      outLines.push(`##[${sec}]`);
      outLines.push('');
      flushMissingFor(sec, outLines);
    }
  }

  fs.writeFileSync(fmOptsPath, outLines.join('\n'), 'utf8');
}

// LabyMod / Badlion tarzı sol cam menü + 3D canlı oyuncu karakterli FancyMenu v3 düzeni (Temaya göre uyumlu)
function writeLumoraFancyMenuLayout(instDir, palette = getInGameThemePalette()) {
  const fmRoot = path.join(instDir, 'config', 'fancymenu');
  const assetsDir = path.join(fmRoot, 'assets');
  const customDir = path.join(fmRoot, 'customization');
  fs.mkdirSync(assetsDir, { recursive: true });
  fs.mkdirSync(customDir, { recursive: true });

  fs.writeFileSync(path.join(assetsDir, 'lumora_logo.png'), generateLumoraLogoPng(320, 92, palette));
  fs.writeFileSync(path.join(assetsDir, 'lumora_sidebar.png'), generateGlassSidebarPng(64, 64, palette));
  fs.writeFileSync(path.join(assetsDir, 'lumora_loading_card.png'), generateLoadingCardPng(320, 148, palette));
  fs.writeFileSync(path.join(assetsDir, 'lumora_btn_normal.png'), generateModernButtonPng('normal', 200, 24, palette));
  fs.writeFileSync(path.join(assetsDir, 'lumora_btn_hover.png'), generateModernButtonPng('highlighted', 200, 24, palette));
  fs.writeFileSync(path.join(assetsDir, 'lumora_btn_play.png'), generateModernButtonPng('primary', 200, 26, palette));
  fs.writeFileSync(path.join(assetsDir, 'lumora_btn_play_hover.png'), generateModernButtonPng('primary_hover', 200, 26, palette));

  // Aurora varsayılan temasında özel v2 arka planı kullan; diğer temalarda temaya özel üretilen sahneyi yaz
  const heroSrc = path.join(__dirname, 'assets', 'hero-bg.png');
  if (palette.name === 'aurora' && !palette.neon && fs.existsSync(heroSrc)) {
    fs.copyFileSync(heroSrc, path.join(assetsDir, 'lumora_bg.png'));
  } else {
    fs.writeFileSync(path.join(assetsDir, 'lumora_bg.png'), generateThemedBackdropPng(640, 360, palette));
  }

  const hasHeroBg = fs.existsSync(path.join(assetsDir, 'lumora_bg.png'));
  const nowTs = Date.now();
  const layoutContent = `type = fancymenu_layout

layout-meta {
  identifier = title_screen
  render_custom_elements_behind_vanilla = false
  last_edited_time = ${nowTs}
  is_enabled = true
  randommode = false
  randomgroup = 1
  randomonlyfirsttime = false
  layout_index = 0
  [loading_requirement_container_meta:lumora-root] = [groups:][instances:]
}

customization {
  action = backgroundoptions
  keepaspectratio = false
}
${
  hasHeroBg
    ? `
[background_animation:lumora_scene_bg] {
  path = [source:local]/config/fancymenu/assets/lumora_bg.png
  is_animated = false
  keepaspectratio = false
}

customization {
  action = setbackground
  background = lumora_scene_bg
}
`
    : ''
}
scroll_list_customization {
  preserve_scroll_list_header_footer_aspect_ratio = true
  render_scroll_list_header_shadow = true
  render_scroll_list_footer_shadow = true
  show_scroll_list_header_footer_preview_in_editor = false
  repeat_scroll_list_header_texture = false
  repeat_scroll_list_footer_texture = false
}

element {
  source = [source:local]/config/fancymenu/assets/lumora_sidebar.png
  repeat_texture = false
  nine_slice_texture = false
  element_type = image
  instance_identifier = lumora_left_glass_panel
  appearance_delay = no_delay
  fade_in_v2 = first_time
  fade_in_speed = 1.6
  fade_out = false
  orientation = top-left
  x = 0
  y = 0
  width = 196
  height = 100%
  is_hidden = false
}

element {
  source = [source:local]/config/fancymenu/assets/lumora_logo.png
  repeat_texture = false
  nine_slice_texture = false
  element_type = image
  instance_identifier = lumora_brand_logo
  appearance_delay = first_time
  appearance_delay_seconds = 0.1
  fade_in_v2 = first_time
  fade_in_speed = 1.4
  fade_out = false
  orientation = top-left
  x = 18
  y = 20
  width = 160
  height = 46
  is_hidden = false
}

element {
  auto_skin = true
  auto_cape = true
  slim = false
  skin_source = [source:local]/config/fancymenu/assets/lumora_logo.png
  scale = 62
  parrot = false
  crouching = false
  follow_mouse = true
  showname = true
  headrotationx = 0.0
  headrotationy = 0.0
  bodyrotationx = 0.0
  bodyrotationy = -22.0
  element_type = player_entity_v2
  instance_identifier = lumora_3d_player
  appearance_delay = first_time
  appearance_delay_seconds = 0.2
  fade_in_v2 = first_time
  fade_in_speed = 1.3
  fade_out = false
  orientation = mid-right
  x = -126
  y = -48
  width = 72
  height = 128
  is_hidden = false
}

vanilla_button {
  button_element_executable_block_identifier = lumora-sp-exec
  [executable_block:lumora-sp-exec][type:generic] = [executables:]
  backgroundnormal = [source:local]/config/fancymenu/assets/lumora_btn_play.png
  backgroundhovered = [source:local]/config/fancymenu/assets/lumora_btn_play_hover.png
  restartbackgroundanimations = true
  loopbackgroundanimations = true
  nine_slice_custom_background = false
  instance_identifier = mc_titlescreen_singleplayer_button
  appearance_delay = first_time
  appearance_delay_seconds = 0.15
  fade_in_v2 = first_time
  fade_in_speed = 1.5
  orientation = mid-left
  x = 18
  y = -58
  width = 160
  height = 24
  is_hidden = false
}

vanilla_button {
  button_element_executable_block_identifier = lumora-mp-exec
  [executable_block:lumora-mp-exec][type:generic] = [executables:]
  backgroundnormal = [source:local]/config/fancymenu/assets/lumora_btn_normal.png
  backgroundhovered = [source:local]/config/fancymenu/assets/lumora_btn_hover.png
  restartbackgroundanimations = true
  loopbackgroundanimations = true
  nine_slice_custom_background = false
  instance_identifier = mc_titlescreen_multiplayer_button
  appearance_delay = first_time
  appearance_delay_seconds = 0.22
  fade_in_v2 = first_time
  fade_in_speed = 1.5
  orientation = mid-left
  x = 18
  y = -28
  width = 160
  height = 24
  is_hidden = false
}

vanilla_button {
  button_element_executable_block_identifier = lumora-opt-exec
  [executable_block:lumora-opt-exec][type:generic] = [executables:]
  backgroundnormal = [source:local]/config/fancymenu/assets/lumora_btn_normal.png
  backgroundhovered = [source:local]/config/fancymenu/assets/lumora_btn_hover.png
  restartbackgroundanimations = true
  loopbackgroundanimations = true
  nine_slice_custom_background = false
  instance_identifier = mc_titlescreen_options_button
  appearance_delay = first_time
  appearance_delay_seconds = 0.29
  fade_in_v2 = first_time
  fade_in_speed = 1.5
  orientation = mid-left
  x = 18
  y = 2
  width = 160
  height = 24
  is_hidden = false
}

vanilla_button {
  button_element_executable_block_identifier = lumora-quit-exec
  [executable_block:lumora-quit-exec][type:generic] = [executables:]
  backgroundnormal = [source:local]/config/fancymenu/assets/lumora_btn_normal.png
  backgroundhovered = [source:local]/config/fancymenu/assets/lumora_btn_hover.png
  restartbackgroundanimations = true
  loopbackgroundanimations = true
  nine_slice_custom_background = false
  instance_identifier = mc_titlescreen_quit_button
  appearance_delay = first_time
  appearance_delay_seconds = 0.36
  fade_in_v2 = first_time
  fade_in_speed = 1.5
  orientation = mid-left
  x = 18
  y = 32
  width = 160
  height = 24
  is_hidden = false
}

vanilla_button {
  instance_identifier = mc_titlescreen_realms_button
  is_hidden = true
}

vanilla_button {
  instance_identifier = title_screen_logo
  is_hidden = true
}

vanilla_button {
  instance_identifier = title_screen_splash
  is_hidden = true
}

vanilla_button {
  instance_identifier = mc_titlescreen_language_button
  orientation = bottom-left
  x = 18
  y = -34
  width = 20
  height = 20
  is_hidden = false
}

vanilla_button {
  instance_identifier = mc_titlescreen_accessibility_button
  orientation = bottom-left
  x = 44
  y = -34
  width = 20
  height = 20
  is_hidden = false
}
`;
  fs.writeFileSync(path.join(customDir, LUMORA_FM_LAYOUT_FILE), layoutContent, 'utf8');

  // Üstteki FancyMenu düzenleme çubuğunu kesin olarak gizle (hem yeni hem mevcut options.txt dosyaları)
  patchFancyMenuOptions(fmRoot);
}

function hasFancyMenuInstalled(instDir) {
  const modsDir = path.join(instDir, 'mods');
  if (!fs.existsSync(modsDir)) return false;
  return fs.readdirSync(modsDir).some((f) => /fancymenu/i.test(f) && /\.jar$/i.test(f));
}

function hasDrippyLoadingInstalled(instDir) {
  const modsDir = path.join(instDir, 'mods');
  if (!fs.existsSync(modsDir)) return false;
  return fs.readdirSync(modsDir).some((f) => /drippy/i.test(f) && /\.jar$/i.test(f));
}

// Drippy Loading Screen modunu launcher temasına uyumlu animasyonlu açılış ekranına dönüştürür
function writeLumoraDrippyLoadingLayout(instDir, palette = getInGameThemePalette()) {
  const customDir = path.join(instDir, 'config', 'fancymenu', 'customization');
  const assetsDir = path.join(instDir, 'config', 'fancymenu', 'assets');
  fs.mkdirSync(customDir, { recursive: true });
  const hasHeroBg = fs.existsSync(path.join(assetsDir, 'lumora_bg.png'));
  const nowTs = Date.now();
  const content = `type = fancymenu_layout

layout-meta {
  identifier = drippy_loading_overlay
  render_custom_elements_behind_vanilla = false
  last_edited_time = ${nowTs}
  is_enabled = true
  randommode = false
  randomgroup = 1
  randomonlyfirsttime = false
  layout_index = 0
}

customization {
  action = backgroundoptions
  keepaspectratio = false
}
${
  hasHeroBg
    ? `
[background_animation:lumora_loading_bg] {
  path = [source:local]/config/fancymenu/assets/lumora_bg.png
  is_animated = false
  keepaspectratio = false
}

customization {
  action = setbackground
  background = lumora_loading_bg
}
`
    : `
customization {
  action = setbackgroundcolor
  color = ${palette.bgHex}
}
`
}
vanilla_button {
  instance_identifier = mojang_logo
  is_hidden = true
}

element {
  source = [source:local]/config/fancymenu/assets/lumora_loading_card.png
  repeat_texture = false
  nine_slice_texture = true
  nine_slice_border_x = 16
  nine_slice_border_y = 16
  element_type = image
  instance_identifier = lumora_loading_panel
  appearance_delay = no_delay
  fade_in_v2 = first_time
  fade_in_speed = 1.6
  fade_out = false
  orientation = mid-centered
  x = -160
  y = -76
  width = 320
  height = 148
  is_hidden = false
}

element {
  source = [source:local]/config/fancymenu/assets/lumora_logo.png
  repeat_texture = false
  nine_slice_texture = false
  element_type = image
  instance_identifier = lumora_loading_logo
  appearance_delay = first_time
  appearance_delay_seconds = 0.08
  fade_in_v2 = first_time
  fade_in_speed = 1.4
  fade_out = false
  orientation = mid-centered
  x = -110
  y = -52
  width = 220
  height = 63
  is_hidden = false
}

vanilla_button {
  instance_identifier = progress_bar
  orientation = mid-centered
  x = -124
  y = 32
  width = 248
  height = 10
  bar_color = ${palette.accentHex}
  background_color = ${palette.bgHex}
  border_color = ${palette.borderHex}
  is_hidden = false
}
`;
  fs.writeFileSync(path.join(customDir, 'drippy_loading_overlay_layout.txt'), content, 'utf8');
}

async function ensureLumoraClientUiForLaunch(inst, instDir, uiOpts = {}) {
  const s = loadSettings();
  const palette = getInGameThemePalette(
    uiOpts.theme !== undefined ? uiOpts.theme : s.theme,
    uiOpts.neon !== undefined ? uiOpts.neon : s.neonEffectsEnabled
  );
  const zipPath = path.join(instDir, 'resourcepacks', LUMORA_MENU_PACK_FILE);
  const optionsPath = path.join(instDir, 'options.txt');
  buildLumoraMenuPackZip(zipPath, palette);
  setMenuPackInOptions(optionsPath, true);

  if (inst && inst.loader && inst.loader !== 'vanilla' && inst.loader !== 'optifine') {
    if (!hasFancyMenuInstalled(instDir)) {
      await installModrinthProject({
        instance: inst,
        projectId: 'fancymenu',
        title: 'FancyMenu',
        iconUrl: null,
        author: 'Keksuccino',
        projectType: 'mod'
      }).catch(() => {});
    }
    if (!hasDrippyLoadingInstalled(instDir)) {
      await installModrinthProject({
        instance: inst,
        projectId: 'drippy-loading-screen',
        title: 'Drippy Loading Screen',
        iconUrl: null,
        author: 'Keksuccino',
        projectType: 'mod'
      }).catch(() => {});
    }
    if (hasFancyMenuInstalled(instDir)) {
      writeLumoraFancyMenuLayout(instDir, palette);
      if (hasDrippyLoadingInstalled(instDir)) {
        writeLumoraDrippyLoadingLayout(instDir, palette);
      }
    }
  }
}

function readResourcePacksFromOptions(optionsPath) {
  if (!fs.existsSync(optionsPath)) return [];
  const text = fs.readFileSync(optionsPath, 'utf8');
  const m = text.match(/^resourcePacks:\[(.*)\]$/m);
  if (!m) return [];
  try {
    return JSON.parse(`[${m[1]}]`);
  } catch {
    return [];
  }
}

function setMenuPackInOptions(optionsPath, enable) {
  let lines = fs.existsSync(optionsPath) ? fs.readFileSync(optionsPath, 'utf8').split(/\r?\n/) : [];
  let idx = lines.findIndex((l) => l.startsWith('resourcePacks:'));
  let packs = ['vanilla'];
  if (idx !== -1) {
    const m = lines[idx].match(/^resourcePacks:\[(.*)\]$/);
    if (m) {
      try {
        packs = JSON.parse(`[${m[1]}]`);
      } catch {
        packs = ['vanilla'];
      }
    }
  }
  packs = packs.filter((p) => p !== LUMORA_MENU_PACK_ENTRY);
  if (enable) {
    if (!packs.includes('vanilla')) packs.unshift('vanilla');
    const vanillaIdx = packs.indexOf('vanilla');
    // Kullanıcının kendi kaynak paketlerinin ALTINDA kalsın ki kullanıcı seçimleri ezilmesin
    packs.splice(vanillaIdx + 1, 0, LUMORA_MENU_PACK_ENTRY);
  }
  const newLine = `resourcePacks:${JSON.stringify(packs)}`;
  if (idx !== -1) lines[idx] = newLine;
  else lines.push(newLine);

  // Minecraft 26.x / 1.21.9+ incompatibleResourcePacks listesinden de temizle ki oyun açılınca anında aktif olsun!
  const incIdx = lines.findIndex((l) => l.startsWith('incompatibleResourcePacks:'));
  if (incIdx !== -1) {
    const mInc = lines[incIdx].match(/^incompatibleResourcePacks:\[(.*)\]$/);
    if (mInc) {
      try {
        const incList = JSON.parse(`[${mInc[1]}]`).filter((p) => p !== LUMORA_MENU_PACK_ENTRY);
        lines[incIdx] = `incompatibleResourcePacks:${JSON.stringify(incList)}`;
      } catch {}
    }
  }

  fs.mkdirSync(path.dirname(optionsPath), { recursive: true });
  fs.writeFileSync(optionsPath, lines.filter((l, i, arr) => i < arr.length - 1 || l !== '').join('\n') + '\n', 'utf8');
}

ipcMain.handle('menuPack:status', (_e, { instanceId }) => {
  try {
    const instDir = getInstanceDir(instanceId || 'default-vanilla');
    const zipExists = fs.existsSync(path.join(instDir, 'resourcepacks', LUMORA_MENU_PACK_FILE));
    const packs = readResourcePacksFromOptions(path.join(instDir, 'options.txt'));
    const fmActive =
      hasFancyMenuInstalled(instDir) &&
      fs.existsSync(path.join(instDir, 'config', 'fancymenu', 'customization', LUMORA_FM_LAYOUT_FILE));
    return {
      ok: true,
      enabled: zipExists && packs.includes(LUMORA_MENU_PACK_ENTRY),
      clientUiActive: fmActive
    };
  } catch {
    return { ok: true, enabled: false, clientUiActive: false };
  }
});

ipcMain.handle('menuPack:toggle', async (_e, { instanceId, enabled }) => {
  try {
    const inst = loadInstances().find((x) => x.id === (instanceId || 'default-vanilla'));
    const instDir = getInstanceDir(instanceId || 'default-vanilla');
    const zipPath = path.join(instDir, 'resourcepacks', LUMORA_MENU_PACK_FILE);
    const optionsPath = path.join(instDir, 'options.txt');
    const fmLayoutPath = path.join(instDir, 'config', 'fancymenu', 'customization', LUMORA_FM_LAYOUT_FILE);

    let clientUiInstalled = false;
    if (enabled) {
      const s = loadSettings();
      const palette = getInGameThemePalette(s.theme, s.neonEffectsEnabled);
      buildLumoraMenuPackZip(zipPath, palette);
      setMenuPackInOptions(optionsPath, true);

      // Modlu profilde LabyMod/Badlion tarzı FancyMenu v3 düzeni + açılış animasyonunu kur
      if (inst && inst.loader && inst.loader !== 'vanilla' && inst.loader !== 'optifine') {
        try {
          if (!hasFancyMenuInstalled(instDir)) {
            await installModrinthProject({
              instance: inst,
              projectId: 'fancymenu',
              title: 'FancyMenu',
              iconUrl: null,
              author: 'Keksuccino',
              projectType: 'mod'
            });
          }
          if (hasFancyMenuInstalled(instDir)) {
            writeLumoraFancyMenuLayout(instDir, palette);
            clientUiInstalled = true;
          }
        } catch (fmErr) {
          send('game:log', {
            level: 'debug',
            msg: `[Lumora Client UI]: FancyMenu kurulamadı (${fmErr.message}), v2 Resource Pack ile devam ediliyor.`
          });
        }
      }
    } else {
      setMenuPackInOptions(optionsPath, false);
      if (fs.existsSync(zipPath)) {
        try {
          fs.unlinkSync(zipPath);
        } catch {}
      }
      if (fs.existsSync(fmLayoutPath)) {
        try {
          fs.unlinkSync(fmLayoutPath);
        } catch {}
      }
    }
    return { ok: true, enabled: !!enabled, clientUiActive: clientUiInstalled };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// ---------------- Resmi Minecraft Haberleri & Yama Notları Akışı ----------------
let newsCache = { ts: 0, items: [] };

function stripHtmlClean(html) {
  return String(html || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:p|div|li|h[1-6])>/gi, '\n')
    .replace(/<li>/gi, '• ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

ipcMain.handle('news:fetch', async (_e, { force = false } = {}) => {
  try {
    if (!force && newsCache.items.length > 0 && Date.now() - newsCache.ts < 15 * 60 * 1000) {
      return { ok: true, items: newsCache.items };
    }
    const res = await fetch('https://launchercontent.mojang.com/v2/javaPatchNotes.json', {
      headers: { 'User-Agent': USER_AGENT }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const entries = Array.isArray(json.entries) ? json.entries.slice(0, 12) : [];
    const items = entries.map((e) => {
      const rawImg = e.image && e.image.url ? e.image.url : '';
      const imageUrl = rawImg
        ? rawImg.startsWith('http')
          ? rawImg
          : `https://launchercontent.mojang.com${rawImg}`
        : '';
      const plain = stripHtmlClean(e.body || e.shortText || '');
      return {
        id: e.id || e.version || e.title,
        title: e.title || 'Minecraft Update',
        version: e.version || '',
        type: e.type || 'release',
        imageUrl,
        summary: e.shortText || plain.split('\n')[0] || '',
        body: plain
      };
    });
    newsCache = { ts: Date.now(), items };
    return { ok: true, items };
  } catch (err) {
    return { ok: false, items: newsCache.items || [], error: err.message || String(err) };
  }
});
