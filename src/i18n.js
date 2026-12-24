// ============================================================
//  Lumora Launcher - Çoklu Dil Sistemi (i18n)
//  Desteklenen Diller: TR, EN, DE, ES, RU, FR, PT
// ============================================================
(function () {
  const TRANSLATIONS = {
    tr: {
      // Menü & Genel
      nav_home: 'Oyna',
      nav_instances: 'Profiller',
      nav_modrinth: 'Modrinth',
      nav_servers: 'Sunucular',
      nav_appearance: 'Görünüm',
      nav_settings: 'Ayarlar',
      nav_updates: 'Güncelle',
      nav_console: 'Konsol',
      nav_folder: 'Klasör',

      // Ana Sayfa
      hero_title_html: 'Maceraya <span class="gradient-text">hazır mısın?</span>',
      hero_sub: 'İzole profilini seç, Modrinth\'ten modlarını ekle ve tek tıkla oyuna gir.',
      beta_hero: '🧪 BETA ÖNİZLEME SÜRÜMÜ',
      acc_label: 'Oyuncu Hesabı',
      auth_offline: 'Çevrimdışı',
      auth_ms: '🟢 Microsoft (Orijinal)',
      inst_label: 'Aktif Profil (Instance)',
      manage_inst: 'Profilleri Yönet →',
      play_btn: 'OYNA',
      stat_loader: 'Yükleyici',
      stat_mods: 'Kurulu İçerik',
      stat_ram: 'RAM & Java',
      stat_theme: 'Tema',
      pill_offline: 'ÇEVRİMDIŞI',
      pill_original: '✓ ORİJİNAL',
      greetings: ['İyi geceler', 'Günaydın', 'İyi günler', 'İyi akşamlar'],
      greeting_anon: 'Hoş geldin!',
      theme_names: { aurora: 'Aurora', emerald: 'Zümrüt', nether: 'Nether', cyber: 'Cyberpunk', frost: 'Buzul' },

      // Profiller
      inst_page_title: 'İzole Profiller (Instances)',
      inst_page_sub: 'Her profil kendi bağımsız <code>mods</code>, <code>saves</code>, <code>shaderpacks</code> ve <code>config</code> klasörüne sahiptir.',
      btn_import_wizard: '📥 Başka Launcher\'dan Aktar',
      btn_import_mrpack: '📦 .mrpack İçe Aktar',
      btn_new_inst: '+ YENİ PROFİL OLUŞTUR',
      tab_mod: '🧩 Modlar',
      tab_shader: '✨ Shader',
      tab_resourcepack: '🎨 Kaynak Paketleri',
      tab_worlds: '🌍 Dünyalar & Yedekler',
      tab_screenshots: '📸 Ekran Görüntüleri',
      tab_configs: '⚙️ Config & Ayarlar',
      btn_dup_inst: '📋 Profili Çoğalt',
      btn_fps_pack: '⚡ Tek Tıkla FPS Paketi Kur',
      btn_check_mods: '🔄 Mod Güncellemelerini Denetle',
      btn_export_mrpack: '📤 .mrpack Dışa Aktar',
      btn_open_mr: '+ Modrinth\'ten Ekle',
      btn_open_folder: 'Klasörü Aç',

      // Modrinth
      mr_page_title: 'Modrinth İçerik Mağazası',
      mr_page_sub: 'Tarayıcıya gerek kalmadan doğrudan aktif profiline mod, shader veya kaynak paketi indir.',
      mr_target: 'Hedef Profil:',
      mr_tab_mod: '🧩 Modlar',
      mr_tab_modpack: '📦 Modpack (.mrpack)',
      mr_tab_shader: '✨ Shader',
      mr_tab_rp: '🎨 Kaynak Paketi',
      mr_search_ph: 'Mod, shader veya kaynak paketi ara (örn: Sodium, Iris, Complementary, Fresh Animations)...',
      mr_search_btn: 'ARA',

      // Sunucular
      srv_page_title: 'Sunucu Listesi & Hızlı Bağlan',
      srv_page_sub: 'Favori sunucularının canlı ping ve oyuncu sayısını gör, tek tıkla doğrudan sunucuya bağlan.',
      srv_refresh: '🔄 Tümünü Yenile',
      srv_name_label: 'Sunucu Adı',
      srv_name_ph: 'Örn: Favori Survival Sunucum',
      srv_addr_label: 'Sunucu Adresi (IP / Domain)',
      srv_addr_ph: 'Örn: mc.hypixel.net veya 127.0.0.1:25565',
      srv_add_btn: '+ SUNUCU EKLE',

      // Görünüm
      app_page_title: 'Görünüm ve Arayüz Tasarımı',
      app_themes_title: 'Renk Temaları',
      app_themes_sub: 'Launcher\'ın atmosferini ve ışıklandırmasını anında değiştir',
      app_layouts_title: 'Arayüz Düzeni (Layout)',
      app_layouts_sub: 'Ana sayfanın ve menülerin yerleşim tarzını seç',
      app_anim_title: 'Animasyonlar',
      app_splash_title: 'Açılış Animasyonu',
      app_replay_splash: 'Şimdi Önizle',

      // Ayarlar
      set_page_title: 'Oyun & Sistem Ayarları',
      set_ram: 'Bellek (RAM)',
      set_java: 'Java',
      set_scan_java: 'Yeniden tara',
      set_pick_java: 'Gözat... (javaw.exe seç)',
      set_screen: 'Ekran',
      set_fullscreen: 'Tam ekran',
      set_width: 'Genişlik',
      set_height: 'Yükseklik',
      set_launcher: 'Launcher & Entegrasyonlar',
      set_advanced: 'Gelişmiş',
      set_saved: '✓ Kaydedildi',

      // Güncellemeler & Konsol & Skin Stüdyosu
      upd_page_title: 'Güncellemeler & Açık Kaynak',
      upd_check_btn: 'GÜNCELLEMELERİ DENETLE',
      con_page_title: 'Konsol & Akıllı Çökme Analizi',
      con_analyze: '🔍 Akıllı Çökme & Log Analizi',
      con_share: '🔗 Logu Paylaş (mclo.gs)',
      con_clear: 'Temizle',
      skin_studio_badge: '👕 Skin & Karakter Stüdyosu',
      skin_studio_title: 'Dahili 3B Görünüm & Alex/Steve Skin Yönetimi',
      skin_use_name: '✓ Bu İsmi Kullan',
      skin_dl_png: '⬇ Skin (.png) İndir'
    },

    en: {
      nav_home: 'Play',
      nav_instances: 'Profiles',
      nav_modrinth: 'Modrinth',
      nav_servers: 'Servers',
      nav_appearance: 'Themes',
      nav_settings: 'Settings',
      nav_updates: 'Updates',
      nav_console: 'Console',
      nav_folder: 'Folder',

      hero_title_html: 'Ready for <span class="gradient-text">adventure?</span>',
      hero_sub: 'Pick an isolated instance, install mods directly from Modrinth, and launch in one click.',
      beta_hero: '🧪 BETA PREVIEW BUILD',
      acc_label: 'Player Account',
      auth_offline: 'Offline',
      auth_ms: '🟢 Microsoft (Premium)',
      inst_label: 'Active Profile (Instance)',
      manage_inst: 'Manage Profiles →',
      play_btn: 'PLAY',
      stat_loader: 'Loader',
      stat_mods: 'Installed Content',
      stat_ram: 'RAM & Java',
      stat_theme: 'Theme',
      pill_offline: 'OFFLINE',
      pill_original: '✓ PREMIUM',
      greetings: ['Good night', 'Good morning', 'Good afternoon', 'Good evening'],
      greeting_anon: 'Welcome back!',
      theme_names: { aurora: 'Aurora', emerald: 'Emerald', nether: 'Nether', cyber: 'Cyberpunk', frost: 'Frost' },

      inst_page_title: 'Isolated Profiles (Instances)',
      inst_page_sub: 'Every profile keeps its own separate <code>mods</code>, <code>saves</code>, <code>shaderpacks</code>, and <code>config</code> folders.',
      btn_import_wizard: '📥 Import from Launcher',
      btn_import_mrpack: '📦 Import .mrpack',
      btn_new_inst: '+ CREATE NEW PROFILE',
      tab_mod: '🧩 Mods',
      tab_shader: '✨ Shaders',
      tab_resourcepack: '🎨 Resource Packs',
      tab_worlds: '🌍 Worlds & Backups',
      tab_screenshots: '📸 Screenshots',
      tab_configs: '⚙️ Configs & Options',
      btn_dup_inst: '📋 Duplicate Profile',
      btn_fps_pack: '⚡ 1-Click FPS Pack',
      btn_check_mods: '🔄 Check Mod Updates',
      btn_export_mrpack: '📤 Export .mrpack',
      btn_open_mr: '+ Add from Modrinth',
      btn_open_folder: 'Open Folder',

      mr_page_title: 'Modrinth Content Store',
      mr_page_sub: 'Download mods, modpacks, shaders, and resource packs straight into your active profile.',
      mr_target: 'Target Profile:',
      mr_tab_mod: '🧩 Mods',
      mr_tab_modpack: '📦 Modpacks (.mrpack)',
      mr_tab_shader: '✨ Shaders',
      mr_tab_rp: '🎨 Resource Packs',
      mr_search_ph: 'Search mods, shaders or resource packs (e.g. Sodium, Iris, Complementary)...',
      mr_search_btn: 'SEARCH',

      srv_page_title: 'Server List & Quick Join',
      srv_page_sub: 'Monitor live player count and latency, and connect directly with one click.',
      srv_refresh: '🔄 Refresh All',
      srv_name_label: 'Server Name',
      srv_name_ph: 'e.g. Favorite Survival Server',
      srv_addr_label: 'Server Address (IP / Domain)',
      srv_addr_ph: 'e.g. mc.hypixel.net or 127.0.0.1:25565',
      srv_add_btn: '+ ADD SERVER',

      app_page_title: 'Appearance & UI Design',
      app_themes_title: 'Color Themes',
      app_themes_sub: 'Switch launcher atmosphere and glow palette instantly',
      app_layouts_title: 'Interface Layout',
      app_layouts_sub: 'Choose how the home page and navigation bar are arranged',
      app_anim_title: 'Animations',
      app_splash_title: 'Startup Intro',
      app_replay_splash: 'Preview Now',

      set_page_title: 'Game & System Settings',
      set_ram: 'Memory (RAM)',
      set_java: 'Java Runtime',
      set_scan_java: 'Rescan',
      set_pick_java: 'Browse... (select javaw.exe)',
      set_screen: 'Display',
      set_fullscreen: 'Fullscreen',
      set_width: 'Width',
      set_height: 'Height',
      set_launcher: 'Launcher & Integrations',
      set_advanced: 'Advanced',
      set_saved: '✓ Saved',

      upd_page_title: 'Updates & Open Source',
      upd_check_btn: 'CHECK FOR UPDATES',
      con_page_title: 'Console & Smart Crash Analyzer',
      con_analyze: '🔍 Smart Crash & Log Analysis',
      con_share: '🔗 Share Log (mclo.gs)',
      con_clear: 'Clear',
      skin_studio_badge: '👕 Skin & Character Studio',
      skin_studio_title: 'Built-in 3D Viewer & Alex/Steve Skin Manager',
      skin_use_name: '✓ Use This Username',
      skin_dl_png: '⬇ Download Skin (.png)'
    },

    de: {
      nav_home: 'Spielen',
      nav_instances: 'Profile',
      nav_modrinth: 'Modrinth',
      nav_servers: 'Server',
      nav_appearance: 'Design',
      nav_settings: 'Einstell.',
      nav_updates: 'Updates',
      nav_console: 'Konsole',
      nav_folder: 'Ordner',

      hero_title_html: 'Bereit für das <span class="gradient-text">Abenteuer?</span>',
      hero_sub: 'Wähle ein isoliertes Profil, installiere Mods über Modrinth und starte mit einem Klick.',
      beta_hero: '🧪 BETA-VORSCHAUVERSION',
      acc_label: 'Spielerkonto',
      auth_offline: 'Offline',
      auth_ms: '🟢 Microsoft (Original)',
      inst_label: 'Aktives Profil (Instanz)',
      manage_inst: 'Profile verwalten →',
      play_btn: 'SPIELEN',
      stat_loader: 'Mod-Loader',
      stat_mods: 'Installiert',
      stat_ram: 'RAM & Java',
      stat_theme: 'Design',
      pill_offline: 'OFFLINE',
      pill_original: '✓ PREMIUM',
      greetings: ['Gute Nacht', 'Guten Morgen', 'Guten Tag', 'Guten Abend'],
      greeting_anon: 'Willkommen zurück!',
      theme_names: { aurora: 'Aurora', emerald: 'Smaragd', nether: 'Nether', cyber: 'Cyberpunk', frost: 'Frost' },

      inst_page_title: 'Isolierte Profile (Instanzen)',
      inst_page_sub: 'Jedes Profil besitzt eigene <code>mods</code>-, <code>saves</code>-, <code>shaderpacks</code>- und <code>config</code>-Ordner.',
      btn_import_wizard: '📥 Aus Launcher importieren',
      btn_import_mrpack: '📦 .mrpack importieren',
      btn_new_inst: '+ NEUES PROFIL',
      tab_mod: '🧩 Mods',
      tab_shader: '✨ Shader',
      tab_resourcepack: '🎨 Ressourcenpakete',
      tab_worlds: '🌍 Welten & Backups',
      tab_screenshots: '📸 Screenshots',
      tab_configs: '⚙️ Config & Optionen',
      btn_dup_inst: '📋 Duplizieren',
      btn_fps_pack: '⚡ 1-Klick FPS-Paket',
      btn_check_mods: '🔄 Mod-Updates prüfen',
      btn_export_mrpack: '📤 .mrpack exportieren',
      btn_open_mr: '+ Von Modrinth',
      btn_open_folder: 'Ordner öffnen',

      mr_page_title: 'Modrinth Store',
      mr_page_sub: 'Lade Mods, Modpacks, Shader und Ressourcenpakete direkt in dein Profil.',
      mr_target: 'Zielprofil:',
      mr_tab_mod: '🧩 Mods',
      mr_tab_modpack: '📦 Modpacks (.mrpack)',
      mr_tab_shader: '✨ Shader',
      mr_tab_rp: '🎨 Ressourcenpakete',
      mr_search_ph: 'Mods, Shader oder Pakete suchen...',
      mr_search_btn: 'SUCHEN',

      srv_page_title: 'Serverliste & Schnellbeitritt',
      srv_page_sub: 'Live-Ping und Spielerzahlen prüfen, mit einem Klick direkt verbinden.',
      srv_refresh: '🔄 Alle aktualisieren',
      srv_name_label: 'Servername',
      srv_name_ph: 'z.B. Mein Survival-Server',
      srv_addr_label: 'Serveradresse (IP / Domain)',
      srv_addr_ph: 'z.B. mc.hypixel.net',
      srv_add_btn: '+ HINZUFÜGEN',

      app_page_title: 'Erscheinungsbild & Design',
      app_themes_title: 'Farbthemen',
      app_themes_sub: 'Passe Atmosphäre und Farben des Launchers sofort an',
      app_layouts_title: 'Layout-Stil',
      app_layouts_sub: 'Wähle die Anordnung von Startseite und Navigation',
      app_anim_title: 'Animationen',
      app_splash_title: 'Startanimation',
      app_replay_splash: 'Vorschau',

      set_page_title: 'Spiel- & Systemeinstellungen',
      set_ram: 'Arbeitsspeicher (RAM)',
      set_java: 'Java-Laufzeit',
      set_scan_java: 'Neu scannen',
      set_pick_java: 'Durchsuchen... (javaw.exe)',
      set_screen: 'Bildschirm',
      set_fullscreen: 'Vollbild',
      set_width: 'Breite',
      set_height: 'Höhe',
      set_launcher: 'Launcher & Integrationen',
      set_advanced: 'Erweitert',
      set_saved: '✓ Gespeichert',

      upd_page_title: 'Updates & Open Source',
      upd_check_btn: 'NACH UPDATES SUCHEN',
      con_page_title: 'Konsole & Absturzanalyse',
      con_analyze: '🔍 Absturz & Log analysieren',
      con_share: '🔗 Log teilen (mclo.gs)',
      con_clear: 'Leeren',
      skin_studio_badge: '👕 Skin- & Charakterstudio',
      skin_studio_title: '3D-Vorschau & Alex/Steve Skin-Verwaltung',
      skin_use_name: '✓ Namen verwenden',
      skin_dl_png: '⬇ Skin (.png) laden'
    },

    es: {
      nav_home: 'Jugar',
      nav_instances: 'Perfiles',
      nav_modrinth: 'Modrinth',
      nav_servers: 'Servidores',
      nav_appearance: 'Aspecto',
      nav_settings: 'Ajustes',
      nav_updates: 'Actualizar',
      nav_console: 'Consola',
      nav_folder: 'Carpeta',

      hero_title_html: '¿Listo para la <span class="gradient-text">aventura?</span>',
      hero_sub: 'Elige un perfil aislado, instala mods desde Modrinth y juega en un clic.',
      beta_hero: '🧪 VERSIÓN BETA PREVIEW',
      acc_label: 'Cuenta de Jugador',
      auth_offline: 'Sin conexión',
      auth_ms: '🟢 Microsoft (Original)',
      inst_label: 'Perfil Activo (Instancia)',
      manage_inst: 'Gestionar Perfiles →',
      play_btn: 'JUGAR',
      stat_loader: 'Cargador',
      stat_mods: 'Contenido',
      stat_ram: 'RAM y Java',
      stat_theme: 'Tema',
      pill_offline: 'OFFLINE',
      pill_original: '✓ PREMIUM',
      greetings: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Buenas noches'],
      greeting_anon: '¡Bienvenido de nuevo!',
      theme_names: { aurora: 'Aurora', emerald: 'Esmeralda', nether: 'Nether', cyber: 'Cyberpunk', frost: 'Escarcha' },

      inst_page_title: 'Perfiles Aislados (Instancias)',
      inst_page_sub: 'Cada perfil mantiene sus propias carpetas <code>mods</code>, <code>saves</code>, <code>shaderpacks</code> y <code>config</code>.',
      btn_import_wizard: '📥 Importar de Launcher',
      btn_import_mrpack: '📦 Importar .mrpack',
      btn_new_inst: '+ CREAR PERFIL',
      tab_mod: '🧩 Mods',
      tab_shader: '✨ Shaders',
      tab_resourcepack: '🎨 Paquetes de Recursos',
      tab_worlds: '🌍 Mundos y Copias',
      tab_screenshots: '📸 Capturas',
      tab_configs: '⚙️ Config y Opciones',
      btn_dup_inst: '📋 Duplicar Perfil',
      btn_fps_pack: '⚡ Pack FPS (1 clic)',
      btn_check_mods: '🔄 Buscar Actualizaciones',
      btn_export_mrpack: '📤 Exportar .mrpack',
      btn_open_mr: '+ Añadir de Modrinth',
      btn_open_folder: 'Abrir Carpeta',

      mr_page_title: 'Tienda Modrinth',
      mr_page_sub: 'Descarga mods, modpacks, shaders y paquetes directamente en tu perfil.',
      mr_target: 'Perfil destino:',
      mr_tab_mod: '🧩 Mods',
      mr_tab_modpack: '📦 Modpacks (.mrpack)',
      mr_tab_shader: '✨ Shaders',
      mr_tab_rp: '🎨 Texturas',
      mr_search_ph: 'Buscar mods, shaders o texturas (ej. Sodium, Iris)...',
      mr_search_btn: 'BUSCAR',

      srv_page_title: 'Servidores y Conexión Rápida',
      srv_page_sub: 'Ve el ping en vivo y jugadores conectados, y entra en un clic.',
      srv_refresh: '🔄 Actualizar Todo',
      srv_name_label: 'Nombre del Servidor',
      srv_name_ph: 'Ej. Mi Servidor Survival',
      srv_addr_label: 'Dirección (IP / Dominio)',
      srv_addr_ph: 'Ej. mc.hypixel.net',
      srv_add_btn: '+ AÑADIR SERVIDOR',

      app_page_title: 'Apariencia e Interfaz',
      app_themes_title: 'Temas de Color',
      app_themes_sub: 'Cambia la iluminación y colores del launcher al instante',
      app_layouts_title: 'Diseño (Layout)',
      app_layouts_sub: 'Elige la distribución de la pantalla principal',
      app_anim_title: 'Animaciones',
      app_splash_title: 'Animación de Inicio',
      app_replay_splash: 'Vista Previa',

      set_page_title: 'Ajustes del Juego y Sistema',
      set_ram: 'Memoria (RAM)',
      set_java: 'Java',
      set_scan_java: 'Reescanear',
      set_pick_java: 'Examinar... (javaw.exe)',
      set_screen: 'Pantalla',
      set_fullscreen: 'Pantalla completa',
      set_width: 'Ancho',
      set_height: 'Alto',
      set_launcher: 'Launcher e Integraciones',
      set_advanced: 'Avanzado',
      set_saved: '✓ Guardado',

      upd_page_title: 'Actualizaciones y Código Abierto',
      upd_check_btn: 'BUSCAR ACTUALIZACIONES',
      con_page_title: 'Consola y Analizador de Fallos',
      con_analyze: '🔍 Analizar Fallos y Logs',
      con_share: '🔗 Compartir Log (mclo.gs)',
      con_clear: 'Limpiar',
      skin_studio_badge: '👕 Estudio de Skin 3D',
      skin_studio_title: 'Vista 3D Integrada y Gestor Alex/Steve',
      skin_use_name: '✓ Usar Este Nombre',
      skin_dl_png: '⬇ Descargar Skin (.png)'
    },

    ru: {
      nav_home: 'Играть',
      nav_instances: 'Профили',
      nav_modrinth: 'Modrinth',
      nav_servers: 'Серверы',
      nav_appearance: 'Вид',
      nav_settings: 'Настр.',
      nav_updates: 'Обновл.',
      nav_console: 'Консоль',
      nav_folder: 'Папка',

      hero_title_html: 'Готовы к <span class="gradient-text">приключениям?</span>',
      hero_sub: 'Выберите изолированный профиль, установите моды с Modrinth и запускайте в один клик.',
      beta_hero: '🧪 БЕТА-ВЕРСИЯ (PREVIEW)',
      acc_label: 'Аккаунт игрока',
      auth_offline: 'Офлайн',
      auth_ms: '🟢 Microsoft (Лицензия)',
      inst_label: 'Активный профиль',
      manage_inst: 'Управление профилями →',
      play_btn: 'ИГРАТЬ',
      stat_loader: 'Загрузчик',
      stat_mods: 'Контент',
      stat_ram: 'ОЗУ и Java',
      stat_theme: 'Тема',
      pill_offline: 'ОФЛАЙН',
      pill_original: '✓ ЛИЦЕНЗИЯ',
      greetings: ['Доброй ночи', 'Доброе утро', 'Добрый день', 'Добрый вечер'],
      greeting_anon: 'С возвращением!',
      theme_names: { aurora: 'Аврора', emerald: 'Изумруд', nether: 'Незер', cyber: 'Киберпанк', frost: 'Лёд' },

      inst_page_title: 'Изолированные профили',
      inst_page_sub: 'У каждого профиля свои папки <code>mods</code>, <code>saves</code>, <code>shaderpacks</code> и <code>config</code>.',
      btn_import_wizard: '📥 Импорт из лаунчера',
      btn_import_mrpack: '📦 Импорт .mrpack',
      btn_new_inst: '+ СОЗДАТЬ ПРОФИЛЬ',
      tab_mod: '🧩 Моды',
      tab_shader: '✨ Шейдеры',
      tab_resourcepack: '🎨 Ресурспаки',
      tab_worlds: '🌍 Миры и бэкапы',
      tab_screenshots: '📸 Скриншоты',
      tab_configs: '⚙️ Конфиги',
      btn_dup_inst: '📋 Дублировать',
      btn_fps_pack: '⚡ FPS-пакет (1 клик)',
      btn_check_mods: '🔄 Обновить моды',
      btn_export_mrpack: '📤 Экспорт .mrpack',
      btn_open_mr: '+ Из Modrinth',
      btn_open_folder: 'Открыть папку',

      mr_page_title: 'Каталог Modrinth',
      mr_page_sub: 'Устанавливайте моды, сборки, шейдеры и ресурспаки напрямую в профиль.',
      mr_target: 'Профиль:',
      mr_tab_mod: '🧩 Моды',
      mr_tab_modpack: '📦 Сборки (.mrpack)',
      mr_tab_shader: '✨ Шейдеры',
      mr_tab_rp: '🎨 Ресурспаки',
      mr_search_ph: 'Поиск модов, шейдеров или текстур (напр. Sodium, Iris)...',
      mr_search_btn: 'ПОИСК',

      srv_page_title: 'Список серверов и быстрый вход',
      srv_page_sub: 'Живой пинг, онлайн игроков и подключение к серверу в один клик.',
      srv_refresh: '🔄 Обновить все',
      srv_name_label: 'Название сервера',
      srv_name_ph: 'Напр.: Любимый сервер',
      srv_addr_label: 'Адрес (IP / Домен)',
      srv_addr_ph: 'Напр.: mc.hypixel.net',
      srv_add_btn: '+ ДОБАВИТЬ',

      app_page_title: 'Внешний вид и темы',
      app_themes_title: 'Цветовые темы',
      app_themes_sub: 'Мгновенно меняйте атмосферу и подсветку лаунчера',
      app_layouts_title: 'Макет интерфейса',
      app_layouts_sub: 'Выберите расположение главного экрана и меню',
      app_anim_title: 'Анимации',
      app_splash_title: 'Заставка запуска',
      app_replay_splash: 'Предпросмотр',

      set_page_title: 'Настройки игры и системы',
      set_ram: 'Память (ОЗУ)',
      set_java: 'Java',
      set_scan_java: 'Найти снова',
      set_pick_java: 'Обзор... (javaw.exe)',
      set_screen: 'Экран',
      set_fullscreen: 'На весь экран',
      set_width: 'Ширина',
      set_height: 'Высота',
      set_launcher: 'Лаунчер и интеграции',
      set_advanced: 'Дополнительно',
      set_saved: '✓ Сохранено',

      upd_page_title: 'Обновления и Open Source',
      upd_check_btn: 'ПРОВЕРИТЬ ОБНОВЛЕНИЯ',
      con_page_title: 'Консоль и анализ сбоев',
      con_analyze: '🔍 Анализ сбоя и логов',
      con_share: '🔗 Поделиться логом (mclo.gs)',
      con_clear: 'Очистить',
      skin_studio_badge: '👕 3D Студия скинов',
      skin_studio_title: 'Встроенный 3D-просмотр и скины Alex/Steve',
      skin_use_name: '✓ Использовать ник',
      skin_dl_png: '⬇ Скачать скин (.png)'
    },

    fr: {
      nav_home: 'Jouer',
      nav_instances: 'Profils',
      nav_modrinth: 'Modrinth',
      nav_servers: 'Serveurs',
      nav_appearance: 'Apparence',
      nav_settings: 'Réglages',
      nav_updates: 'Mises à jour',
      nav_console: 'Console',
      nav_folder: 'Dossier',

      hero_title_html: 'Prêt pour <span class="gradient-text">l\'aventure ?</span>',
      hero_sub: 'Choisissez un profil isolé, ajoutez des mods via Modrinth et jouez en un clic.',
      beta_hero: '🧪 VERSION BÊTA PREVIEW',
      acc_label: 'Compte Joueur',
      auth_offline: 'Hors-ligne',
      auth_ms: '🟢 Microsoft (Officiel)',
      inst_label: 'Profil Actif (Instance)',
      manage_inst: 'Gérer les Profils →',
      play_btn: 'JOUER',
      stat_loader: 'Chargeur',
      stat_mods: 'Contenu',
      stat_ram: 'RAM & Java',
      stat_theme: 'Thème',
      pill_offline: 'HORS-LIGNE',
      pill_original: '✓ OFFICIEL',
      greetings: ['Bonne nuit', 'Bonjour', 'Bon après-midi', 'Bonsoir'],
      greeting_anon: 'Bon retour !',
      theme_names: { aurora: 'Aurore', emerald: 'Émeraude', nether: 'Nether', cyber: 'Cyberpunk', frost: 'Givre' },

      inst_page_title: 'Profils Isolés (Instances)',
      inst_page_sub: 'Chaque profil possède ses propres dossiers <code>mods</code>, <code>saves</code>, <code>shaderpacks</code> et <code>config</code>.',
      btn_import_wizard: '📥 Importer d\'un Launcher',
      btn_import_mrpack: '📦 Importer .mrpack',
      btn_new_inst: '+ NOUVEAU PROFIL',
      tab_mod: '🧩 Mods',
      tab_shader: '✨ Shaders',
      tab_resourcepack: '🎨 Packs de Ressources',
      tab_worlds: '🌍 Mondes & Sauvegardes',
      tab_screenshots: '📸 Captures',
      tab_configs: '⚙️ Config & Options',
      btn_dup_inst: '📋 Dupliquer',
      btn_fps_pack: '⚡ Pack FPS (1 clic)',
      btn_check_mods: '🔄 MàJ des Mods',
      btn_export_mrpack: '📤 Exporter .mrpack',
      btn_open_mr: '+ Ajouter Modrinth',
      btn_open_folder: 'Ouvrir Dossier',

      mr_page_title: 'Boutique Modrinth',
      mr_page_sub: 'Téléchargez mods, modpacks, shaders et packs directement dans votre profil.',
      mr_target: 'Profil cible :',
      mr_tab_mod: '🧩 Mods',
      mr_tab_modpack: '📦 Modpacks (.mrpack)',
      mr_tab_shader: '✨ Shaders',
      mr_tab_rp: '🎨 Packs de Ressources',
      mr_search_ph: 'Rechercher un mod, shader ou pack...',
      mr_search_btn: 'CHERCHER',

      srv_page_title: 'Serveurs & Connexion Rapide',
      srv_page_sub: 'Affichez le ping en direct et rejoignez le serveur en un clic.',
      srv_refresh: '🔄 Tout actualiser',
      srv_name_label: 'Nom du Serveur',
      srv_name_ph: 'Ex : Mon Serveur Survie',
      srv_addr_label: 'Adresse (IP / Domaine)',
      srv_addr_ph: 'Ex : mc.hypixel.net',
      srv_add_btn: '+ AJOUTER',

      app_page_title: 'Apparence & Design',
      app_themes_title: 'Thèmes de Couleurs',
      app_themes_sub: 'Changez instantanément les couleurs du launcher',
      app_layouts_title: 'Disposition (Layout)',
      app_layouts_sub: 'Choisissez la mise en page de l\'accueil',
      app_anim_title: 'Animations',
      app_splash_title: 'Animation d\'ouverture',
      app_replay_splash: 'Aperçu',

      set_page_title: 'Paramètres Jeu & Système',
      set_ram: 'Mémoire (RAM)',
      set_java: 'Java',
      set_scan_java: 'Rescanner',
      set_pick_java: 'Parcourir... (javaw.exe)',
      set_screen: 'Écran',
      set_fullscreen: 'Plein écran',
      set_width: 'Largeur',
      set_height: 'Hauteur',
      set_launcher: 'Launcher & Intégrations',
      set_advanced: 'Avancé',
      set_saved: '✓ Enregistré',

      upd_page_title: 'Mises à jour & Open Source',
      upd_check_btn: 'VÉRIFIER LES MISES À JOUR',
      con_page_title: 'Console & Analyseur de Crash',
      con_analyze: '🔍 Analyser Crash & Logs',
      con_share: '🔗 Partager Log (mclo.gs)',
      con_clear: 'Effacer',
      skin_studio_badge: '👕 Studio Skin 3D',
      skin_studio_title: 'Aperçu 3D & Gestionnaire Alex/Steve',
      skin_use_name: '✓ Utiliser ce Pseudo',
      skin_dl_png: '⬇ Télécharger (.png)'
    },

    pt: {
      nav_home: 'Jogar',
      nav_instances: 'Perfis',
      nav_modrinth: 'Modrinth',
      nav_servers: 'Servidores',
      nav_appearance: 'Visual',
      nav_settings: 'Ajustes',
      nav_updates: 'Atualizar',
      nav_console: 'Console',
      nav_folder: 'Pasta',

      hero_title_html: 'Pronto para a <span class="gradient-text">aventura?</span>',
      hero_sub: 'Escolha um perfil isolado, instale mods pelo Modrinth e jogue com um clique.',
      beta_hero: '🧪 VERSÃO BETA PREVIEW',
      acc_label: 'Conta do Jogador',
      auth_offline: 'Offline',
      auth_ms: '🟢 Microsoft (Original)',
      inst_label: 'Perfil Ativo (Instância)',
      manage_inst: 'Gerenciar Perfis →',
      play_btn: 'JOGAR',
      stat_loader: 'Carregador',
      stat_mods: 'Conteúdo',
      stat_ram: 'RAM & Java',
      stat_theme: 'Tema',
      pill_offline: 'OFFLINE',
      pill_original: '✓ ORIGINAL',
      greetings: ['Boa noite', 'Bom dia', 'Boa tarde', 'Boa noite'],
      greeting_anon: 'Bem-vindo!',
      theme_names: { aurora: 'Aurora', emerald: 'Esmeralda', nether: 'Nether', cyber: 'Cyberpunk', frost: 'Gelo' },

      inst_page_title: 'Perfis Isolados (Instâncias)',
      inst_page_sub: 'Cada perfil possui pastas separadas de <code>mods</code>, <code>saves</code>, <code>shaderpacks</code> e <code>config</code>.',
      btn_import_wizard: '📥 Importar de Launcher',
      btn_import_mrpack: '📦 Importar .mrpack',
      btn_new_inst: '+ CRIAR PERFIL',
      tab_mod: '🧩 Mods',
      tab_shader: '✨ Shaders',
      tab_resourcepack: '🎨 Texturas',
      tab_worlds: '🌍 Mundos & Backups',
      tab_screenshots: '📸 Capturas',
      tab_configs: '⚙️ Config & Opções',
      btn_dup_inst: '📋 Duplicar Perfil',
      btn_fps_pack: '⚡ Pacote FPS (1 clique)',
      btn_check_mods: '🔄 Atualizar Mods',
      btn_export_mrpack: '📤 Exportar .mrpack',
      btn_open_mr: '+ Modrinth',
      btn_open_folder: 'Abrir Pasta',

      mr_page_title: 'Loja Modrinth',
      mr_page_sub: 'Baixe mods, modpacks, shaders e texturas direto para o perfil ativo.',
      mr_target: 'Perfil alvo:',
      mr_tab_mod: '🧩 Mods',
      mr_tab_modpack: '📦 Modpacks (.mrpack)',
      mr_tab_shader: '✨ Shaders',
      mr_tab_rp: '🎨 Texturas',
      mr_search_ph: 'Buscar mods, shaders ou texturas (ex: Sodium, Iris)...',
      mr_search_btn: 'BUSCAR',

      srv_page_title: 'Lista de Servidores & Entrada Rápida',
      srv_page_sub: 'Veja o ping ao vivo e jogadores online e conecte com um clique.',
      srv_refresh: '🔄 Atualizar Tudo',
      srv_name_label: 'Nome do Servidor',
      srv_name_ph: 'Ex: Meu Servidor Survival',
      srv_addr_label: 'Endereço (IP / Domínio)',
      srv_addr_ph: 'Ex: mc.hypixel.net',
      srv_add_btn: '+ ADICIONAR',

      app_page_title: 'Aparência & Interface',
      app_themes_title: 'Temas de Cores',
      app_themes_sub: 'Altere o visual e o brilho do launcher na hora',
      app_layouts_title: 'Layout da Interface',
      app_layouts_sub: 'Escolha a organização dos menus e cartões',
      app_anim_title: 'Animações',
      app_splash_title: 'Animação Inicial',
      app_replay_splash: 'Visualizar',

      set_page_title: 'Configurações do Jogo & Sistema',
      set_ram: 'Memória (RAM)',
      set_java: 'Java',
      set_scan_java: 'Reescanear',
      set_pick_java: 'Procurar... (javaw.exe)',
      set_screen: 'Tela',
      set_fullscreen: 'Tela cheia',
      set_width: 'Largura',
      set_height: 'Altura',
      set_launcher: 'Launcher & Integrações',
      set_advanced: 'Avançado',
      set_saved: '✓ Salvo',

      upd_page_title: 'Atualizações & Open Source',
      upd_check_btn: 'VERIFICAR ATUALIZAÇÕES',
      con_page_title: 'Console & Análise de Falhas',
      con_analyze: '🔍 Analisar Crash & Logs',
      con_share: '🔗 Compartilhar Log (mclo.gs)',
      con_clear: 'Limpar',
      skin_studio_badge: '👕 Estúdio de Skin 3D',
      skin_studio_title: 'Visualizador 3D e Gerenciador Alex/Steve',
      skin_use_name: '✓ Usar Este Nome',
      skin_dl_png: '⬇ Baixar Skin (.png)'
    }
  };

  let activeLang = 'tr';

  const EXTRA_TRANSLATIONS = {
    tr: {
      mcat_all: 'Tümü',
      mcat_optimization: '⚡ Optimizasyon & FPS',
      mcat_utility: '🛠 Yardımcı (Utility)',
      mcat_worldgen: '🌍 Dünya Oluşumu',
      mcat_magic: '✨ Büyü & RPG',
      mcat_technology: '⚙️ Teknoloji',
      mcat_adventure: '🗡 Macera',
      mcat_decoration: '🏠 Dekorasyon',
      sort_downloads: 'En Çok İndirilen',
      sort_relevance: 'En Alakalı',
      sort_follows: 'En Çok Takip Edilen',
      sort_updated: 'Son Güncellenen',
      sort_newest: 'En Yeni',
      btn_install: 'İndir',
      btn_installed: '✓ Kurulu',
      btn_just_installed: '✓ Kuruldu',
      btn_installing: 'İndiriliyor...',
      btn_install_pack: 'Profil Olarak Kur',
      btn_installing_pack: 'Modpack Kuruluyor...',
      btn_pack_created: '✓ Profil Oluşturuldu',
      lbl_author: 'Yazar',
      lbl_downloads: 'indirme',
      mr_scanning: 'Modrinth havuzu taranıyor...',
      mr_no_results: 'Bu sürüm ({ver}) ve filtre için sonuç bulunamadı.',
      mr_showing: '{shown} / {total} içerik gösteriliyor',
      mr_zero: '0 sonuç',
      mr_load_more: 'Daha Fazla Göster ({shown} / {total})',
      mr_loading: '⏳ Yükleniyor...',
      btn_join: 'BAĞLAN ▶',
      lbl_querying: 'Sunucu durumu sorgulanıyor...',
      lbl_pinging: 'Ping...',
      lbl_online: 'Çevrimiçi',
      lbl_offline_srv: 'Çevrimdışı',
      lbl_closed_srv: '● Kapalı',
      lbl_srv_unreachable: 'Sunucuya şu an ulaşılamıyor.',
      lbl_players: 'oyuncu',
      srv_del_title: 'Sunucuyu Sil',
      srv_removed: '{name} listeden kaldırıldı',
      srv_need_addr: 'Lütfen geçerli bir sunucu IP veya adresi girin',
      lbl_never_played: 'Henüz oynanmadı',
      lbl_mins_played: '{n} dk oynandı',
      lbl_base_ready: '✓ Ana Sürüm Hazır',
      lbl_base_dl: '⬇ Ana Sürüm İndirilecek',
      lbl_base_installed_badge: '✓ Ana Sürüm ({ver}) Kurulu',
      lbl_base_missing_badge: '⚠ Ana Sürüm ({ver}) Kurulu Değil',
      btn_prep_base: '⬇ Ana Sürümü Şimdi İndir',
      btn_prep_busy: '⏳ {ver} İndiriliyor...',
      lbl_mods_short: 'Mod',
      lbl_shaders_short: 'Shader',
      lbl_ram_global: 'RAM: Genel Ayar',
      lbl_detail_installed: 'Kurulu İçerikler',
      lbl_iso_dir: 'İzole Klasör',
      lbl_version_pfx: 'Sürüm',
      empty_mods: 'Bu profilde henüz kurulu mod yok. "+ Modrinth\'ten Ekle" veya "⚡ Tek Tıkla FPS Paketi Kur" butonunu kullanabilirsin.',
      empty_other_pkg: 'Bu kategoride henüz kurulu paket bulunmuyor.',
      empty_worlds: 'Bu profilde henüz oluşturulmuş bir tek oyunculu dünya (saves) veya yedek bulunmuyor.',
      empty_screenshots: 'Bu profilde henüz çekilmiş bir ekran görüntüsü (F2) bulunmuyor.',
      empty_configs: 'Bu profilde henüz <code>options.txt</code> veya <code>config/</code> ayar dosyası yok. Oyun bir kez başlatıldığında otomatik oluşur.',
      btn_play_world: '▶ Bu Dünyaya Gir',
      btn_backup_world: '💾 ZIP Yedekle',
      btn_backing_up: 'Yedekleniyor...',
      btn_restore_backup: '↩ Geri Yükle',
      btn_edit_cfg: '✏️ Düzenle',
      lbl_world_backups: '📦 Kayıtlı Dünya Yedekleri ({n})',
      lbl_backup_archive: 'Yedek Arşivi',
      lbl_world_size: 'Boyut',
      lbl_world_last: 'Son oynama',
      lbl_updated_on: 'Güncelleme',
      btn_rename_inst: '✏️ Düzenle',
      lbl_edit_inst_name: 'Profil Adı',
      lbl_edit_inst_icon: 'Simge:',
      btn_save_short: 'KAYDET',
      btn_cancel_short: 'İptal',
      inst_updated: 'Profil güncellendi ✓',
      inst_need_name: 'Lütfen geçerli bir profil adı girin',
      drop_title: 'Dosyayı Buraya Bırak',
      drop_sub: '.jar (Mod), .zip (Shader / Kaynak Paketi) veya .mrpack (Modpack) dosyalarını otomatik kur',
      drop_hint: 'Hedef profil: {name}',
      drop_installing: 'Bırakılan dosyalar kuruluyor...',
      drop_done_mods: '{n} dosya ({name}) profiline kuruldu! 🎉',
      drop_done_pack: '"{name}" modpack profili kuruldu! 🎉',
      drop_no_valid: 'Desteklenen dosya bulunamadı (.jar, .zip, .mrpack)',
      hint_user_default: '3-16 karakter, harf, rakam ve _',
      hint_user_invalid: 'Sadece harf, rakam ve _ (3-16 karakter)',
      hint_user_ok: 'Kullanıcı adı uygun ✓',
      hint_ms_need: 'Oyuna girmek için "+ Microsoft Girişi" butonuna tıklayın veya Çevrimdışı moda geçin.',
      hint_ms_ok: 'Orijinal Microsoft (Xbox Live) oturumu hazır ✓',
      java_auto_opt: 'Otomatik (sürüme göre en uygun Java)',
      java_base_ready: 'Ana sürüm hazır ✓',
      java_base_auto: 'Ana sürüm otomatik indirilecek',
      java_will_dl: 'Java {n} indirilecek',
      java_mismatch: 'Java {req} istiyor, seçili: Java {cur}',
      java_oto: ' (oto)',
      java_offline_err: 'Sürüm listesi alınamadı (çevrimdışı)',
      banner_available: 'Yeni Lumora sürümü mevcut!',
      banner_update_btn: 'Şimdi Güncelle',
      banner_later_btn: 'Daha Sonra',
      app_anim_toggle: 'Arayüz ve arka plan animasyonları',
      app_anim_hint: 'Yüzen ışıklar, parçacıklar ve geçiş efektleri',
      app_splash_toggle: 'Başlangıçta Lumora introsunu göster',
      app_splash_hint: 'Launcher açılırken sinematik logo animasyonu oynatılır',
      set_ram_hint: 'Sistem RAM\'inin yarısından fazlasını vermemeni öneririz.',
      set_java_auto_hint: 'Otomatik modda, seçtiğin sürümün istediği Java bilgisayarda yoksa launcher resmi Java\'yı kendisi indirir.',
      set_fullscreen: 'Tam ekran',
      set_fullscreen_hint: 'Oyun tam ekran açılır',
      set_discord: 'Discord Rich Presence (Oynuyor Durumu)',
      set_discord_hint: 'Discord profilinde oynadığın sürümü, profili ve mod sayısını göster',
      set_tray: 'Sistem tepsisine (System Tray) küçült',
      set_tray_hint: 'Oyun çalışırken kapatıldığında arka planda sağ alt tepsiye gizlenir',
      set_close_launch: 'Oyun açılınca pencereyi gizle',
      set_close_launch_hint: 'Oyun kapanınca launcher otomatik geri gelir',
      set_snapshots: 'Snapshot sürümleri',
      set_snapshots_hint: 'Deneysel sürümleri listede göster',
      set_gamedir_lbl: 'Ana veri klasörü (Ortak kütüphaneler ve profiller)',
      set_pick_dir: 'Değiştir',
      set_jvm_lbl: 'Ek JVM argümanları',
      set_jvm_default: 'Varsayılan (Boş)',
      set_jvm_aikar: '⚡ Aikar\'s Flags (Önerilen)',
      set_jvm_lowend: '🥔 Düşük Sistem',
      btn_clear_cache: '🧹 Kurulum Önbelleğini Temizle',
      clear_cache_hint: 'Geçici Forge/OptiFine kurulum dosyalarını siler, profillerine ve dünyalarına dokunmaz.',
      cache_cleared_fmt: 'Önbellek temizlendi: {mb} MB disk alanı açıldı ✓',
      cache_already_clean: 'Önbellek zaten temiz ✓',
      upd_status_default: 'Güncellemeler resmi GitHub sunucusu üzerinden otomatik denetlenir.',
      upd_download_btn: 'İndir ve Kur',
      upd_restart_btn: 'Yeniden Başlat & Kur',
      upd_notes_title: 'Yeni Sürüm Notları',
      upd_open_gh: 'GitHub\'da İncele',
      upd_repo_title: 'Resmi Açık Kaynak Deposu',
      upd_repo_desc: 'Lumora tamamen açık kaynaklıdır ve şeffaftır. Tüm kaynak kodlarını ve yayınlanan sürümleri resmi GitHub sayfasından inceleyebilirsin.',
      upd_sec_title: 'Güvenlik & Otomatik Güncelleme',
      upd_auto_chk: 'Açılışta güncellemeleri otomatik kontrol et',
      upd_auto_chk_hint: 'Yeni bir sürüm yayınlandığında üstte bildirim çubuğu gösterilir',
      upd_beta_chk: 'Beta & önizleme sürümlerini de denetle',
      upd_beta_chk_hint: 'Kapalıyken (Kararlı sürümde) yalnızca kararlı sürümler bildirilir',
      upd_sec_note: 'Güncelleme sunucusu güvenliğiniz için resmi GitHub deposuna kilitlenmiştir ve dışarıdan değiştirilemez.',
      ch_beta: '🧪 Beta Önizleme Sürümü',
      ch_stable: '✓ Resmi Sürüm'
    },
    en: {
      mcat_all: 'All',
      mcat_optimization: '⚡ Optimization & FPS',
      mcat_utility: '🛠 Utility',
      mcat_worldgen: '🌍 World Gen',
      mcat_magic: '✨ Magic & RPG',
      mcat_technology: '⚙️ Technology',
      mcat_adventure: '🗡 Adventure',
      mcat_decoration: '🏠 Decoration',
      sort_downloads: 'Most Downloaded',
      sort_relevance: 'Most Relevant',
      sort_follows: 'Most Followed',
      sort_updated: 'Last Updated',
      sort_newest: 'Newest',
      btn_install: 'Install',
      btn_installed: '✓ Installed',
      btn_just_installed: '✓ Installed',
      btn_installing: 'Installing...',
      btn_install_pack: 'Install Profile',
      btn_installing_pack: 'Installing Modpack...',
      btn_pack_created: '✓ Profile Created',
      lbl_author: 'Author',
      lbl_downloads: 'downloads',
      mr_scanning: 'Scanning Modrinth catalog...',
      mr_no_results: 'No results found for version ({ver}) and active filters.',
      mr_showing: 'Showing {shown} / {total} results',
      mr_zero: '0 results',
      mr_load_more: 'Load More ({shown} / {total})',
      mr_loading: '⏳ Loading...',
      btn_join: 'JOIN ▶',
      lbl_querying: 'Querying server status...',
      lbl_pinging: 'Ping...',
      lbl_online: 'Online',
      lbl_offline_srv: 'Offline',
      lbl_closed_srv: '● Offline',
      lbl_srv_unreachable: 'Server is currently unreachable.',
      lbl_players: 'players',
      srv_del_title: 'Remove Server',
      srv_removed: '{name} removed from list',
      srv_need_addr: 'Please enter a valid server IP or domain',
      lbl_never_played: 'Not played yet',
      lbl_mins_played: '{n} min played',
      lbl_base_ready: '✓ Base Ready',
      lbl_base_dl: '⬇ Base Pending',
      lbl_base_installed_badge: '✓ Base Version ({ver}) Ready',
      lbl_base_missing_badge: '⚠ Base Version ({ver}) Not Downloaded',
      btn_prep_base: '⬇ Download Base Now',
      btn_prep_busy: '⏳ Downloading {ver}...',
      lbl_mods_short: 'Mods',
      lbl_shaders_short: 'Shaders',
      lbl_ram_global: 'RAM: Global Setting',
      lbl_detail_installed: 'Installed Content',
      lbl_iso_dir: 'Isolated Folder',
      lbl_version_pfx: 'Version',
      empty_mods: 'No mods installed in this profile yet. Use "+ Add from Modrinth", "⚡ 1-Click FPS Pack", or drag & drop a .jar file!',
      empty_other_pkg: 'No packages installed in this category yet.',
      empty_worlds: 'No singleplayer worlds (saves) or backups in this profile yet.',
      empty_screenshots: 'No in-game screenshots (F2) in this profile yet.',
      empty_configs: 'No <code>options.txt</code> or <code>config/</code> files found yet. Launch the game once to generate them.',
      btn_play_world: '▶ Play World',
      btn_backup_world: '💾 Backup ZIP',
      btn_backing_up: 'Backing up...',
      btn_restore_backup: '↩ Restore',
      btn_edit_cfg: '✏️ Edit',
      lbl_world_backups: '📦 Saved World Backups ({n})',
      lbl_backup_archive: 'Backup Archive',
      lbl_world_size: 'Size',
      lbl_world_last: 'Last played',
      lbl_updated_on: 'Updated',
      btn_rename_inst: '✏️ Edit',
      lbl_edit_inst_name: 'Profile Name',
      lbl_edit_inst_icon: 'Icon:',
      btn_save_short: 'SAVE',
      btn_cancel_short: 'Cancel',
      inst_updated: 'Profile updated ✓',
      inst_need_name: 'Please enter a valid profile name',
      drop_title: 'Drop Files Here',
      drop_sub: 'Auto-install .jar (Mods), .zip (Shaders / Resource Packs), or .mrpack (Modpacks)',
      drop_hint: 'Target profile: {name}',
      drop_installing: 'Installing dropped files...',
      drop_done_mods: 'Installed {n} file(s) to {name}! 🎉',
      drop_done_pack: '"{name}" modpack profile installed! 🎉',
      drop_no_valid: 'No supported files found (.jar, .zip, .mrpack)',
      hint_user_default: '3-16 chars, letters, numbers and _',
      hint_user_invalid: 'Only letters, numbers and _ (3-16 chars)',
      hint_user_ok: 'Username looks good ✓',
      hint_ms_need: 'Click "+ Microsoft Login" or switch to Offline mode to play.',
      hint_ms_ok: 'Official Microsoft (Xbox Live) session ready ✓',
      java_auto_opt: 'Automatic (best Java for version)',
      java_base_ready: 'Base ready ✓',
      java_base_auto: 'Base auto-downloads on play',
      java_will_dl: 'Java {n} will auto-download',
      java_mismatch: 'Requires Java {req}, selected: Java {cur}',
      java_oto: ' (auto)',
      java_offline_err: 'Failed to load version list (offline)',
      banner_available: 'A new Lumora update is available!',
      banner_update_btn: 'Update Now',
      banner_later_btn: 'Later',
      app_anim_toggle: 'UI & background animations',
      app_anim_hint: 'Floating lights, particles, and smooth transitions',
      app_splash_toggle: 'Show Lumora startup intro',
      app_splash_hint: 'Play cinematic logo animation when launcher opens',
      set_ram_hint: 'We recommend allocating no more than half of your system RAM.',
      set_java_auto_hint: 'In Automatic mode, if the required Java version is missing, Lumora downloads the official runtime automatically.',
      set_fullscreen: 'Fullscreen',
      set_fullscreen_hint: 'Start Minecraft in fullscreen mode',
      set_discord: 'Discord Rich Presence',
      set_discord_hint: 'Show your active version, profile, and mod count on Discord',
      set_tray: 'Minimize to System Tray',
      set_tray_hint: 'Hide launcher to the tray while Minecraft is running',
      set_close_launch: 'Hide window on launch',
      set_close_launch_hint: 'Restore launcher automatically after closing the game',
      set_snapshots: 'Snapshot versions',
      set_snapshots_hint: 'Include experimental snapshots in version lists',
      set_gamedir_lbl: 'Master data directory (shared libraries & profiles)',
      set_pick_dir: 'Change',
      set_jvm_lbl: 'Extra JVM arguments',
      set_jvm_default: 'Default (Empty)',
      set_jvm_aikar: '⚡ Aikar\'s Flags (Recommended)',
      set_jvm_lowend: '🥔 Low-End System',
      btn_clear_cache: '🧹 Clear Installer Cache',
      clear_cache_hint: 'Removes temporary Forge/OptiFine installers without touching profiles or worlds.',
      cache_cleared_fmt: 'Cache cleared: freed {mb} MB ✓',
      cache_already_clean: 'Installer cache is already clean ✓',
      upd_status_default: 'Updates are verified automatically via the official GitHub repository.',
      upd_download_btn: 'Download & Install',
      upd_restart_btn: 'Restart & Install',
      upd_notes_title: 'Release Notes',
      upd_open_gh: 'View on GitHub',
      upd_repo_title: 'Official Open-Source Repository',
      upd_repo_desc: 'Lumora is 100% open-source and transparent. Inspect the source code and releases directly on GitHub.',
      upd_sec_title: 'Security & Auto-Update',
      upd_auto_chk: 'Automatically check for updates at startup',
      upd_auto_chk_hint: 'Displays a top notification bar when a new version is published',
      upd_beta_chk: 'Receive Beta & preview releases',
      upd_beta_chk_hint: 'When off (on Stable channel), only stable releases are notified',
      upd_sec_note: 'The update server is strictly locked to the official GitHub repository for your security.',
      ch_beta: '🧪 Beta Preview Build',
      ch_stable: '✓ Official Release'
    },
    de: {
      mcat_all: 'Alle',
      mcat_optimization: '⚡ Optimierung & FPS',
      mcat_utility: '🛠 Werkzeuge',
      mcat_worldgen: '🌍 Weltgenerierung',
      mcat_magic: '✨ Magie & RPG',
      mcat_technology: '⚙️ Technik',
      mcat_adventure: '🗡 Abenteuer',
      mcat_decoration: '🏠 Dekoration',
      sort_downloads: 'Meiste Downloads',
      sort_relevance: 'Relevanz',
      sort_follows: 'Meiste Follower',
      sort_updated: 'Zuletzt aktualisiert',
      sort_newest: 'Neueste',
      btn_install: 'Installieren',
      btn_installed: '✓ Installiert',
      btn_just_installed: '✓ Installiert',
      btn_installing: 'Wird installiert...',
      btn_install_pack: 'Profil erstellen',
      btn_installing_pack: 'Installiere Paket...',
      btn_pack_created: '✓ Profil erstellt',
      lbl_author: 'Autor',
      lbl_downloads: 'Downloads',
      mr_scanning: 'Durchsuche Modrinth...',
      mr_no_results: 'Keine Ergebnisse für {ver} mit diesen Filtern.',
      mr_showing: '{shown} / {total} Einträge',
      mr_zero: '0 Ergebnisse',
      mr_load_more: 'Mehr laden ({shown} / {total})',
      mr_loading: '⏳ Lädt...',
      btn_join: 'BEITRETEN ▶',
      lbl_querying: 'Serverstatus wird abgefragt...',
      lbl_pinging: 'Ping...',
      lbl_online: 'Online',
      lbl_offline_srv: 'Offline',
      lbl_closed_srv: '● Offline',
      lbl_srv_unreachable: 'Server derzeit nicht erreichbar.',
      lbl_players: 'Spieler',
      srv_del_title: 'Server entfernen',
      srv_removed: '{name} entfernt',
      srv_need_addr: 'Bitte gültige Server-IP oder Adresse eingeben',
      lbl_never_played: 'Noch nicht gespielt',
      lbl_mins_played: '{n} Min. gespielt',
      lbl_base_ready: '✓ Basis bereit',
      lbl_base_dl: '⬇ Basis wird geladen',
      lbl_base_installed_badge: '✓ Basisversion ({ver}) bereit',
      lbl_base_missing_badge: '⚠ Basisversion ({ver}) fehlt',
      btn_prep_base: '⬇ Basis jetzt laden',
      btn_prep_busy: '⏳ Lade {ver}...',
      lbl_mods_short: 'Mods',
      lbl_shaders_short: 'Shader',
      lbl_ram_global: 'RAM: Standard',
      lbl_detail_installed: 'Installierte Inhalte',
      lbl_iso_dir: 'Profilordner',
      lbl_version_pfx: 'Version',
      empty_mods: 'Noch keine Mods installiert. Nutze "+ Von Modrinth" oder ziehe .jar-Dateien direkt hierher!',
      empty_other_pkg: 'Keine Pakete in dieser Kategorie.',
      empty_worlds: 'Noch keine Einzelspieler-Welten oder Backups.',
      empty_screenshots: 'Noch keine Screenshots (F2) vorhanden.',
      empty_configs: 'Noch keine <code>options.txt</code> oder <code>config/</code> Dateien vorhanden.',
      btn_play_world: '▶ Welt starten',
      btn_backup_world: '💾 ZIP-Backup',
      btn_backing_up: 'Erstelle Backup...',
      btn_restore_backup: '↩ Wiederherstellen',
      btn_edit_cfg: '✏️ Bearbeiten',
      lbl_world_backups: '📦 Gespeicherte Welten-Backups ({n})',
      lbl_backup_archive: 'Backup-Archiv',
      lbl_world_size: 'Größe',
      lbl_world_last: 'Zuletzt gespielt',
      lbl_updated_on: 'Aktualisiert',
      btn_rename_inst: '✏️ Bearbeiten',
      lbl_edit_inst_name: 'Profilname',
      lbl_edit_inst_icon: 'Symbol:',
      btn_save_short: 'SPEICHERN',
      btn_cancel_short: 'Abbrechen',
      inst_updated: 'Profil aktualisiert ✓',
      inst_need_name: 'Bitte gültigen Profilnamen eingeben',
      drop_title: 'Dateien hier ablegen',
      drop_sub: 'Automatische Installation von .jar (Mods), .zip (Shader/Ressourcen) oder .mrpack',
      drop_hint: 'Zielprofil: {name}',
      drop_installing: 'Dateien werden installiert...',
      drop_done_mods: '{n} Datei(en) in {name} installiert! 🎉',
      drop_done_pack: '"{name}" Modpack installiert! 🎉',
      drop_no_valid: 'Keine unterstützten Dateien (.jar, .zip, .mrpack)',
      hint_user_default: '3–16 Zeichen, Buchstaben, Zahlen & _',
      hint_user_invalid: 'Nur Buchstaben, Zahlen & _ (3–16 Zeichen)',
      hint_user_ok: 'Benutzername gültig ✓',
      hint_ms_need: 'Klicke auf "+ Microsoft-Login" oder nutze den Offline-Modus.',
      hint_ms_ok: 'Microsoft (Xbox Live) Sitzung bereit ✓',
      java_auto_opt: 'Automatisch (passende Java-Version)',
      java_base_ready: 'Basis bereit ✓',
      java_base_auto: 'Basis lädt automatisch',
      java_will_dl: 'Java {n} wird geladen',
      java_mismatch: 'Benötigt Java {req}, gewählt: Java {cur}',
      java_oto: ' (auto)',
      java_offline_err: 'Versionsliste nicht abrufbar (offline)',
      banner_available: 'Neues Lumora-Update verfügbar!',
      banner_update_btn: 'Jetzt aktualisieren',
      banner_later_btn: 'Später',
      app_anim_toggle: 'UI- & Hintergrundanimationen',
      app_anim_hint: 'Schwebende Lichter, Partikel und Übergänge',
      app_splash_toggle: 'Lumora-Startintro anzeigen',
      app_splash_hint: 'Spielt beim Start eine Logo-Animation ab',
      set_ram_hint: 'Maximal die Hälfte des gesamten Arbeitsspeichers empfohlen.',
      set_java_auto_hint: 'Im Automatik-Modus lädt Lumora fehlende Java-Versionen automatisch.',
      set_fullscreen: 'Vollbild',
      set_fullscreen_hint: 'Minecraft im Vollbildmodus starten',
      set_discord: 'Discord Rich Presence',
      set_discord_hint: 'Aktive Version, Profil und Mod-Anzahl in Discord anzeigen',
      set_tray: 'In System Tray minimieren',
      set_tray_hint: 'Launcher im Hintergrund im Infobereich verstecken',
      set_close_launch: 'Beim Spielstart ausblenden',
      set_close_launch_hint: 'Kehrt zurück, sobald das Spiel beendet wird',
      set_snapshots: 'Snapshot-Versionen',
      set_snapshots_hint: 'Experimentelle Versionen in Listen anzeigen',
      set_gamedir_lbl: 'Hauptdatenordner (Bibliotheken & Profile)',
      set_pick_dir: 'Ändern',
      set_jvm_lbl: 'Zusätzliche JVM-Argumente',
      set_jvm_default: 'Standard (Leer)',
      set_jvm_aikar: '⚡ Aikar\'s Flags (Empfohlen)',
      set_jvm_lowend: '🥔 Schwacher PC',
      btn_clear_cache: '🧹 Installer-Cache leeren',
      clear_cache_hint: 'Löscht temporäre Forge/OptiFine-Dateien, Profile bleiben unberührt.',
      cache_cleared_fmt: 'Cache geleert: {mb} MB freigegeben ✓',
      cache_already_clean: 'Cache ist bereits leer ✓',
      upd_status_default: 'Updates werden automatisch über das offizielle GitHub-Repo geprüft.',
      upd_download_btn: 'Herunterladen & Installieren',
      upd_restart_btn: 'Neu starten & Installieren',
      upd_notes_title: 'Versionshinweise',
      upd_open_gh: 'Auf GitHub ansehen',
      upd_repo_title: 'Offizielles Open-Source-Repository',
      upd_repo_desc: 'Lumora ist vollständig Open Source. Quellcode und Releases findest du auf GitHub.',
      upd_sec_title: 'Sicherheit & Auto-Update',
      upd_auto_chk: 'Beim Start automatisch nach Updates suchen',
      upd_auto_chk_hint: 'Zeigt oben ein Hinweisbanner bei neuen Versionen',
      upd_beta_chk: 'Auch Beta- & Vorschauversionen prüfen',
      upd_beta_chk_hint: 'Ausgeschaltet (auf Stable) werden nur stabile Releases gemeldet',
      upd_sec_note: 'Update-Server ist zu deiner Sicherheit fest an das offizielle GitHub-Repo gebunden.',
      ch_beta: '🧪 Beta-Vorschau',
      ch_stable: '✓ Offizieller Release'
    },
    es: {
      mcat_all: 'Todos',
      mcat_optimization: '⚡ Optimización y FPS',
      mcat_utility: '🛠 Utilidades',
      mcat_worldgen: '🌍 Generación de mundos',
      mcat_magic: '✨ Magia y RPG',
      mcat_technology: '⚙️ Tecnología',
      mcat_adventure: '🗡 Aventura',
      mcat_decoration: '🏠 Decoración',
      sort_downloads: 'Más descargados',
      sort_relevance: 'Más relevantes',
      sort_follows: 'Más seguidos',
      sort_updated: 'Últimos actualizados',
      sort_newest: 'Más nuevos',
      btn_install: 'Instalar',
      btn_installed: '✓ Instalado',
      btn_just_installed: '✓ Instalado',
      btn_installing: 'Instalando...',
      btn_install_pack: 'Instalar perfil',
      btn_installing_pack: 'Instalando modpack...',
      btn_pack_created: '✓ Perfil creado',
      lbl_author: 'Autor',
      lbl_downloads: 'descargas',
      mr_scanning: 'Buscando en Modrinth...',
      mr_no_results: 'Sin resultados para {ver} con estos filtros.',
      mr_showing: 'Mostrando {shown} / {total}',
      mr_zero: '0 resultados',
      mr_load_more: 'Cargar más ({shown} / {total})',
      mr_loading: '⏳ Cargando...',
      btn_join: 'UNIRSE ▶',
      lbl_querying: 'Consultando estado...',
      lbl_pinging: 'Ping...',
      lbl_online: 'En línea',
      lbl_offline_srv: 'Desconectado',
      lbl_closed_srv: '● Cerrado',
      lbl_srv_unreachable: 'Servidor no disponible ahora.',
      lbl_players: 'jugadores',
      srv_del_title: 'Eliminar servidor',
      srv_removed: '{name} eliminado',
      srv_need_addr: 'Introduce una IP o dirección válida',
      lbl_never_played: 'Sin jugar aún',
      lbl_mins_played: '{n} min jugados',
      lbl_base_ready: '✓ Base lista',
      lbl_base_dl: '⬇ Base pendiente',
      lbl_base_installed_badge: '✓ Versión base ({ver}) lista',
      lbl_base_missing_badge: '⚠ Falta versión base ({ver})',
      btn_prep_base: '⬇ Descargar base',
      btn_prep_busy: '⏳ Descargando {ver}...',
      lbl_mods_short: 'Mods',
      lbl_shaders_short: 'Shaders',
      lbl_ram_global: 'RAM: Global',
      lbl_detail_installed: 'Contenido instalado',
      lbl_iso_dir: 'Carpeta aislada',
      lbl_version_pfx: 'Versión',
      empty_mods: 'No hay mods instalados. ¡Usa "+ Añadir desde Modrinth" o arrastra archivos .jar aquí!',
      empty_other_pkg: 'No hay paquetes en esta categoría.',
      empty_worlds: 'No hay mundos ni copias de seguridad en este perfil.',
      empty_screenshots: 'Aún no hay capturas de pantalla (F2).',
      empty_configs: 'Aún no hay <code>options.txt</code> ni archivos en <code>config/</code>.',
      btn_play_world: '▶ Jugar mundo',
      btn_backup_world: '💾 Respaldo ZIP',
      btn_backing_up: 'Guardando...',
      btn_restore_backup: '↩ Restaurar',
      btn_edit_cfg: '✏️ Editar',
      lbl_world_backups: '📦 Copias guardadas ({n})',
      lbl_backup_archive: 'Archivo ZIP',
      lbl_world_size: 'Tamaño',
      lbl_world_last: 'Última vez',
      lbl_updated_on: 'Actualizado',
      btn_rename_inst: '✏️ Editar',
      lbl_edit_inst_name: 'Nombre del perfil',
      lbl_edit_inst_icon: 'Icono:',
      btn_save_short: 'GUARDAR',
      btn_cancel_short: 'Cancelar',
      inst_updated: 'Perfil actualizado ✓',
      inst_need_name: 'Introduce un nombre de perfil válido',
      drop_title: 'Suelta archivos aquí',
      drop_sub: 'Instala .jar (Mods), .zip (Shaders / Recursos) o .mrpack (Modpacks)',
      drop_hint: 'Perfil destino: {name}',
      drop_installing: 'Instalando archivos...',
      drop_done_mods: '{n} archivo(s) instalado(s) en {name}! 🎉',
      drop_done_pack: '¡Modpack "{name}" instalado! 🎉',
      drop_no_valid: 'Sin archivos compatibles (.jar, .zip, .mrpack)',
      hint_user_default: '3-16 caracteres, letras, números y _',
      hint_user_invalid: 'Solo letras, números y _ (3-16 caracteres)',
      hint_user_ok: 'Nombre válido ✓',
      hint_ms_need: 'Haz clic en "+ Inicio Microsoft" o cambia a modo Offline.',
      hint_ms_ok: 'Sesión oficial de Microsoft (Xbox Live) lista ✓',
      java_auto_opt: 'Automático (Java óptimo)',
      java_base_ready: 'Base lista ✓',
      java_base_auto: 'Descarga automática al jugar',
      java_will_dl: 'Se descargará Java {n}',
      java_mismatch: 'Requiere Java {req}, elegido: Java {cur}',
      java_oto: ' (auto)',
      java_offline_err: 'No se pudo obtener la lista de versiones (sin conexión)',
      banner_available: '¡Nueva versión de Lumora disponible!',
      banner_update_btn: 'Actualizar ahora',
      banner_later_btn: 'Más tarde',
      app_anim_toggle: 'Animaciones de interfaz y fondo',
      app_anim_hint: 'Luces flotantes, partículas y transiciones',
      app_splash_toggle: 'Mostrar intro de inicio',
      app_splash_hint: 'Reproduce la animación del logotipo al abrir',
      set_ram_hint: 'Se recomienda no asignar más de la mitad de la RAM total.',
      set_java_auto_hint: 'En modo automático Lumora descarga la versión oficial de Java si falta.',
      set_fullscreen: 'Pantalla completa',
      set_fullscreen_hint: 'Iniciar el juego en pantalla completa',
      set_discord: 'Discord Rich Presence',
      set_discord_hint: 'Muestra tu versión, perfil y mods en Discord',
      set_tray: 'Minimizar a la bandeja del sistema',
      set_tray_hint: 'Ocultar el launcher en segundo plano mientras juegas',
      set_close_launch: 'Ocultar ventana al iniciar',
      set_close_launch_hint: 'Vuelve automáticamente al cerrar el juego',
      set_snapshots: 'Versiones Snapshot',
      set_snapshots_hint: 'Mostrar versiones experimentales en la lista',
      set_gamedir_lbl: 'Carpeta principal de datos (librerías y perfiles)',
      set_pick_dir: 'Cambiar',
      set_jvm_lbl: 'Argumentos JVM adicionales',
      set_jvm_default: 'Por defecto (Vacío)',
      set_jvm_aikar: '⚡ Aikar\'s Flags (Recomendado)',
      set_jvm_lowend: '🥔 PC de bajos recursos',
      btn_clear_cache: '🧹 Limpiar caché de instaladores',
      clear_cache_hint: 'Elimina instaladores temporales de Forge/OptiFine sin tocar tus perfiles.',
      cache_cleared_fmt: 'Caché limpiada: {mb} MB liberados ✓',
      cache_already_clean: 'La caché ya está limpia ✓',
      upd_status_default: 'Actualizaciones verificadas automáticamente desde GitHub oficial.',
      upd_download_btn: 'Descargar e Instalar',
      upd_restart_btn: 'Reiniciar e Instalar',
      upd_notes_title: 'Notas de la versión',
      upd_open_gh: 'Ver en GitHub',
      upd_repo_title: 'Repositorio oficial de código abierto',
      upd_repo_desc: 'Lumora es 100% código abierto. Inspecciona el código y lanzamientos en GitHub.',
      upd_sec_title: 'Seguridad y actualización automática',
      upd_auto_chk: 'Buscar actualizaciones al iniciar',
      upd_auto_chk_hint: 'Muestra una barra superior cuando haya una nueva versión',
      upd_beta_chk: 'Incluir versiones Beta y preliminares',
      upd_beta_chk_hint: 'Desactivado (en canal estable) solo notifica versiones estables',
      upd_sec_note: 'El servidor de actualizaciones está fijado exclusivamente al repositorio oficial.',
      ch_beta: '🧪 Versión Beta',
      ch_stable: '✓ Versión Oficial'
    },
    ru: {
      mcat_all: 'Все',
      mcat_optimization: '⚡ Оптимизация и FPS',
      mcat_utility: '🛠 Утилиты',
      mcat_worldgen: '🌍 Генерация мира',
      mcat_magic: '✨ Магия и RPG',
      mcat_technology: '⚙️ Технологии',
      mcat_adventure: '🗡 Приключения',
      mcat_decoration: '🏠 Декор',
      sort_downloads: 'По загрузкам',
      sort_relevance: 'По релевантности',
      sort_follows: 'По популярности',
      sort_updated: 'Недавно обновлённые',
      sort_newest: 'Новейшие',
      btn_install: 'Установить',
      btn_installed: '✓ Установлено',
      btn_just_installed: '✓ Установлено',
      btn_installing: 'Установка...',
      btn_install_pack: 'Установить профиль',
      btn_installing_pack: 'Установка сборки...',
      btn_pack_created: '✓ Профиль создан',
      lbl_author: 'Автор',
      lbl_downloads: 'загрузок',
      mr_scanning: 'Поиск в Modrinth...',
      mr_no_results: 'Ничего не найдено для {ver}.',
      mr_showing: 'Показано {shown} / {total}',
      mr_zero: '0 результатов',
      mr_load_more: 'Показать ещё ({shown} / {total})',
      mr_loading: '⏳ Загрузка...',
      btn_join: 'ВОЙТИ ▶',
      lbl_querying: 'Запрос статуса...',
      lbl_pinging: 'Пинг...',
      lbl_online: 'Онлайн',
      lbl_offline_srv: 'Оффлайн',
      lbl_closed_srv: '● Выключен',
      lbl_srv_unreachable: 'Сервер сейчас недоступен.',
      lbl_players: 'игроков',
      srv_del_title: 'Удалить сервер',
      srv_removed: '{name} удалён',
      srv_need_addr: 'Введите корректный IP или домен сервера',
      lbl_never_played: 'Ещё не запускался',
      lbl_mins_played: '{n} мин в игре',
      lbl_base_ready: '✓ База готова',
      lbl_base_dl: '⬇ Требуется загрузка',
      lbl_base_installed_badge: '✓ Базовая версия ({ver}) готова',
      lbl_base_missing_badge: '⚠ Базовая версия ({ver}) не загружена',
      btn_prep_base: '⬇ Скачать базу',
      btn_prep_busy: '⏳ Загрузка {ver}...',
      lbl_mods_short: 'Модов',
      lbl_shaders_short: 'Шейдеров',
      lbl_ram_global: 'RAM: Общая настройка',
      lbl_detail_installed: 'Установленный контент',
      lbl_iso_dir: 'Папка профиля',
      lbl_version_pfx: 'Версия',
      empty_mods: 'В профиле нет модов. Нажмите "+ Из Modrinth" или перетащите .jar файлы прямо сюда!',
      empty_other_pkg: 'В этой категории пока нет файлов.',
      empty_worlds: 'Нет миров или резервных копий.',
      empty_screenshots: 'Пока нет скриншотов (F2).',
      empty_configs: 'Файлы <code>options.txt</code> или <code>config/</code> появятся после первого запуска.',
      btn_play_world: '▶ Войти в мир',
      btn_backup_world: '💾 Бэкап ZIP',
      btn_backing_up: 'Архивация...',
      btn_restore_backup: '↩ Восстановить',
      btn_edit_cfg: '✏️ Изменить',
      lbl_world_backups: '📦 Резервные копии миров ({n})',
      lbl_backup_archive: 'Архив копии',
      lbl_world_size: 'Размер',
      lbl_world_last: 'Последний запуск',
      lbl_updated_on: 'Обновлено',
      btn_rename_inst: '✏️ Изменить',
      lbl_edit_inst_name: 'Имя профиля',
      lbl_edit_inst_icon: 'Значок:',
      btn_save_short: 'СОХРАНИТЬ',
      btn_cancel_short: 'Отмена',
      inst_updated: 'Профиль обновлён ✓',
      inst_need_name: 'Введите корректное имя профиля',
      drop_title: 'Перетащите файлы сюда',
      drop_sub: 'Автоустановка .jar (моды), .zip (шейдеры/ресурсы) или .mrpack (сборки)',
      drop_hint: 'Профиль: {name}',
      drop_installing: 'Установка файлов...',
      drop_done_mods: 'Установлено файлов ({n}) в {name}! 🎉',
      drop_done_pack: 'Сборка "{name}" установлена! 🎉',
      drop_no_valid: 'Нет поддерживаемых файлов (.jar, .zip, .mrpack)',
      hint_user_default: '3-16 символов: буквы, цифры и _',
      hint_user_invalid: 'Только буквы, цифры и _ (3-16 символов)',
      hint_user_ok: 'Имя подходит ✓',
      hint_ms_need: 'Нажмите "+ Вход Microsoft" или перейдите в оффлайн режим.',
      hint_ms_ok: 'Аккаунт Microsoft (Xbox Live) готов ✓',
      java_auto_opt: 'Авто (подходящая Java)',
      java_base_ready: 'База готова ✓',
      java_base_auto: 'База загрузится при старте',
      java_will_dl: 'Скачается Java {n}',
      java_mismatch: 'Требуется Java {req}, выбрана Java {cur}',
      java_oto: ' (авто)',
      java_offline_err: 'Нет списка версий (оффлайн)',
      banner_available: 'Доступно новое обновление Lumora!',
      banner_update_btn: 'Обновить сейчас',
      banner_later_btn: 'Позже',
      app_anim_toggle: 'Анимации интерфейса и фона',
      app_anim_hint: 'Свет, частицы и плавные переходы',
      app_splash_toggle: 'Показывать заставку при запуске',
      app_splash_hint: 'Воспроизводит интро-анимацию логотипа',
      set_ram_hint: 'Рекомендуется выделять не больше половины всей ОЗУ.',
      set_java_auto_hint: 'В авторежиме нужная версия Java скачается автоматически.',
      set_fullscreen: 'Полный экран',
      set_fullscreen_hint: 'Запускать игру в полноэкранном режиме',
      set_discord: 'Discord Rich Presence',
      set_discord_hint: 'Показывать профиль и моды в статусе Discord',
      set_tray: 'Сворачивать в системный трей',
      set_tray_hint: 'Скрывать окно в области уведомлений во время игры',
      set_close_launch: 'Скрывать лаунчер при запуске',
      set_close_launch_hint: 'Окно вернётся после выхода из игры',
      set_snapshots: 'Версии Snapshot',
      set_snapshots_hint: 'Показывать экспериментальные сборки в списке',
      set_gamedir_lbl: 'Основная папка данных (библиотеки и профили)',
      set_pick_dir: 'Изменить',
      set_jvm_lbl: 'Доп. аргументы JVM',
      set_jvm_default: 'По умолчанию',
      set_jvm_aikar: '⚡ Aikar\'s Flags (Рекомендуется)',
      set_jvm_lowend: '🥔 Для слабых ПК',
      btn_clear_cache: '🧹 Очистить кэш установщиков',
      clear_cache_hint: 'Удаляет временные файлы Forge/OptiFine без удаления профилей.',
      cache_cleared_fmt: 'Кэш очищен: освобождено {mb} МБ ✓',
      cache_already_clean: 'Кэш уже пуст ✓',
      upd_status_default: 'Обновления проверяются автоматически через официальный GitHub.',
      upd_download_btn: 'Скачать и установить',
      upd_restart_btn: 'Перезапустить и установить',
      upd_notes_title: 'Список изменений',
      upd_open_gh: 'Открыть на GitHub',
      upd_repo_title: 'Официальный открытый репозиторий',
      upd_repo_desc: 'Lumora полностью с открытым исходным кодом на GitHub.',
      upd_sec_title: 'Безопасность и автообновление',
      upd_auto_chk: 'Проверять обновления при запуске',
      upd_auto_chk_hint: 'Показывает уведомление вверху при выходе новой версии',
      upd_beta_chk: 'Проверять бета- и предрелизные версии',
      upd_beta_chk_hint: 'Если выключено (на стабильном канале), приходят только стабильные релизы',
      upd_sec_note: 'Сервер обновлений жёстко привязан к официальному репозиторию GitHub.',
      ch_beta: '🧪 Бета-версия',
      ch_stable: '✓ Официальный релиз'
    },
    fr: {
      mcat_all: 'Tout',
      mcat_optimization: '⚡ Optimisation & FPS',
      mcat_utility: '🛠 Utilitaires',
      mcat_worldgen: '🌍 Génération de monde',
      mcat_magic: '✨ Magie & RPG',
      mcat_technology: '⚙️ Technologie',
      mcat_adventure: '🗡 Aventure',
      mcat_decoration: '🏠 Décoration',
      sort_downloads: 'Plus téléchargés',
      sort_relevance: 'Pertinence',
      sort_follows: 'Plus suivis',
      sort_updated: 'Mis à jour récemment',
      sort_newest: 'Plus récents',
      btn_install: 'Installer',
      btn_installed: '✓ Installé',
      btn_just_installed: '✓ Installé',
      btn_installing: 'Installation...',
      btn_install_pack: 'Créer le profil',
      btn_installing_pack: 'Installation du pack...',
      btn_pack_created: '✓ Profil créé',
      lbl_author: 'Auteur',
      lbl_downloads: 'téléchargements',
      mr_scanning: 'Recherche sur Modrinth...',
      mr_no_results: 'Aucun résultat pour {ver} avec ces filtres.',
      mr_showing: '{shown} / {total} résultats',
      mr_zero: '0 résultat',
      mr_load_more: 'Charger plus ({shown} / {total})',
      mr_loading: '⏳ Chargement...',
      btn_join: 'REJOINDRE ▶',
      lbl_querying: 'Vérification du serveur...',
      lbl_pinging: 'Ping...',
      lbl_online: 'En ligne',
      lbl_offline_srv: 'Hors ligne',
      lbl_closed_srv: '● Fermé',
      lbl_srv_unreachable: 'Serveur actuellement inaccessible.',
      lbl_players: 'joueurs',
      srv_del_title: 'Supprimer',
      srv_removed: '{name} retiré',
      srv_need_addr: 'Veuillez entrer une adresse serveur valide',
      lbl_never_played: 'Pas encore joué',
      lbl_mins_played: '{n} min jouées',
      lbl_base_ready: '✓ Base prête',
      lbl_base_dl: '⬇ Base requise',
      lbl_base_installed_badge: '✓ Version de base ({ver}) prête',
      lbl_base_missing_badge: '⚠ Version de base ({ver}) absente',
      btn_prep_base: '⬇ Télécharger la base',
      btn_prep_busy: '⏳ Téléchargement {ver}...',
      lbl_mods_short: 'Mods',
      lbl_shaders_short: 'Shaders',
      lbl_ram_global: 'RAM : Global',
      lbl_detail_installed: 'Contenu installé',
      lbl_iso_dir: 'Dossier isolé',
      lbl_version_pfx: 'Version',
      empty_mods: 'Aucun mod installé. Cliquez sur "+ Modrinth" ou glissez-déposez des fichiers .jar ici !',
      empty_other_pkg: 'Aucun pack installé dans cette catégorie.',
      empty_worlds: 'Aucun monde ni sauvegarde dans ce profil.',
      empty_screenshots: 'Aucune capture d\'écran (F2) pour l\'instant.',
      empty_configs: 'Aucun fichier <code>options.txt</code> ou <code>config/</code> trouvé.',
      btn_play_world: '▶ Jouer',
      btn_backup_world: '💾 Sauvegarde ZIP',
      btn_backing_up: 'Sauvegarde...',
      btn_restore_backup: '↩ Restaurer',
      btn_edit_cfg: '✏️ Éditer',
      lbl_world_backups: '📦 Sauvegardes ({n})',
      lbl_backup_archive: 'Archive ZIP',
      lbl_world_size: 'Taille',
      lbl_world_last: 'Dernier lancement',
      lbl_updated_on: 'Mis à jour',
      btn_rename_inst: '✏️ Modifier',
      lbl_edit_inst_name: 'Nom du profil',
      lbl_edit_inst_icon: 'Icône :',
      btn_save_short: 'ENREGISTRER',
      btn_cancel_short: 'Annuler',
      inst_updated: 'Profil mis à jour ✓',
      inst_need_name: 'Entrez un nom de profil valide',
      drop_title: 'Déposez vos fichiers ici',
      drop_sub: 'Installation auto .jar (Mods), .zip (Shaders/Ressources) ou .mrpack',
      drop_hint: 'Profil cible : {name}',
      drop_installing: 'Installation en cours...',
      drop_done_mods: '{n} fichier(s) installé(s) dans {name} ! 🎉',
      drop_done_pack: 'Modpack "{name}" installé ! 🎉',
      drop_no_valid: 'Aucun fichier pris en charge (.jar, .zip, .mrpack)',
      hint_user_default: '3-16 caractères, lettres, chiffres et _',
      hint_user_invalid: 'Lettres, chiffres et _ uniquement (3-16)',
      hint_user_ok: 'Nom valide ✓',
      hint_ms_need: 'Cliquez sur "+ Connexion Microsoft" ou passez en mode Hors ligne.',
      hint_ms_ok: 'Session Microsoft (Xbox Live) prête ✓',
      java_auto_opt: 'Automatique (Java adapté)',
      java_base_ready: 'Base prête ✓',
      java_base_auto: 'Téléchargement auto au lancement',
      java_will_dl: 'Java {n} sera téléchargé',
      java_mismatch: 'Requiert Java {req}, actuel : Java {cur}',
      java_oto: ' (auto)',
      java_offline_err: 'Liste des versions indisponible (hors ligne)',
      banner_available: 'Une nouvelle mise à jour Lumora est disponible !',
      banner_update_btn: 'Mettre à jour',
      banner_later_btn: 'Plus tard',
      app_anim_toggle: 'Animations de l\'interface',
      app_anim_hint: 'Lumières flottantes, particules et transitions',
      app_splash_toggle: 'Afficher l\'intro Lumora au démarrage',
      app_splash_hint: 'Joue une animation du logo à l\'ouverture',
      set_ram_hint: 'Il est conseillé de ne pas dépasser la moitié de la RAM totale.',
      set_java_auto_hint: 'En mode auto, Lumora télécharge la version officielle de Java si nécessaire.',
      set_fullscreen: 'Plein écran',
      set_fullscreen_hint: 'Lancer Minecraft en plein écran',
      set_discord: 'Discord Rich Presence',
      set_discord_hint: 'Afficher le profil et les mods sur votre profil Discord',
      set_tray: 'Réduire dans la zone de notification',
      set_tray_hint: 'Masquer le launcher dans la barre des tâches pendant le jeu',
      set_close_launch: 'Masquer au lancement',
      set_close_launch_hint: 'Réapparaît automatiquement à la fermeture du jeu',
      set_snapshots: 'Versions Snapshot',
      set_snapshots_hint: 'Inclure les versions expérimentales',
      set_gamedir_lbl: 'Dossier principal des données (bibliothèques & profils)',
      set_pick_dir: 'Changer',
      set_jvm_lbl: 'Arguments JVM supplémentaires',
      set_jvm_default: 'Par défaut (Vide)',
      set_jvm_aikar: '⚡ Aikar\'s Flags (Recommandé)',
      set_jvm_lowend: '🥔 Configuration légère',
      btn_clear_cache: '🧹 Vider le cache des installateurs',
      clear_cache_hint: 'Supprime les fichiers temporaires Forge/OptiFine sans toucher aux profils.',
      cache_cleared_fmt: 'Cache vidé : {mb} Mo libérés ✓',
      cache_already_clean: 'Le cache est déjà vide ✓',
      upd_status_default: 'Mises à jour vérifiées automatiquement via le dépôt GitHub officiel.',
      upd_download_btn: 'Télécharger et installer',
      upd_restart_btn: 'Redémarrer et installer',
      upd_notes_title: 'Notes de version',
      upd_open_gh: 'Voir sur GitHub',
      upd_repo_title: 'Dépôt Open Source Officiel',
      upd_repo_desc: 'Lumora est 100 % open source. Code source et versions disponibles sur GitHub.',
      upd_sec_title: 'Sécurité & Mise à jour auto',
      upd_auto_chk: 'Vérifier les mises à jour au démarrage',
      upd_auto_chk_hint: 'Affiche une bannière en haut lors d\'une nouvelle sortie',
      upd_beta_chk: 'Inclure les versions Bêta et aperçus',
      upd_beta_chk_hint: 'Désactivé (sur canal stable), seules les versions stables sont notifiées',
      upd_sec_note: 'Le serveur de mise à jour est verrouillé sur le dépôt GitHub officiel.',
      ch_beta: '🧪 Version Bêta',
      ch_stable: '✓ Version Officielle'
    },
    pt: {
      mcat_all: 'Todos',
      mcat_optimization: '⚡ Otimização & FPS',
      mcat_utility: '🛠 Utilitários',
      mcat_worldgen: '🌍 Geração de mundo',
      mcat_magic: '✨ Magia & RPG',
      mcat_technology: '⚙️ Tecnologia',
      mcat_adventure: '🗡 Aventura',
      mcat_decoration: '🏠 Decoração',
      sort_downloads: 'Mais baixados',
      sort_relevance: 'Relevância',
      sort_follows: 'Mais seguidos',
      sort_updated: 'Atualizados recentemente',
      sort_newest: 'Mais novos',
      btn_install: 'Instalar',
      btn_installed: '✓ Instalado',
      btn_just_installed: '✓ Instalado',
      btn_installing: 'Instalando...',
      btn_install_pack: 'Instalar perfil',
      btn_installing_pack: 'Instalando modpack...',
      btn_pack_created: '✓ Perfil criado',
      lbl_author: 'Autor',
      lbl_downloads: 'downloads',
      mr_scanning: 'Buscando no Modrinth...',
      mr_no_results: 'Nenhum resultado encontrado para {ver}.',
      mr_showing: 'Exibindo {shown} / {total}',
      mr_zero: '0 resultados',
      mr_load_more: 'Carregar mais ({shown} / {total})',
      mr_loading: '⏳ Carregando...',
      btn_join: 'ENTRAR ▶',
      lbl_querying: 'Consultando servidor...',
      lbl_pinging: 'Ping...',
      lbl_online: 'Online',
      lbl_offline_srv: 'Offline',
      lbl_closed_srv: '● Fechado',
      lbl_srv_unreachable: 'Servidor inacessível no momento.',
      lbl_players: 'jogadores',
      srv_del_title: 'Remover servidor',
      srv_removed: '{name} removido',
      srv_need_addr: 'Informe um IP ou endereço de servidor válido',
      lbl_never_played: 'Ainda não jogado',
      lbl_mins_played: '{n} min jogados',
      lbl_base_ready: '✓ Base pronta',
      lbl_base_dl: '⬇ Base pendente',
      lbl_base_installed_badge: '✓ Versão base ({ver}) pronta',
      lbl_base_missing_badge: '⚠ Falta versão base ({ver})',
      btn_prep_base: '⬇ Baixar base',
      btn_prep_busy: '⏳ Baixando {ver}...',
      lbl_mods_short: 'Mods',
      lbl_shaders_short: 'Shaders',
      lbl_ram_global: 'RAM: Global',
      lbl_detail_installed: 'Conteúdo instalado',
      lbl_iso_dir: 'Pasta isolada',
      lbl_version_pfx: 'Versão',
      empty_mods: 'Nenhum mod instalado ainda. Use "+ Modrinth" ou arraste arquivos .jar para cá!',
      empty_other_pkg: 'Nenhum pacote instalado nesta categoria.',
      empty_worlds: 'Nenhum mundo ou backup neste perfil.',
      empty_screenshots: 'Nenhuma captura de tela (F2) ainda.',
      empty_configs: 'Ainda não há arquivos <code>options.txt</code> ou <code>config/</code>.',
      btn_play_world: '▶ Jogar mundo',
      btn_backup_world: '💾 Backup ZIP',
      btn_backing_up: 'Salvando...',
      btn_restore_backup: '↩ Restaurar',
      btn_edit_cfg: '✏️ Editar',
      lbl_world_backups: '📦 Backups salvos ({n})',
      lbl_backup_archive: 'Arquivo ZIP',
      lbl_world_size: 'Tamanho',
      lbl_world_last: 'Último jogo',
      lbl_updated_on: 'Atualizado',
      btn_rename_inst: '✏️ Editar',
      lbl_edit_inst_name: 'Nome do perfil',
      lbl_edit_inst_icon: 'Ícone:',
      btn_save_short: 'SALVAR',
      btn_cancel_short: 'Cancelar',
      inst_updated: 'Perfil atualizado ✓',
      inst_need_name: 'Digite um nome de perfil válido',
      drop_title: 'Solte arquivos aqui',
      drop_sub: 'Instale .jar (Mods), .zip (Shaders / Recursos) ou .mrpack (Modpacks)',
      drop_hint: 'Perfil destino: {name}',
      drop_installing: 'Instalando arquivos...',
      drop_done_mods: '{n} arquivo(s) instalado(s) em {name}! 🎉',
      drop_done_pack: 'Modpack "{name}" instalado! 🎉',
      drop_no_valid: 'Nenhum arquivo compatível (.jar, .zip, .mrpack)',
      hint_user_default: '3-16 caracteres, letras, números e _',
      hint_user_invalid: 'Apenas letras, números e _ (3-16)',
      hint_user_ok: 'Nome válido ✓',
      hint_ms_need: 'Clique em "+ Login Microsoft" ou mude para o modo Offline.',
      hint_ms_ok: 'Sessão oficial Microsoft (Xbox Live) pronta ✓',
      java_auto_opt: 'Automático (Java ideal)',
      java_base_ready: 'Base pronta ✓',
      java_base_auto: 'Baixa automaticamente ao jogar',
      java_will_dl: 'Java {n} será baixado',
      java_mismatch: 'Requer Java {req}, atual: Java {cur}',
      java_oto: ' (auto)',
      java_offline_err: 'Falha ao obter versões (offline)',
      banner_available: 'Nova atualização do Lumora disponível!',
      banner_update_btn: 'Atualizar agora',
      banner_later_btn: 'Depois',
      app_anim_toggle: 'Animações de interface e fundo',
      app_anim_hint: 'Luzes flutuantes, partículas e transições',
      app_splash_toggle: 'Mostrar intro do Lumora ao iniciar',
      app_splash_hint: 'Reproduz animação do logotipo na abertura',
      set_ram_hint: 'Recomendamos não alocar mais da metade da RAM do sistema.',
      set_java_auto_hint: 'No modo automático, o Java oficial necessário é baixado sozinho.',
      set_fullscreen: 'Tela cheia',
      set_fullscreen_hint: 'Abrir o Minecraft em tela cheia',
      set_discord: 'Discord Rich Presence',
      set_discord_hint: 'Mostrar versão, perfil e mods no seu perfil do Discord',
      set_tray: 'Minimizar para a bandeja',
      set_tray_hint: 'Ocultar o launcher na bandeja enquanto joga',
      set_close_launch: 'Ocultar janela ao abrir',
      set_close_launch_hint: 'Restaura o launcher quando você fechar o jogo',
      set_snapshots: 'Versões Snapshot',
      set_snapshots_hint: 'Exibir versões experimentais na lista',
      set_gamedir_lbl: 'Pasta principal de dados (bibliotecas e perfis)',
      set_pick_dir: 'Alterar',
      set_jvm_lbl: 'Argumentos JVM extras',
      set_jvm_default: 'Padrão (Vazio)',
      set_jvm_aikar: '⚡ Aikar\'s Flags (Recomendado)',
      set_jvm_lowend: '🥔 PC Fraco',
      btn_clear_cache: '🧹 Limpar cache de instaladores',
      clear_cache_hint: 'Remove instaladores temporários de Forge/OptiFine sem afetar perfis.',
      cache_cleared_fmt: 'Cache limpo: {mb} MB liberados ✓',
      cache_already_clean: 'O cache já está limpo ✓',
      upd_status_default: 'Atualizações verificadas automaticamente pelo GitHub oficial.',
      upd_download_btn: 'Baixar e Instalar',
      upd_restart_btn: 'Reiniciar e Instalar',
      upd_notes_title: 'Notas da versão',
      upd_open_gh: 'Ver no GitHub',
      upd_repo_title: 'Repositório Open Source Oficial',
      upd_repo_desc: 'O Lumora é 100% código aberto. Veja o código e versões no GitHub.',
      upd_sec_title: 'Segurança e Atualização Automática',
      upd_auto_chk: 'Verificar atualizações ao iniciar',
      upd_auto_chk_hint: 'Exibe barra superior quando houver uma nova versão',
      upd_beta_chk: 'Receber versões Beta e prévias',
      upd_beta_chk_hint: 'Desligado (no canal estável), notifica apenas versões estáveis',
      upd_sec_note: 'Servidor de atualização travado no repositório oficial do GitHub.',
      ch_beta: '🧪 Versão Beta',
      ch_stable: '✓ Versão Oficial'
    }
  };

  const POPUP_TRANSLATIONS = {
    tr: {
      upd_popup_badge_beta: '🧪 BETA GÜNCELLEMESİ',
      upd_popup_badge_stable: '✨ YENİ GÜNCELLEME',
      upd_popup_title_fmt: 'Lumora v{ver} Hazır!',
      upd_popup_notes_hdr: 'Sürüm Notları & Yenilikler',
      upd_popup_open_gh: "GitHub'da İncele ↗",
      upd_popup_hint: 'İndirme tamamlandığında kurulum sihirbazı açılmadan arka planda otomatik güncellenir.',
      upd_popup_dl_btn: '⬇ ŞİMDİ İNDİR VE KUR',
      upd_popup_installing_btn: '⏳ İNDİRİLİYOR...',
      upd_popup_restart_btn: '🚀 YENİDEN BAŞLAT & KUR',
      upd_popup_later: 'Daha Sonra'
    },
    en: {
      upd_popup_badge_beta: '🧪 BETA UPDATE',
      upd_popup_badge_stable: '✨ NEW UPDATE',
      upd_popup_title_fmt: 'Lumora v{ver} is Ready!',
      upd_popup_notes_hdr: 'Release Notes & Changes',
      upd_popup_open_gh: 'View on GitHub ↗',
      upd_popup_hint: 'Once downloaded, Lumora updates silently in the background and restarts automatically.',
      upd_popup_dl_btn: '⬇ DOWNLOAD & INSTALL',
      upd_popup_installing_btn: '⏳ DOWNLOADING...',
      upd_popup_restart_btn: '🚀 RESTART & INSTALL',
      upd_popup_later: 'Later'
    },
    de: {
      upd_popup_badge_beta: '🧪 BETA-UPDATE',
      upd_popup_badge_stable: '✨ NEUES UPDATE',
      upd_popup_title_fmt: 'Lumora v{ver} ist bereit!',
      upd_popup_notes_hdr: 'Versionshinweise & Änderungen',
      upd_popup_open_gh: 'Auf GitHub ansehen ↗',
      upd_popup_hint: 'Nach dem Download wird Lumora automatisch im Hintergrund aktualisiert und neu gestartet.',
      upd_popup_dl_btn: '⬇ JETZT INSTALLIEREN',
      upd_popup_installing_btn: '⏳ WIRD GELADEN...',
      upd_popup_restart_btn: '🚀 NEU STARTEN & INSTALLIEREN',
      upd_popup_later: 'Später'
    },
    es: {
      upd_popup_badge_beta: '🧪 ACTUALIZACIÓN BETA',
      upd_popup_badge_stable: '✨ NUEVA VERSIÓN',
      upd_popup_title_fmt: '¡Lumora v{ver} está lista!',
      upd_popup_notes_hdr: 'Notas y novedades',
      upd_popup_open_gh: 'Ver en GitHub ↗',
      upd_popup_hint: 'Al finalizar la descarga, Lumora se actualiza en segundo plano y se reinicia automáticamente.',
      upd_popup_dl_btn: '⬇ DESCARGAR E INSTALAR',
      upd_popup_installing_btn: '⏳ DESCARGANDO...',
      upd_popup_restart_btn: '🚀 REINICIAR E INSTALAR',
      upd_popup_later: 'Más tarde'
    },
    ru: {
      upd_popup_badge_beta: '🧪 БЕТА-ОБНОВЛЕНИЕ',
      upd_popup_badge_stable: '✨ НОВОЕ ОБНОВЛЕНИЕ',
      upd_popup_title_fmt: 'Lumora v{ver} готова!',
      upd_popup_notes_hdr: 'Список изменений',
      upd_popup_open_gh: 'На GitHub ↗',
      upd_popup_hint: 'После загрузки обновление установится в фоновом режиме и лаунчер перезапустится.',
      upd_popup_dl_btn: '⬇ СКАЧАТЬ И УСТАНОВИТЬ',
      upd_popup_installing_btn: '⏳ ЗАГРУЗКА...',
      upd_popup_restart_btn: '🚀 ПЕРЕЗАПУСТИТЬ И УСТАНОВИТЬ',
      upd_popup_later: 'Позже'
    },
    fr: {
      upd_popup_badge_beta: '🧪 MISE À JOUR BÊTA',
      upd_popup_badge_stable: '✨ NOUVELLE VERSION',
      upd_popup_title_fmt: 'Lumora v{ver} est prête !',
      upd_popup_notes_hdr: 'Notes de version',
      upd_popup_open_gh: 'Voir sur GitHub ↗',
      upd_popup_hint: 'Une fois téléchargée, la mise à jour s\'installe automatiquement en arrière-plan.',
      upd_popup_dl_btn: '⬇ TÉLÉCHARGER ET INSTALLER',
      upd_popup_installing_btn: '⏳ TÉLÉCHARGEMENT...',
      upd_popup_restart_btn: '🚀 REDÉMARRER ET INSTALLER',
      upd_popup_later: 'Plus tard'
    },
    pt: {
      upd_popup_badge_beta: '🧪 ATUALIZAÇÃO BETA',
      upd_popup_badge_stable: '✨ NOVA VERSÃO',
      upd_popup_title_fmt: 'Lumora v{ver} pronta!',
      upd_popup_notes_hdr: 'Notas da versão',
      upd_popup_open_gh: 'Ver no GitHub ↗',
      upd_popup_hint: 'Após baixar, o Lumora atualiza silenciosamente em segundo plano e reinicia sozinho.',
      upd_popup_dl_btn: '⬇ BAIXAR E INSTALAR',
      upd_popup_installing_btn: '⏳ BAIXANDO...',
      upd_popup_restart_btn: '🚀 REINICIAR E INSTALAR',
      upd_popup_later: 'Depois'
    }
  };

  const V130_TRANSLATIONS = {
    tr: {
      btn_mod_doctor: '🩺 Mod Doktoru',
      doc_title: '🩺 Mod & Bağımlılık Doktoru',
      doc_clean_fmt: '✓ {n} mod tarandı: Eksik kütüphane veya sürüm çakışması bulunmadı!',
      doc_issues_fmt: '⚠ {n} mod tarandı, {c} olası sorun bulundu:',
      doc_missing_dep: 'Eksik Kütüphane: "{dep}" gerektiriyor',
      doc_mc_mismatch: 'Sürüm Uyumsuzluğu: MC {req} için yapılmış (Profil: {cur})',
      doc_search_mr: "🔍 Modrinth'te Bul",
      doc_launch_anyway: '▶ Yine de Oyunu Başlat',
      sc_copy_btn: '📋 Kopyala',
      sc_copy_preview_btn: '📋 Resmi Panoya Kopyala',
      sc_copied_toast: '📋 Ekran görüntüsü panoya kopyalandı! (Ctrl+V ile yapıştırabilirsin)',
      cmd_ph: "Profil değiştir, Modrinth'te ara, komut çalıştır... (Ctrl+K)"
    },
    en: {
      btn_mod_doctor: '🩺 Mod Doctor',
      doc_title: '🩺 Mod & Dependency Doctor',
      doc_clean_fmt: '✓ {n} mods scanned: No missing dependencies or version conflicts found!',
      doc_issues_fmt: '⚠ {n} mods scanned, {c} potential issue(s) found:',
      doc_missing_dep: 'Missing Dependency: requires "{dep}"',
      doc_mc_mismatch: 'Version Mismatch: built for MC {req} (Profile: {cur})',
      doc_search_mr: '🔍 Find on Modrinth',
      doc_launch_anyway: '▶ Launch Anyway',
      sc_copy_btn: '📋 Copy',
      sc_copy_preview_btn: '📋 Copy Image to Clipboard',
      sc_copied_toast: '📋 Screenshot copied to clipboard! (Paste with Ctrl+V)',
      cmd_ph: 'Switch profile, search Modrinth, run command... (Ctrl+K)'
    },
    de: {
      btn_mod_doctor: '🩺 Mod-Doktor',
      doc_title: '🩺 Mod- & Abhängigkeits-Doktor',
      doc_clean_fmt: '✓ {n} Mods geprüft: Keine fehlenden Bibliotheken oder Konflikte!',
      doc_issues_fmt: '⚠ {n} Mods geprüft, {c} mögliche Probleme gefunden:',
      doc_missing_dep: 'Fehlende Bibliothek: benötigt "{dep}"',
      doc_mc_mismatch: 'Versionskonflikt: für MC {req} erstellt (Profil: {cur})',
      doc_search_mr: '🔍 Auf Modrinth suchen',
      doc_launch_anyway: '▶ Trotzdem starten',
      sc_copy_btn: '📋 Kopieren',
      sc_copy_preview_btn: '📋 Bild in Zwischenablage kopieren',
      sc_copied_toast: '📋 Screenshot kopiert! (Einfügen mit Strg+V)',
      cmd_ph: 'Profil wechseln, Modrinth durchsuchen, Befehl ausführen... (Strg+K)'
    },
    es: {
      btn_mod_doctor: '🩺 Doctor de Mods',
      doc_title: '🩺 Doctor de Mods y Dependencias',
      doc_clean_fmt: '✓ {n} mods analizados: ¡Sin dependencias faltantes ni conflictos!',
      doc_issues_fmt: '⚠ {n} mods analizados, {c} problema(s) encontrado(s):',
      doc_missing_dep: 'Dependencia faltante: requiere "{dep}"',
      doc_mc_mismatch: 'Versión incompatible: hecho para MC {req} (Perfil: {cur})',
      doc_search_mr: '🔍 Buscar en Modrinth',
      doc_launch_anyway: '▶ Iniciar de todos modos',
      sc_copy_btn: '📋 Copiar',
      sc_copy_preview_btn: '📋 Copiar imagen al portapapeles',
      sc_copied_toast: '📋 ¡Captura copiada al portapapeles! (Pega con Ctrl+V)',
      cmd_ph: 'Cambiar perfil, buscar en Modrinth, ejecutar comando... (Ctrl+K)'
    },
    ru: {
      btn_mod_doctor: '🩺 Доктор модов',
      doc_title: '🩺 Проверка модов и зависимостей',
      doc_clean_fmt: '✓ Проверено модов: {n}. Пропущенных библиотек и конфликтов не найдено!',
      doc_issues_fmt: '⚠ Проверено модов: {n}, найдено проблем: {c}:',
      doc_missing_dep: 'Нет библиотеки: требуется "{dep}"',
      doc_mc_mismatch: 'Несовместимая версия: для MC {req} (Профиль: {cur})',
      doc_search_mr: '🔍 Найти в Modrinth',
      doc_launch_anyway: '▶ Всё равно запустить',
      sc_copy_btn: '📋 Копировать',
      sc_copy_preview_btn: '📋 Копировать в буфер',
      sc_copied_toast: '📋 Скриншот скопирован в буфер! (Вставить: Ctrl+V)',
      cmd_ph: 'Сменить профиль, поиск Modrinth, команда... (Ctrl+K)'
    },
    fr: {
      btn_mod_doctor: '🩺 Docteur de Mods',
      doc_title: '🩺 Analyse des Mods & Dépendances',
      doc_clean_fmt: '✓ {n} mods analysés : aucune dépendance manquante ni conflit !',
      doc_issues_fmt: '⚠ {n} mods analysés, {c} problème(s) détecté(s) :',
      doc_missing_dep: 'Dépendance manquante : requiert "{dep}"',
      doc_mc_mismatch: 'Version incompatible : conçu pour MC {req} (Profil : {cur})',
      doc_search_mr: '🔍 Chercher sur Modrinth',
      doc_launch_anyway: '▶ Lancer quand même',
      sc_copy_btn: '📋 Copier',
      sc_copy_preview_btn: "📋 Copier l'image dans le presse-papiers",
      sc_copied_toast: '📋 Capture copiée ! (Coller avec Ctrl+V)',
      cmd_ph: 'Changer de profil, chercher sur Modrinth, commande... (Ctrl+K)'
    },
    pt: {
      btn_mod_doctor: '🩺 Doutor de Mods',
      doc_title: '🩺 Doutor de Mods e Dependências',
      doc_clean_fmt: '✓ {n} mods verificados: Nenhuma dependência faltando!',
      doc_issues_fmt: '⚠ {n} mods verificados, {c} possível(is) problema(s):',
      doc_missing_dep: 'Dependência faltando: requer "{dep}"',
      doc_mc_mismatch: 'Incompatível: feito para MC {req} (Perfil: {cur})',
      doc_search_mr: '🔍 Buscar no Modrinth',
      doc_launch_anyway: '▶ Iniciar mesmo assim',
      sc_copy_btn: '📋 Copiar',
      sc_copy_preview_btn: '📋 Copiar imagem para área de transferência',
      sc_copied_toast: '📋 Captura copiada! (Cole com Ctrl+V)',
      cmd_ph: 'Trocar perfil, buscar no Modrinth, comando... (Ctrl+K)'
    }
  };

  const V140_TRANSLATIONS = {
    tr: {
      btn_import_cf: '🔥 CurseForge .zip',
      cf_importing: '⏳ CurseForge İçe Aktarılıyor...',
      cf_done_fmt: '"{name}" ({ok}/{total} mod) başarıyla kuruldu! 🎉',
      cf_manual_title: 'Bazı modlar 3. parti indirmeye kapalı',
      cf_manual_sub: 'Aşağıdaki modların geliştiricileri otomatik indirmeyi kısıtlamış. Tarayıcıda indirip pencereye sürükleyip bırakabilirsin.',
      cf_open_tab: 'Tarayıcıda İndir ↗',
      cf_open_all: '🌐 Tümünü Tarayıcıda Aç',
      cf_open_mods: '📂 mods Klasörünü Aç',
      set_ram_saver: '🪶 Oyun Başlayınca RAM Tasarrufu (Önerilen)',
      set_ram_saver_hint: 'Oyun açılınca launcher penceresini kapatıp ~300 MB Electron RAM\'ini oyuna bırakır, oyun kapanınca geri açılır',
      set_discord_id_lbl: 'Discord Application Client ID (İsteğe Bağlı)',
      set_discord_id_ph: 'Örn: 1234567890123456789 (Discord Developer Portal)'
    },
    en: {
      btn_import_cf: '🔥 CurseForge .zip',
      cf_importing: '⏳ Importing CurseForge...',
      cf_done_fmt: '"{name}" ({ok}/{total} mods) installed! 🎉',
      cf_manual_title: 'Some mods restrict 3rd-party downloads',
      cf_manual_sub: 'These mod authors disabled API downloads. Download them in your browser and drag & drop them onto Lumora.',
      cf_open_tab: 'Download ↗',
      cf_open_all: '🌐 Open All in Browser',
      cf_open_mods: '📂 Open mods Folder',
      set_ram_saver: '🪶 Low-RAM Mode on Launch (Recommended)',
      set_ram_saver_hint: 'Destroys the launcher window while playing to free ~300 MB of Electron RAM, and restores it automatically on exit',
      set_discord_id_lbl: 'Discord Application Client ID (Optional)',
      set_discord_id_ph: 'e.g. 1234567890123456789 (from Discord Developer Portal)'
    },
    de: {
      btn_import_cf: '🔥 CurseForge .zip',
      cf_importing: '⏳ Importiere CurseForge...',
      cf_done_fmt: '"{name}" ({ok}/{total} Mods) installiert! 🎉',
      cf_manual_title: 'Einige Mods blockieren Drittanbieter-Downloads',
      cf_manual_sub: 'Lade diese Mods im Browser herunter und ziehe sie einfach ins Lumora-Fenster.',
      cf_open_tab: 'Herunterladen ↗',
      cf_open_all: '🌐 Alle im Browser öffnen',
      cf_open_mods: '📂 mods-Ordner öffnen',
      set_ram_saver: '🪶 RAM-Sparmodus beim Spielstart (Empfohlen)',
      set_ram_saver_hint: 'Schließt das Launcher-Fenster im Spiel (~300 MB RAM gespart) und öffnet es danach wieder',
      set_discord_id_lbl: 'Discord Application Client ID (Optional)',
      set_discord_id_ph: 'z.B. 1234567890123456789 (Discord Developer Portal)'
    },
    es: {
      btn_import_cf: '🔥 CurseForge .zip',
      cf_importing: '⏳ Importando CurseForge...',
      cf_done_fmt: '"{name}" ({ok}/{total} mods) instalado! 🎉',
      cf_manual_title: 'Algunos mods restringen descargas de terceros',
      cf_manual_sub: 'Descárgalos en tu navegador y arrástralos a la ventana de Lumora.',
      cf_open_tab: 'Descargar ↗',
      cf_open_all: '🌐 Abrir todos en navegador',
      cf_open_mods: '📂 Abrir carpeta mods',
      set_ram_saver: '🪶 Modo Ahorro de RAM al jugar (Recomendado)',
      set_ram_saver_hint: 'Cierra la ventana del launcher al iniciar para liberar ~300 MB de RAM y vuelve al salir',
      set_discord_id_lbl: 'Discord Application Client ID (Opcional)',
      set_discord_id_ph: 'Ej: 1234567890123456789 (Discord Developer Portal)'
    },
    ru: {
      btn_import_cf: '🔥 CurseForge .zip',
      cf_importing: '⏳ Импорт CurseForge...',
      cf_done_fmt: '"{name}" ({ok}/{total} модов) установлено! 🎉',
      cf_manual_title: 'Некоторые моды запрещают загрузку через API',
      cf_manual_sub: 'Скачайте их в браузере и перетащите прямо в окно Lumora.',
      cf_open_tab: 'Скачать ↗',
      cf_open_all: '🌐 Открыть все в браузере',
      cf_open_mods: '📂 Открыть папку mods',
      set_ram_saver: '🪶 Экономия ОЗУ при запуске (Рекомендуется)',
      set_ram_saver_hint: 'Выгружает окно лаунчера во время игры (~300 МБ ОЗУ) и возвращает после выхода',
      set_discord_id_lbl: 'Discord Application Client ID (Необязательно)',
      set_discord_id_ph: 'Напр.: 1234567890123456789 (Discord Developer Portal)'
    },
    fr: {
      btn_import_cf: '🔥 CurseForge .zip',
      cf_importing: '⏳ Importation CurseForge...',
      cf_done_fmt: '"{name}" ({ok}/{total} mods) installé ! 🎉',
      cf_manual_title: 'Certains mods bloquent le téléchargement tiers',
      cf_manual_sub: 'Téléchargez-les dans votre navigateur puis glissez-déposez-les dans Lumora.',
      cf_open_tab: 'Télécharger ↗',
      cf_open_all: '🌐 Tout ouvrir dans le navigateur',
      cf_open_mods: '📂 Ouvrir le dossier mods',
      set_ram_saver: '🪶 Mode Économie RAM en jeu (Recommandé)',
      set_ram_saver_hint: 'Ferme la fenêtre Electron en jeu (~300 Mo libérés) et la rouvre automatiquement à la sortie',
      set_discord_id_lbl: 'Discord Application Client ID (Optionnel)',
      set_discord_id_ph: 'Ex : 1234567890123456789 (Discord Developer Portal)'
    },
    pt: {
      btn_import_cf: '🔥 CurseForge .zip',
      cf_importing: '⏳ Importando CurseForge...',
      cf_done_fmt: '"{name}" ({ok}/{total} mods) instalado! 🎉',
      cf_manual_title: 'Alguns mods bloqueiam download por terceiros',
      cf_manual_sub: 'Baixe-os pelo navegador e arraste-os para a janela do Lumora.',
      cf_open_tab: 'Baixar ↗',
      cf_open_all: '🌐 Abrir todos no navegador',
      cf_open_mods: '📂 Abrir pasta mods',
      set_ram_saver: '🪶 Modo Economia de RAM ao jogar (Recomendado)',
      set_ram_saver_hint: 'Fecha a janela Electron durante o jogo (~300 MB livres) e reabre ao sair',
      set_discord_id_lbl: 'Discord Application Client ID (Opcional)',
      set_discord_id_ph: 'Ex: 1234567890123456789 (Discord Developer Portal)'
    }
  };

  for (const [k, obj] of Object.entries(POPUP_TRANSLATIONS)) {
    if (EXTRA_TRANSLATIONS[k]) Object.assign(EXTRA_TRANSLATIONS[k], obj);
  }
  for (const [k, obj] of Object.entries(V130_TRANSLATIONS)) {
    if (EXTRA_TRANSLATIONS[k]) Object.assign(EXTRA_TRANSLATIONS[k], obj);
  }
  const V150_TRANSLATIONS = {
    tr: {
      mp_on: '✨ Oyun İçi Lumora Menü: Açık',
      mp_off: '✨ Oyun İçi Lumora Menü: Kapalı',
      mp_toast_on: '✨ Lumora Aurora Menü Teması aktif profile kuruldu! Oyunu açtığında aktif olacak.',
      mp_toast_off: 'Oyun içi Lumora Menü Teması kapatıldı.',
      bento_worlds: '🌍 Son Dünyalar (Hızlı Giriş)',
      bento_servers: '🌐 Hızlı Sunucular',
      bento_all: 'Tümü →',
      bento_no_worlds: 'Bu profilde henüz dünya yok. Oyuna girip ilk dünyanı oluştur!',
      bento_no_servers: 'Kayıtlı sunucu yok. Sunucular sekmesinden ekleyebilirsin.',
      mr_relaxed_tag: ' · (Yakın sürümler dahil)'
    },
    en: {
      mp_on: '✨ Lumora In-Game Menu: ON',
      mp_off: '✨ Lumora In-Game Menu: OFF',
      mp_toast_on: '✨ Lumora Aurora Menu Theme enabled for this profile!',
      mp_toast_off: 'Lumora In-Game Menu Theme disabled.',
      bento_worlds: '🌍 Recent Worlds (QuickPlay)',
      bento_servers: '🌐 Quick Join Servers',
      bento_all: 'All →',
      bento_no_worlds: 'No singleplayer worlds in this profile yet.',
      bento_no_servers: 'No saved servers yet.',
      mr_relaxed_tag: ' · (Includes nearby versions)'
    },
    de: {
      mp_on: '✨ Lumora Spielmenü: AN',
      mp_off: '✨ Lumora Spielmenü: AUS',
      mp_toast_on: '✨ Lumora Aurora Menü-Theme aktiviert!',
      mp_toast_off: 'Lumora Spielmenü deaktiviert.',
      bento_worlds: '🌍 Letzte Welten (Schnellstart)',
      bento_servers: '🌐 Schnellbeitritt Server',
      bento_all: 'Alle →',
      bento_no_worlds: 'Noch keine Welten in diesem Profil.',
      bento_no_servers: 'Keine Server gespeichert.',
      mr_relaxed_tag: ' · (Ähnliche Versionen)'
    },
    es: {
      mp_on: '✨ Menú Lumora en juego: SÍ',
      mp_off: '✨ Menú Lumora en juego: NO',
      mp_toast_on: '✨ ¡Tema de menú Lumora Aurora activado!',
      mp_toast_off: 'Tema de menú Lumora desactivado.',
      bento_worlds: '🌍 Mundos recientes (Inicio rápido)',
      bento_servers: '🌐 Servidores rápidos',
      bento_all: 'Todos →',
      bento_no_worlds: 'Aún no hay mundos en este perfil.',
      bento_no_servers: 'No hay servidores guardados.',
      mr_relaxed_tag: ' · (Incluye versiones cercanas)'
    },
    ru: {
      mp_on: '✨ Меню Lumora в игре: ВКЛ',
      mp_off: '✨ Меню Lumora в игре: ВЫКЛ',
      mp_toast_on: '✨ Тема меню Lumora Aurora включена для профиля!',
      mp_toast_off: 'Тема меню Lumora отключена.',
      bento_worlds: '🌍 Последние миры (Быстрый вход)',
      bento_servers: '🌐 Быстрые серверы',
      bento_all: 'Все →',
      bento_no_worlds: 'В этом профиле пока нет миров.',
      bento_no_servers: 'Нет сохранённых серверов.',
      mr_relaxed_tag: ' · (Близкие версии)'
    },
    fr: {
      mp_on: '✨ Menu Lumora en jeu : ON',
      mp_off: '✨ Menu Lumora en jeu : OFF',
      mp_toast_on: '✨ Thème de menu Lumora Aurora activé !',
      mp_toast_off: 'Thème de menu Lumora désactivé.',
      bento_worlds: '🌍 Mondes récents (QuickPlay)',
      bento_servers: '🌐 Serveurs rapides',
      bento_all: 'Tout →',
      bento_no_worlds: 'Aucun monde dans ce profil.',
      bento_no_servers: 'Aucun serveur enregistré.',
      mr_relaxed_tag: ' · (Versions proches incluses)'
    },
    pt: {
      mp_on: '✨ Menu Lumora no jogo: ON',
      mp_off: '✨ Menu Lumora no jogo: OFF',
      mp_toast_on: '✨ Tema de menu Lumora Aurora ativado!',
      mp_toast_off: 'Tema de menu Lumora desativado.',
      bento_worlds: '🌍 Mundos recentes (QuickPlay)',
      bento_servers: '🌐 Servidores rápidos',
      bento_all: 'Todos →',
      bento_no_worlds: 'Nenhum mundo neste perfil ainda.',
      bento_no_servers: 'Nenhum servidor salvo.',
      mr_relaxed_tag: ' · (Versões próximas incluídas)'
    }
  };

  const V160_TRANSLATIONS = {
    tr: {
      mp_on_client: '✨ Lumora Client UI: Açık (Özel Menü + İntro)',
      mp_installing: '⏳ Lumora Client UI kuruluyor...',
      mp_toast_client_on: '✨ Lumora Client UI (FancyMenu LabyMod/Badlion düzeni + 360° Aurora Panorama) aktif edildi!'
    },
    en: {
      mp_on_client: '✨ Lumora Client UI: ON (Custom Menu + Intro)',
      mp_installing: '⏳ Installing Lumora Client UI...',
      mp_toast_client_on: '✨ Lumora Client UI (LabyMod-style Sidebar + 360° Aurora Panorama) enabled!'
    },
    de: {
      mp_on_client: '✨ Lumora Client UI: AN (Menü + Intro)',
      mp_installing: '⏳ Installiere Lumora Client UI...',
      mp_toast_client_on: '✨ Lumora Client UI (Sidebar-Menü + 360° Aurora Panorama) aktiviert!'
    },
    es: {
      mp_on_client: '✨ Lumora Client UI: SÍ (Menú + Intro)',
      mp_installing: '⏳ Instalando Lumora Client UI...',
      mp_toast_client_on: '✨ ¡Lumora Client UI (Menú lateral + Panorama Aurora 360°) activado!'
    },
    ru: {
      mp_on_client: '✨ Lumora Client UI: ВКЛ (Меню + Интро)',
      mp_installing: '⏳ Установка Lumora Client UI...',
      mp_toast_client_on: '✨ Lumora Client UI (Боковое меню + 360° панорама Aurora) включён!'
    },
    fr: {
      mp_on_client: '✨ Lumora Client UI : ON (Menu + Intro)',
      mp_installing: '⏳ Installation de Lumora Client UI...',
      mp_toast_client_on: '✨ Lumora Client UI (Barre latérale + Panorama Aurora 360°) activé !'
    },
    pt: {
      mp_on_client: '✨ Lumora Client UI: ON (Menu + Intro)',
      mp_installing: '⏳ Instalando Lumora Client UI...',
      mp_toast_client_on: '✨ Lumora Client UI (Menu lateral + Panorama Aurora 360°) ativado!'
    }
  };

  for (const [k, obj] of Object.entries(V140_TRANSLATIONS)) {
    if (EXTRA_TRANSLATIONS[k]) Object.assign(EXTRA_TRANSLATIONS[k], obj);
  }
  for (const [k, obj] of Object.entries(V150_TRANSLATIONS)) {
    if (EXTRA_TRANSLATIONS[k]) Object.assign(EXTRA_TRANSLATIONS[k], obj);
  }
  const V161_TRANSLATIONS = {
    tr: {
      nav_news: 'Haberler',
      news_page_title: 'Minecraft Haberleri & Yama Notları',
      news_page_sub: 'Resmi Mojang Java Edition güncellemeleri ve yama notları anlık olarak listelenir.',
      news_refresh: '🔄 Yenile',
      home_news_title: '📰 Minecraft Haberleri & Yama Notları',
      set_tab_general: '⚙️ Oyun & Sistem',
      set_tab_appearance: '🎨 Görünüm & Client UI',
      set_client_ui_title: '✨ Oyun İçi Lumora Client UI & Özel Açılış Ekranı',
      set_client_ui_sub: 'Tek tek profil seçmeden tüm profillerde oyun başlarken otomatik uygulanır',
      set_client_ui_toggle: 'Oyun İçi Lumora Client UI & Koyu Açılış Ekranı',
      set_client_ui_hint: 'Modlu profillerde karanlık Aurora yükleme ekranı (Mojang kırmızı ekranı yerine), LabyMod tarzı sol cam menü + 3D oyuncu ve 360° Aurora panoramayı otomatik uygular'
    },
    en: {
      nav_news: 'News',
      news_page_title: 'Minecraft News & Patch Notes',
      news_page_sub: 'Official Mojang Java Edition updates and patch notes loaded live.',
      news_refresh: '🔄 Refresh',
      home_news_title: '📰 Minecraft News & Patch Notes',
      set_tab_general: '⚙️ Game & System',
      set_tab_appearance: '🎨 Appearance & Client UI',
      set_client_ui_title: '✨ Lumora In-Game Client UI & Dark Loading Screen',
      set_client_ui_sub: 'Automatically applied across all profiles on launch without extra clicks',
      set_client_ui_toggle: 'Auto-Enable Lumora Client UI & Dark Loading Screen',
      set_client_ui_hint: 'Automatically enables dark Aurora loading screen (replaces Mojang red screen), LabyMod-style glass sidebar + 3D player, and 360° Aurora panorama on modded profiles'
    },
    de: {
      nav_news: 'Neuigkeiten',
      news_page_title: 'Minecraft News & Patchnotes',
      news_page_sub: 'Offizielle Mojang Java Edition Updates und Patchnotes live geladen.',
      news_refresh: '🔄 Aktualisieren',
      home_news_title: '📰 Minecraft News & Patchnotes',
      set_tab_general: '⚙️ Spiel & System',
      set_tab_appearance: '🎨 Aussehen & Client UI',
      set_client_ui_title: '✨ Lumora Spielmenü & Dunkler Ladebildschirm',
      set_client_ui_sub: 'Wird beim Spielstart automatisch für alle Profile angewendet',
      set_client_ui_toggle: 'Lumora Client UI & Dunklen Ladebildschirm aktivieren',
      set_client_ui_hint: 'Aktiviert automatisch das dunkle Aurora-Lademenü, die LabyMod-ähnliche Seitenleiste + 3D-Spieler und das 360° Aurora-Panorama'
    },
    es: {
      nav_news: 'Noticias',
      news_page_title: 'Noticias y Notas de Minecraft',
      news_page_sub: 'Actualizaciones oficiales de Mojang Java Edition en tiempo real.',
      news_refresh: '🔄 Actualizar',
      home_news_title: '📰 Noticias y Notas de Minecraft',
      set_tab_general: '⚙️ Juego y Sistema',
      set_tab_appearance: '🎨 Apariencia & Client UI',
      set_client_ui_title: '✨ Lumora Client UI y Pantalla de Carga Oscura',
      set_client_ui_sub: 'Se aplica automáticamente en todos los perfiles al iniciar el juego',
      set_client_ui_toggle: 'Activar Lumora Client UI y Pantalla de Carga Oscura',
      set_client_ui_hint: 'Activa pantalla de carga Aurora oscura, menú lateral estilo LabyMod + jugador 3D y panorama 360° automáticamente'
    },
    ru: {
      nav_news: 'Новости',
      news_page_title: 'Новости и патчноуты Minecraft',
      news_page_sub: 'Официальные обновления Mojang Java Edition в реальном времени.',
      news_refresh: '🔄 Обновить',
      home_news_title: '📰 Новости Minecraft',
      set_tab_general: '⚙️ Игра и Система',
      set_tab_appearance: '🎨 Внешний вид & UI',
      set_client_ui_title: '✨ Lumora Client UI и тёмный экран загрузки',
      set_client_ui_sub: 'Применяется автоматически при запуске игры во всех профилях',
      set_client_ui_toggle: 'Включить Lumora Client UI и тёмную загрузку',
      set_client_ui_hint: 'Автоматически включает тёмный экран загрузки Aurora, боковое меню в стиле LabyMod + 3D игрока и панораму 360°'
    },
    fr: {
      nav_news: 'Actualités',
      news_page_title: 'Actualités & Notes de version',
      news_page_sub: 'Mises à jour officielles Mojang Java Edition en direct.',
      news_refresh: '🔄 Actualiser',
      home_news_title: '📰 Actualités Minecraft',
      set_tab_general: '⚙️ Jeu & Système',
      set_tab_appearance: '🎨 Apparence & Client UI',
      set_client_ui_title: '✨ Lumora Client UI & Écran de chargement sombre',
      set_client_ui_sub: 'Appliqué automatiquement au lancement sur tous vos profils',
      set_client_ui_toggle: 'Activer Lumora Client UI & chargement sombre',
      set_client_ui_hint: 'Active automatiquement l\'écran de chargement Aurora sombre, le menu latéral LabyMod + joueur 3D et le panorama 360°'
    },
    pt: {
      nav_news: 'Notícias',
      news_page_title: 'Notícias & Notas do Minecraft',
      news_page_sub: 'Atualizações oficiais da Mojang Java Edition carregadas ao vivo.',
      news_refresh: '🔄 Atualizar',
      home_news_title: '📰 Notícias & Notas do Minecraft',
      set_tab_general: '⚙️ Jogo e Sistema',
      set_tab_appearance: '🎨 Aparência & Client UI',
      set_client_ui_title: '✨ Lumora Client UI & Tela de Carregamento Escura',
      set_client_ui_sub: 'Aplicado automaticamente ao iniciar o jogo em todos os perfis',
      set_client_ui_toggle: 'Ativar Lumora Client UI & Tela Escura',
      set_client_ui_hint: 'Ativa automaticamente tela de carregamento Aurora escura, menu lateral estilo LabyMod + jogador 3D e panorama 360°'
    }
  };

  for (const [k, obj] of Object.entries(V160_TRANSLATIONS)) {
    if (EXTRA_TRANSLATIONS[k]) Object.assign(EXTRA_TRANSLATIONS[k], obj);
  }
  for (const [k, obj] of Object.entries(V161_TRANSLATIONS)) {
    if (EXTRA_TRANSLATIONS[k]) Object.assign(EXTRA_TRANSLATIONS[k], obj);
  }

  const V200_TRANSLATIONS = {
    tr: {
      skin_hint_btn: '👕 Skin Stüdyosu',
      home_news_title: '📰 Minecraft Haberleri',
      lay_modern_t: 'Sinematik Üst Menü',
      lay_modern_d: 'Tam ekran atmosferik sahne, üst oyun menüsü ve canlı 3B karakter',
      lay_compact_t: 'Klasik Yan Menü',
      lay_compact_d: 'Sol tarafta dikey cam kenar çubuğu ve geniş çalışma alanı',
      lay_minimal_t: 'Minimalist Odak',
      lay_minimal_d: 'Alt kartlar gizli, yalnızca oyna paneli ve canlı 3B karakter'
    },
    en: {
      skin_hint_btn: '👕 Skin Studio',
      home_news_title: '📰 Minecraft News',
      lay_modern_t: 'Cinematic Top Bar',
      lay_modern_d: 'Full-bleed scenic stage, sleek top game bar, and live 3D character',
      lay_compact_t: 'Classic Sidebar',
      lay_compact_d: 'Vertical frosted glass rail on the left with wide workspace',
      lay_minimal_t: 'Minimal Focus',
      lay_minimal_d: 'Bottom cards hidden, clean launch bar and 3D character only'
    },
    de: {
      skin_hint_btn: '👕 Skin-Studio',
      home_news_title: '📰 Minecraft News',
      lay_modern_t: 'Kino-Menüleiste',
      lay_modern_d: 'Vollbild-Szene, schlanke obere Leiste und 3D-Charakter',
      lay_compact_t: 'Klassische Seitenleiste',
      lay_compact_d: 'Vertikale Glas-Leiste links mit viel Arbeitsfläche',
      lay_minimal_t: 'Minimaler Fokus',
      lay_minimal_d: 'Untere Karten ausgeblendet, Fokus auf Start und 3D-Skin'
    },
    es: {
      skin_hint_btn: '👕 Estudio de Skin',
      home_news_title: '📰 Noticias Minecraft',
      lay_modern_t: 'Barra Superior Cinemática',
      lay_modern_d: 'Escena a pantalla completa, barra superior y personaje 3D en vivo',
      lay_compact_t: 'Menú Lateral Clásico',
      lay_compact_d: 'Barra vertical de cristal a la izquierda y espacio amplio',
      lay_minimal_t: 'Enfoque Minimalista',
      lay_minimal_d: 'Tarjetas inferiores ocultas, solo panel de juego y personaje 3D'
    },
    ru: {
      skin_hint_btn: '👕 Студия скинов',
      home_news_title: '📰 Новости Minecraft',
      lay_modern_t: 'Верхняя панель',
      lay_modern_d: 'Полноэкранная сцена, верхнее меню и живой 3D персонаж',
      lay_compact_t: 'Боковое меню',
      lay_compact_d: 'Вертикальная стеклянная панель слева',
      lay_minimal_t: 'Минимализм',
      lay_minimal_d: 'Нижние карточки скрыты, только запуск и 3D персонаж'
    },
    fr: {
      skin_hint_btn: '👕 Studio de Skin',
      home_news_title: '📰 Actus Minecraft',
      lay_modern_t: 'Barre Supérieure Cinéma',
      lay_modern_d: 'Scène plein écran, barre supérieure épurée et personnage 3D',
      lay_compact_t: 'Barre Latérale Classique',
      lay_compact_d: 'Menu vertical en verre à gauche et large espace',
      lay_minimal_t: 'Focus Minimaliste',
      lay_minimal_d: 'Cartes du bas masquées, panneau de lancement et 3D uniquement'
    },
    pt: {
      skin_hint_btn: '👕 Estúdio de Skin',
      home_news_title: '📰 Notícias Minecraft',
      lay_modern_t: 'Barra Superior Cinemática',
      lay_modern_d: 'Cena em tela cheia, menu superior e personagem 3D ao vivo',
      lay_compact_t: 'Menu Lateral Clássico',
      lay_compact_d: 'Barra vertical em vidro à esquerda e espaço amplo',
      lay_minimal_t: 'Foco Minimalista',
      lay_minimal_d: 'Cartões inferiores ocultos, apenas painel de jogo e 3D'
    }
  };

  for (const [k, obj] of Object.entries(V200_TRANSLATIONS)) {
    if (EXTRA_TRANSLATIONS[k]) Object.assign(EXTRA_TRANSLATIONS[k], obj);
  }

  const V201_TRANSLATIONS = {
    tr: {
      eff_card_title: '✨ Neon Parıltı & Kış Atmosferi',
      eff_card_sub: 'Sade koyu görünüm veya canlı neon efektleri ile kar yağışını isteğine göre açıp kapat',
      neon_title: '✨ Neon Parıltı & Canlı Renk Efektleri',
      neon_hint: 'Kapalıyken sade ve göz yormayan koyu görünüm kullanılır; açıldığında renkli parıltılar aktif olur',
      snow_title: '❄️ Yılbaşı / Kış Kar Yağışı',
      snow_hint: 'Arka plan sahnesinde yumuşak ve hafif kar taneleri yağar',
      mr_filter_all: '🌐 Tüm Sürümler Dahil',
      mr_filter_strict: '🎯 Yalnızca Tam Uyumlular',
      mr_compat_other: 'Farklı Sürüm',
      md_deps_title: '🧩 Gerekli API & Bağımlılık Modları',
      md_req_api: 'Zorunlu API',
      md_opt_api: 'İsteğe Bağlı',
      md_no_deps: 'Bu mod ekstra bir API veya kütüphane gerektirmiyor.',
      md_loaders: 'Yükleyiciler',
      md_versions: 'Desteklenen Sürümler',
      md_compat_exact: 'Tam Uyumlu',
      md_compat_family: 'Yakın Sürüm Uyumlu',
      md_open_web: 'Modrinth ↗'
    },
    en: {
      eff_card_title: '✨ Neon Glow & Winter Atmosphere',
      eff_card_sub: 'Switch between the calm cohesive dark UI or vibrant neon glow, plus seasonal snowfall',
      neon_title: '✨ Neon Glow & Vivid Accents',
      neon_hint: 'When off, keeps a calm restrained dark palette; turn on for vivid glowing accents and particles',
      snow_title: '❄️ Winter / Holiday Snowfall',
      snow_hint: 'Renders gentle drifting snowflakes across the backdrop',
      mr_filter_all: '🌐 All Versions Included',
      mr_filter_strict: '🎯 Exact Match Only',
      mr_compat_other: 'Other Version',
      md_deps_title: '🧩 Required APIs & Dependencies',
      md_req_api: 'Required API',
      md_opt_api: 'Optional',
      md_no_deps: 'No extra APIs or dependency mods required.',
      md_loaders: 'Loaders',
      md_versions: 'Supported Versions',
      md_compat_exact: 'Exact Match',
      md_compat_family: 'Minor-Version Match',
      md_open_web: 'Modrinth ↗'
    },
    de: {
      eff_card_title: '✨ Neon-Leuchten & Winteratmosphäre',
      eff_card_sub: 'Wähle zwischen ruhigem dunklen Look oder Neon-Effekten sowie leichtem Schneefall',
      neon_title: '✨ Neon-Leuchten & Kräftige Farben',
      neon_hint: 'Aus: ruhiges dunkles Design. Ein: leuchtende Farbverläufe und Partikel',
      snow_title: '❄️ Winter-Schneefall',
      snow_hint: 'Sanfte Schneeflocken im Hintergrund der Oberfläche',
      mr_filter_all: '🌐 Alle Versionen',
      mr_filter_strict: '🎯 Nur exakt kompatible',
      mr_compat_other: 'Andere Version',
      md_deps_title: '🧩 Benötigte APIs & Abhängigkeiten',
      md_req_api: 'Pflicht-API',
      md_opt_api: 'Optional',
      md_no_deps: 'Keine zusätzlichen API-Mods erforderlich.',
      md_loaders: 'Loader',
      md_versions: 'Unterstützte Versionen',
      md_compat_exact: 'Exakt kompatibel',
      md_compat_family: 'Nahe Version',
      md_open_web: 'Modrinth ↗'
    },
    es: {
      eff_card_title: '✨ Brillo Neón y Ambiente Invernal',
      eff_card_sub: 'Alterna entre un diseño oscuro sereno o efectos neón vibrantes y nieve invernal',
      neon_title: '✨ Brillo Neón y Colores Vivos',
      neon_hint: 'Desactivado: paleta oscura y limpia. Activado: brillos neón y partículas',
      snow_title: '❄️ Nieve de Invierno / Año Nuevo',
      snow_hint: 'Muestra copos de nieve suaves cayendo en el fondo',
      mr_filter_all: '🌐 Todas las versiones',
      mr_filter_strict: '🎯 Solo compatibles exactos',
      mr_compat_other: 'Otra versión',
      md_deps_title: '🧩 APIs y Dependencias Requeridas',
      md_req_api: 'API Requerida',
      md_opt_api: 'Opcional',
      md_no_deps: 'No requiere mods de API adicionales.',
      md_loaders: 'Cargadores',
      md_versions: 'Versiones compatibles',
      md_compat_exact: 'Compatible exacto',
      md_compat_family: 'Versión cercana',
      md_open_web: 'Modrinth ↗'
    },
    ru: {
      eff_card_title: '✨ Неоновое свечение и зимний снег',
      eff_card_sub: 'Переключайтесь между спокойной тёмной темой или ярким неоном, а также включите снег',
      neon_title: '✨ Неоновые эффекты и яркие акценты',
      neon_hint: 'Выкл: спокойная тёмная палитра. Вкл: яркие градиенты, свечение и частицы',
      snow_title: '❄️ Новогодний / зимний снег',
      snow_hint: 'Лёгкий падающий снег на фоне меню',
      mr_filter_all: '🌐 Все версии',
      mr_filter_strict: '🎯 Только точное совпадение',
      mr_compat_other: 'Другая версия',
      md_deps_title: '🧩 Необходимые API и зависимости',
      md_req_api: 'Обязательный API',
      md_opt_api: 'Опционально',
      md_no_deps: 'Дополнительные API-моды не требуются.',
      md_loaders: 'Загрузчики',
      md_versions: 'Поддерживаемые версии',
      md_compat_exact: 'Полная совместимость',
      md_compat_family: 'Близкая версия',
      md_open_web: 'Modrinth ↗'
    },
    fr: {
      eff_card_title: '✨ Éclat Néon & Ambiance Hivernale',
      eff_card_sub: 'Choisissez entre une interface sombre sobre ou des effets néon, avec neige saisonnière',
      neon_title: '✨ Effets Néon & Couleurs Vives',
      neon_hint: 'Désactivé : palette sombre et reposante. Activé : halos lumineux et particules',
      snow_title: '❄️ Chute de neige hivernale',
      snow_hint: 'Affiche de doux flocons de neige en arrière-plan',
      mr_filter_all: '🌐 Toutes versions incluses',
      mr_filter_strict: '🎯 Compatibles exacts uniquement',
      mr_compat_other: 'Autre version',
      md_deps_title: '🧩 APIs et Dépendances Requises',
      md_req_api: 'API Requise',
      md_opt_api: 'Optionnel',
      md_no_deps: 'Aucune API supplémentaire requise.',
      md_loaders: 'Chargeurs',
      md_versions: 'Versions supportées',
      md_compat_exact: 'Compatible exact',
      md_compat_family: 'Version proche',
      md_open_web: 'Modrinth ↗'
    },
    pt: {
      eff_card_title: '✨ Brilho Neon & Clima de Inverno',
      eff_card_sub: 'Alterne entre o visual escuro calmo ou efeitos neon vibrantes e neve suave',
      neon_title: '✨ Brilho Neon & Cores Vivas',
      neon_hint: 'Desligado: paleta escura discreta. Ligado: brilhos e partículas vibrantes',
      snow_title: '❄️ Neve de Fim de Ano / Inverno',
      snow_hint: 'Exibe flocos de neve suaves caindo ao fundo',
      mr_filter_all: '🌐 Todas as versões',
      mr_filter_strict: '🎯 Apenas exatos',
      mr_compat_other: 'Outra versão',
      md_deps_title: '🧩 APIs e Dependências Necessárias',
      md_req_api: 'API Obrigatória',
      md_opt_api: 'Opcional',
      md_no_deps: 'Não requer mods de API adicionais.',
      md_loaders: 'Carregadores',
      md_versions: 'Versões compatíveis',
      md_compat_exact: 'Compatível exato',
      md_compat_family: 'Versão próxima',
      md_open_web: 'Modrinth ↗'
    }
  };

  for (const [k, obj] of Object.entries(V201_TRANSLATIONS)) {
    if (EXTRA_TRANSLATIONS[k]) Object.assign(EXTRA_TRANSLATIONS[k], obj);
  }

  const V210_TRANSLATIONS = {
    tr: {
      store_src_mr: '🟢 Modrinth',
      store_src_cf: '🔥 CurseForge',
      mr_page_title: 'İçerik Mağazası (Modrinth & CurseForge)',
      mr_page_sub: 'Modrinth ve CurseForge üzerindeki tüm mod, modpack, shader ve kaynak paketlerini tek tıkla kur.',
      mr_tab_modpack: '📦 Modpack',
      mr_installing_pack: '⏳ Modpack indiriliyor...'
    },
    en: {
      store_src_mr: '🟢 Modrinth',
      store_src_cf: '🔥 CurseForge',
      mr_page_title: 'Content Store (Modrinth & CurseForge)',
      mr_page_sub: 'Search and 1-click install mods, modpacks, shaders, and resource packs from Modrinth and CurseForge.',
      mr_tab_modpack: '📦 Modpack',
      mr_installing_pack: '⏳ Installing modpack...'
    },
    de: {
      store_src_mr: '🟢 Modrinth',
      store_src_cf: '🔥 CurseForge',
      mr_page_title: 'Content-Store (Modrinth & CurseForge)',
      mr_page_sub: 'Mods, Modpacks, Shader und Resourcepacks direkt von Modrinth und CurseForge installieren.',
      mr_tab_modpack: '📦 Modpack',
      mr_installing_pack: '⏳ Modpack wird installiert...'
    },
    es: {
      store_src_mr: '🟢 Modrinth',
      store_src_cf: '🔥 CurseForge',
      mr_page_title: 'Tienda de Contenido (Modrinth & CurseForge)',
      mr_page_sub: 'Instala mods, modpacks, shaders y paquetes de recursos de Modrinth y CurseForge en un clic.',
      mr_tab_modpack: '📦 Modpack',
      mr_installing_pack: '⏳ Instalando modpack...'
    },
    ru: {
      store_src_mr: '🟢 Modrinth',
      store_src_cf: '🔥 CurseForge',
      mr_page_title: 'Магазин (Modrinth & CurseForge)',
      mr_page_sub: 'Устанавливайте моды, сборки, шейдеры и ресурс-паки с Modrinth и CurseForge в один клик.',
      mr_tab_modpack: '📦 Сборки',
      mr_installing_pack: '⏳ Установка сборки...'
    },
    fr: {
      store_src_mr: '🟢 Modrinth',
      store_src_cf: '🔥 CurseForge',
      mr_page_title: 'Boutique (Modrinth & CurseForge)',
      mr_page_sub: 'Installez mods, modpacks, shaders et packs de textures depuis Modrinth et CurseForge en un clic.',
      mr_tab_modpack: '📦 Modpack',
      mr_installing_pack: '⏳ Installation du modpack...'
    },
    pt: {
      store_src_mr: '🟢 Modrinth',
      store_src_cf: '🔥 CurseForge',
      mr_page_title: 'Loja (Modrinth & CurseForge)',
      mr_page_sub: 'Instale mods, modpacks, shaders e pacotes do Modrinth e CurseForge com um clique.',
      mr_tab_modpack: '📦 Modpack',
      mr_installing_pack: '⏳ Instalando modpack...'
    }
  };

  for (const [k, obj] of Object.entries(V210_TRANSLATIONS)) {
    if (EXTRA_TRANSLATIONS[k]) Object.assign(EXTRA_TRANSLATIONS[k], obj);
  }

  const V220_TRANSLATIONS = {
    tr: {
      store_loader_profile: 'Loader: Profil',
      store_loader_all: 'Loader: Tümü',
      store_ver_profile: 'Sürüm: Profil',
      store_ver_all: 'Sürüm: Tümü',
      btn_incompat_loader: 'Uyumsuz Loader',
      inst_health_title: '⚠️ Mod Sağlığı Uyarısı',
      inst_health_fix: '🧹 Otomatik Temizle',
      java_reset_auto: '⚡ Otomatiğe Al',
      lbl_inst_java: 'Profil Java',
      inst_java_auto: 'Otomatik (Önerilen)'
    },
    en: {
      store_loader_profile: 'Loader: Profile',
      store_loader_all: 'Loader: All',
      store_ver_profile: 'Version: Profile',
      store_ver_all: 'Version: All',
      btn_incompat_loader: 'Incompatible Loader',
      inst_health_title: '⚠️ Mod Health Warning',
      inst_health_fix: '🧹 Auto Clean',
      java_reset_auto: '⚡ Reset to Auto',
      lbl_inst_java: 'Profile Java',
      inst_java_auto: 'Automatic (Recommended)'
    },
    de: {
      store_loader_profile: 'Loader: Profil',
      store_loader_all: 'Loader: Alle',
      store_ver_profile: 'Version: Profil',
      store_ver_all: 'Version: Alle',
      btn_incompat_loader: 'Inkompatibler Loader',
      inst_health_title: '⚠️ Mod-Zustandsprüfung',
      inst_health_fix: '🧹 Bereinigen',
      java_reset_auto: '⚡ Automatisch',
      lbl_inst_java: 'Profil-Java',
      inst_java_auto: 'Automatisch (Empfohlen)'
    },
    es: {
      store_loader_profile: 'Loader: Perfil',
      store_loader_all: 'Loader: Todos',
      store_ver_profile: 'Versión: Perfil',
      store_ver_all: 'Versión: Todas',
      btn_incompat_loader: 'Loader incompatible',
      inst_health_title: '⚠️ Alerta de mods',
      inst_health_fix: '🧹 Limpiar auto',
      java_reset_auto: '⚡ Modo automático',
      lbl_inst_java: 'Java del perfil',
      inst_java_auto: 'Automático (Recomendado)'
    },
    ru: {
      store_loader_profile: 'Ядро: Профиль',
      store_loader_all: 'Ядро: Все',
      store_ver_profile: 'Версия: Профиль',
      store_ver_all: 'Версия: Все',
      btn_incompat_loader: 'Несовм. ядро',
      inst_health_title: '⚠️ Проверка модов',
      inst_health_fix: '🧹 Очистить',
      java_reset_auto: '⚡ Автовыбор',
      lbl_inst_java: 'Java профиля',
      inst_java_auto: 'Автоматически'
    },
    fr: {
      store_loader_profile: 'Loader : Profil',
      store_loader_all: 'Loader : Tous',
      store_ver_profile: 'Version : Profil',
      store_ver_all: 'Version : Toutes',
      btn_incompat_loader: 'Loader incompatible',
      inst_health_title: '⚠️ Alerte mods',
      inst_health_fix: '🧹 Nettoyer',
      java_reset_auto: '⚡ Mode auto',
      lbl_inst_java: 'Java du profil',
      inst_java_auto: 'Automatique'
    },
    pt: {
      store_loader_profile: 'Loader: Perfil',
      store_loader_all: 'Loader: Todos',
      store_ver_profile: 'Versão: Perfil',
      store_ver_all: 'Versão: Todas',
      btn_incompat_loader: 'Loader incompatível',
      inst_health_title: '⚠️ Alerta de mods',
      inst_health_fix: '🧹 Limpar',
      java_reset_auto: '⚡ Automático',
      lbl_inst_java: 'Java do perfil',
      inst_java_auto: 'Automático'
    }
  };

  for (const [k, obj] of Object.entries(V220_TRANSLATIONS)) {
    if (EXTRA_TRANSLATIONS[k]) Object.assign(EXTRA_TRANSLATIONS[k], obj);
  }

  const V230_TRANSLATIONS = {
    tr: {
      anim_style_lbl: 'Animasyon Modu',
      anim_opt_balanced: 'Dengeli (Önerilen)',
      anim_opt_classic: 'Sade Klasik',
      anim_opt_off: 'Kapalı',
      launch_ready_text: 'Oyun Başlatıldı — İyi Oyunlar!'
    },
    en: {
      anim_style_lbl: 'Animation Style',
      anim_opt_balanced: 'Balanced (Recommended)',
      anim_opt_classic: 'Classic Minimal',
      anim_opt_off: 'Off',
      launch_ready_text: 'Game Launched — Have Fun!'
    },
    de: {
      anim_style_lbl: 'Animationsstil',
      anim_opt_balanced: 'Ausgewogen',
      anim_opt_classic: 'Klassisch Schlicht',
      anim_opt_off: 'Aus',
      launch_ready_text: 'Spiel gestartet — Viel Spaß!'
    },
    es: {
      anim_style_lbl: 'Estilo de animación',
      anim_opt_balanced: 'Equilibrado',
      anim_opt_classic: 'Clásico Minimal',
      anim_opt_off: 'Apagado',
      launch_ready_text: 'Juego iniciado — ¡A divertirse!'
    },
    ru: {
      anim_style_lbl: 'Стиль анимаций',
      anim_opt_balanced: 'Сбалансированный',
      anim_opt_classic: 'Классический',
      anim_opt_off: 'Выкл',
      launch_ready_text: 'Игра запущена — Приятной игры!'
    },
    fr: {
      anim_style_lbl: 'Style d’animation',
      anim_opt_balanced: 'Équilibré',
      anim_opt_classic: 'Classique Sobre',
      anim_opt_off: 'Désactivé',
      launch_ready_text: 'Jeu lancé — Bon jeu !'
    },
    pt: {
      anim_style_lbl: 'Estilo de animação',
      anim_opt_balanced: 'Equilibrado',
      anim_opt_classic: 'Clássico Simples',
      anim_opt_off: 'Desligado',
      launch_ready_text: 'Jogo iniciado — Bom jogo!'
    }
  };

  for (const [k, obj] of Object.entries(V230_TRANSLATIONS)) {
    if (EXTRA_TRANSLATIONS[k]) Object.assign(EXTRA_TRANSLATIONS[k], obj);
  }

  for (const [k, obj] of Object.entries(EXTRA_TRANSLATIONS)) {
    if (TRANSLATIONS[k]) Object.assign(TRANSLATIONS[k], obj);
  }

  function detectSystemLanguage() {
    try {
      const langs = Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || 'tr'];
      for (const raw of langs) {
        const code = String(raw || '').toLowerCase().split('-')[0];
        if (TRANSLATIONS[code]) return code;
      }
    } catch {}
    return 'tr';
  }

  function dict(lang) {
    return TRANSLATIONS[lang || activeLang] || TRANSLATIONS.tr;
  }

  function t(key) {
    const d = dict(activeLang);
    return d[key] !== undefined ? d[key] : TRANSLATIONS.tr[key] || key;
  }

  function getGreeting(lang, name) {
    const d = dict(lang);
    const h = new Date().getHours();
    const idx = h < 6 ? 0 : h < 12 ? 1 : h < 18 ? 2 : 3;
    const part = d.greetings[idx];
    return name ? `${part}, ${name}` : part || d.greeting_anon;
  }

  function setText(sel, val) {
    const el = document.querySelector(sel);
    if (el && val !== undefined) el.textContent = val;
  }

  function setHtml(sel, val) {
    const el = document.querySelector(sel);
    if (el && val !== undefined) el.innerHTML = val;
  }

  function setPlaceholder(sel, val) {
    const el = document.querySelector(sel);
    if (el && val !== undefined) el.placeholder = val;
  }

  function fmt(key, vars = {}) {
    let str = t(key);
    for (const [k, v] of Object.entries(vars)) {
      str = str.split(`{${k}}`).join(String(v));
    }
    return str;
  }

  function applyLanguage(lang) {
    activeLang = TRANSLATIONS[lang] ? lang : 'tr';
    document.documentElement.setAttribute('lang', activeLang);
    const d = dict(activeLang);

    // Kenar çubuğu & Üst bildirim çubuğu
    setText('.nav-btn[data-page="home"] span', d.nav_home);
    setText('.nav-btn[data-page="instances"] span', d.nav_instances);
    setText('.nav-btn[data-page="modrinth"] span', d.nav_modrinth);
    setText('.nav-btn[data-page="servers"] span', d.nav_servers);
    setText('.nav-btn[data-page="news"] span', d.nav_news);
    setText('.nav-btn[data-page="settings"] span', d.nav_settings);
    setText('.nav-btn[data-page="updates"] span:last-child', d.nav_updates);
    setText('.nav-btn[data-page="console"] span', d.nav_console);
    setText('#btnFolder span', d.nav_folder);
    setText('#updateBannerText', d.banner_available);
    setText('#btnBannerUpdate', d.banner_update_btn);
    setText('#btnBannerDismiss', d.banner_later_btn);

    // Ana Sayfa
    setHtml('#page-home .hero-text h1', d.hero_title_html);
    setText('#page-home .hero-text .sub', d.hero_sub);
    setText('#betaHeroBadge', d.beta_hero);
    setText('#page-home .play-card label[for="username"]', d.acc_label);
    setText('.auth-tab[data-authmode="offline"]', d.auth_offline);
    setText('.auth-tab[data-authmode="microsoft"]', d.auth_ms);
    setText('#page-home label[for="homeInstanceSelect"]', d.inst_label);
    setText('#btnManageInstances', d.manage_inst);
    setText('#playBtn .play-label', d.play_btn);
    setText('.stat[data-goto="instances"] .stat-label', d.stat_loader);
    setText('.stat[data-goto="modrinth"] .stat-label', d.stat_mods);
    setText('.stat[data-goto="settings"] .stat-label', d.stat_ram);
    setText('.stat[data-goto="appearance"] .stat-label', d.stat_theme);

    // Profiller
    setText('#page-instances .page-title', d.inst_page_title);
    setHtml('#page-instances .sub-sm', d.inst_page_sub);
    setText('#btnShowImportWizard', d.btn_import_wizard);
    setText('#btnImportMrpack', d.btn_import_mrpack);
    setText('#btnShowCreateInstance .play-label', d.btn_new_inst);
    setText('#instRamSelect option[value="0"]', d.lbl_ram_global);
    setText('#btnRenameInstance', d.btn_rename_inst);
    setText('#lblEditInstName', d.lbl_edit_inst_name);
    setText('#lblEditInstIcon', d.lbl_edit_inst_icon);
    setText('#lblSaveInstMeta', d.btn_save_short);
    setText('#btnCancelInstMeta', d.btn_cancel_short);
    setText('#btnDuplicateInstance', d.btn_dup_inst);
    setText('#btnPrepareBaseVersion', d.btn_prep_base);
    setText('#btnInstallFpsPack', d.btn_fps_pack);
    setText('#btnCheckModUpdates', d.btn_check_mods);
    setText('#btnExportMrpack', d.btn_export_mrpack);
    setText('#btnOpenInstModrinth', d.btn_open_mr);
    setText('#btnOpenInstFolder', d.btn_open_folder);
    setText('#instContentTabs [data-ctype="mod"]', d.tab_mod);
    setText('#instContentTabs [data-ctype="shader"]', d.tab_shader);
    setText('#instContentTabs [data-ctype="resourcepack"]', d.tab_resourcepack);
    setText('#instContentTabs [data-ctype="worlds"]', d.tab_worlds);
    setText('#instContentTabs [data-ctype="screenshots"]', d.tab_screenshots);
    setText('#instContentTabs [data-ctype="configs"]', d.tab_configs);

    // Modrinth
    setText('#page-modrinth .page-title', d.mr_page_title);
    setText('#page-modrinth .sub-sm', d.mr_page_sub);
    setText('.modrinth-target-box .stat-label', d.mr_target);
    setText('#modrinthTypeTabs [data-mtype="mod"]', d.mr_tab_mod);
    setText('#modrinthTypeTabs [data-mtype="modpack"]', d.mr_tab_modpack);
    setText('#modrinthTypeTabs [data-mtype="shader"]', d.mr_tab_shader);
    setText('#modrinthTypeTabs [data-mtype="resourcepack"]', d.mr_tab_rp);
    setPlaceholder('#modrinthSearchInput', d.mr_search_ph);
    setText('#btnModrinthSearch .play-label', d.mr_search_btn);
    setText('#modrinthSortSelect option[value="downloads"]', d.sort_downloads);
    setText('#modrinthSortSelect option[value="relevance"]', d.sort_relevance);
    setText('#modrinthSortSelect option[value="follows"]', d.sort_follows);
    setText('#modrinthSortSelect option[value="updated"]', d.sort_updated);
    setText('#modrinthSortSelect option[value="newest"]', d.sort_newest);
    setText('#modrinthCategoryChips [data-mcat=""]', d.mcat_all);
    setText('#modrinthCategoryChips [data-mcat="optimization"]', d.mcat_optimization);
    setText('#modrinthCategoryChips [data-mcat="utility"]', d.mcat_utility);
    setText('#modrinthCategoryChips [data-mcat="worldgen"]', d.mcat_worldgen);
    setText('#modrinthCategoryChips [data-mcat="magic"]', d.mcat_magic);
    setText('#modrinthCategoryChips [data-mcat="technology"]', d.mcat_technology);
    setText('#modrinthCategoryChips [data-mcat="adventure"]', d.mcat_adventure);
    setText('#modrinthCategoryChips [data-mcat="decoration"]', d.mcat_decoration);

    // Sunucular
    setText('#page-servers .page-title', d.srv_page_title);
    setText('#page-servers .sub-sm', d.srv_page_sub);
    setText('#btnRefreshServers', d.srv_refresh);
    const srvLabels = document.querySelectorAll('#page-servers .srv-add-row label');
    if (srvLabels[0]) srvLabels[0].textContent = d.srv_name_label;
    if (srvLabels[1]) srvLabels[1].textContent = d.srv_addr_label;
    setPlaceholder('#newServerName', d.srv_name_ph);
    setPlaceholder('#newServerAddress', d.srv_addr_ph);
    setText('#btnAddServer .play-label', d.srv_add_btn);

    // Haberler & Ayarlar içi Görünüm
    setText('#newsPageTitle', d.news_page_title);
    setText('#newsPageSub', d.news_page_sub);
    setText('#btnRefreshNews', d.news_refresh);
    setText('#homeNewsTitle', d.home_news_title);
    setText('#homeNewsAll', d.bento_all);
    setText('#homeSkinHintBtn', d.skin_hint_btn);
    setText('#layoutGrid [data-layout="modern"] strong', d.lay_modern_t);
    setText('#layoutGrid [data-layout="modern"] span', d.lay_modern_d);
    setText('#layoutGrid [data-layout="compact"] strong', d.lay_compact_t);
    setText('#layoutGrid [data-layout="compact"] span', d.lay_compact_d);
    setText('#layoutGrid [data-layout="minimal"] strong', d.lay_minimal_t);
    setText('#layoutGrid [data-layout="minimal"] span', d.lay_minimal_d);
    setText('#tabBtnSetGeneral', d.set_tab_general);
    setText('#tabBtnSetAppearance', d.set_tab_appearance);
    setText('#clientUiCardTitle', d.set_client_ui_title);
    setText('#clientUiCardSub', d.set_client_ui_sub);
    setText('#autoClientUiTitle', d.set_client_ui_toggle);
    setText('#autoClientUiHint', d.set_client_ui_hint);

    const appCards = document.querySelectorAll('#settingsTabAppearance .card-head h3');
    if (appCards[1]) appCards[1].textContent = d.app_themes_title;
    if (appCards[2]) appCards[2].textContent = d.app_layouts_title;
    if (appCards[3]) appCards[3].textContent = d.app_anim_title;
    if (appCards[4]) appCards[4].textContent = d.app_splash_title;
    const appHints = document.querySelectorAll('#settingsTabAppearance .card-head small');
    if (appHints[1]) appHints[1].textContent = d.app_themes_sub;
    if (appHints[2]) appHints[2].textContent = d.app_layouts_sub;
    const appToggles = document.querySelectorAll('#settingsTabAppearance .toggle-row .toggle-title');
    if (appToggles[1]) appToggles[1].textContent = d.app_anim_toggle;
    if (appToggles[2]) appToggles[2].textContent = d.app_splash_toggle;
    const appTHints = document.querySelectorAll('#settingsTabAppearance .toggle-row .hint');
    if (appTHints[1]) appTHints[1].textContent = d.app_anim_hint;
    if (appTHints[2]) appTHints[2].textContent = d.app_splash_hint;
    setText('#btnReplaySplash', d.app_replay_splash);
    setText('#effectsCardTitle', d.eff_card_title);
    setText('#effectsCardSub', d.eff_card_sub);
    setText('#neonToggleTitle', d.neon_title);
    setText('#neonToggleHint', d.neon_hint);
    setText('#snowToggleTitle', d.snow_title);
    setText('#snowToggleHint', d.snow_hint);
    setText('#btnModrinthStrictToggle', d.mr_filter_all);
    setText('#storeSrcModrinth', d.store_src_mr);
    setText('#storeSrcCurseForge', d.store_src_cf);
    setText('#storeLoaderFilter option[value="profile"]', d.store_loader_profile);
    setText('#storeLoaderFilter option[value="all"]', d.store_loader_all);
    setText('#storeVersionFilter option[value="profile"]', d.store_ver_profile);
    setText('#storeVersionFilter option[value="all"]', d.store_ver_all);
    setText('#instHealthTitle', d.inst_health_title);
    setText('#btnFixInstHealth', d.inst_health_fix);
    setText('#btnResetJavaAuto', d.java_reset_auto);
    setText('#lblInstJavaSelect', d.lbl_inst_java);
    setText('#instJavaSelect option[value=""]', d.inst_java_auto);
    setText('#lblAnimStyle', d.anim_style_lbl);
    setText('#animOptBalanced', d.anim_opt_balanced);
    setText('#animOptClassic', d.anim_opt_classic);
    setText('#animOptOff', d.anim_opt_off);
    setText('#launchReadyText', d.launch_ready_text);
    setText('#modDetailDepsTitle', d.md_deps_title);
    setText('#btnModDetailOpenWeb', d.md_open_web);

    // Ayarlar (Oyun & Sistem)
    setText('#page-settings .page-title', d.set_page_title);
    const setCards = document.querySelectorAll('#settingsTabGeneral .card-head h3');
    if (setCards[0]) setCards[0].textContent = d.set_ram;
    if (setCards[1]) setCards[1].textContent = d.set_java;
    if (setCards[2]) setCards[2].textContent = d.set_screen;
    if (setCards[3]) setCards[3].textContent = d.set_launcher;
    if (setCards[4]) setCards[4].textContent = d.set_advanced;
    setText('#ramHint', d.set_ram_hint);
    setText('#javaSettingHint', d.set_java_auto_hint);
    setText('#btnScanJava', d.set_scan_java);
    setText('#btnPickJava', d.set_pick_java);
    const setToggles = document.querySelectorAll('#settingsTabGeneral .toggle-row .toggle-title');
    if (setToggles[0]) setToggles[0].textContent = d.set_fullscreen;
    if (setToggles[1]) setToggles[1].textContent = d.set_discord;
    if (setToggles[2]) setToggles[2].textContent = d.set_tray;
    if (setToggles[3]) setToggles[3].textContent = d.set_ram_saver;
    if (setToggles[4]) setToggles[4].textContent = d.set_close_launch;
    if (setToggles[5]) setToggles[5].textContent = d.set_snapshots;
    const setTHints = document.querySelectorAll('#settingsTabGeneral .toggle-row .hint');
    if (setTHints[0]) setTHints[0].textContent = d.set_fullscreen_hint;
    if (setTHints[1]) setTHints[1].textContent = d.set_discord_hint;
    if (setTHints[2]) setTHints[2].textContent = d.set_tray_hint;
    if (setTHints[3]) setTHints[3].textContent = d.set_ram_saver_hint;
    if (setTHints[4]) setTHints[4].textContent = d.set_close_launch_hint;
    if (setTHints[5]) setTHints[5].textContent = d.set_snapshots_hint;
    setText('#discordClientIdLabel', d.set_discord_id_lbl);
    setPlaceholder('#discordClientId', d.set_discord_id_ph);
    setText('#btnImportCurseForge', d.btn_import_cf);
    setText('#cfManualTitle', d.cf_manual_title);
    setText('#cfManualSub', d.cf_manual_sub);
    setText('#btnCfOpenAllTabs', d.cf_open_all);
    setText('#btnCfOpenModsFolder', d.cf_open_mods);
    const advLabels = document.querySelectorAll('#page-settings .card.wide .field > label');
    if (advLabels[0]) advLabels[0].textContent = d.set_gamedir_lbl;
    if (advLabels[1]) advLabels[1].textContent = d.set_jvm_lbl;
    setText('#btnPickDir', d.set_pick_dir);
    setText('#jvmPresets [data-jvm=""]', d.set_jvm_default);
    setText('#jvmPresets [data-jvm="aikar"]', d.set_jvm_aikar);
    setText('#jvmPresets [data-jvm="lowend"]', d.set_jvm_lowend);
    setText('#btnClearCache', d.btn_clear_cache);
    setText('#clearCacheHint', d.clear_cache_hint);
    setText('#savedMsg', d.set_saved);

    // Güncellemeler
    setText('#page-updates .page-title', d.upd_page_title);
    setText('#updateStatusTitle', d.upd_status_default);
    setText('#btnCheckUpdate .play-label', d.upd_check_btn);
    setText('#btnDownloadUpdate .play-label', d.upd_download_btn);
    setText('#btnInstallUpdate .play-label', d.upd_restart_btn);
    setText('#releaseNotesTitle', d.upd_notes_title);
    setText('#btnOpenReleasePage', d.upd_open_gh);
    setText('#updatePopupNotesTitle', d.upd_popup_notes_hdr);
    setText('#btnPopupOpenGithub', d.upd_popup_open_gh);
    setText('#updatePopupStatusMsg', d.upd_popup_hint);
    setText('#btnPopupLater', d.upd_popup_later);
    setText('#lblPopupDownload', d.upd_popup_dl_btn);
    setText('#lblPopupInstall', d.upd_popup_restart_btn);
    const updCards = document.querySelectorAll('#page-updates .card');
    if (updCards[1]) {
      const h3 = updCards[1].querySelector('h3');
      const desc = updCards[1].querySelector('.sub-sm');
      if (h3) h3.textContent = d.upd_repo_title;
      if (desc) desc.textContent = d.upd_repo_desc;
    }
    if (updCards[2]) {
      const h3 = updCards[2].querySelector('h3');
      if (h3) h3.textContent = d.upd_sec_title;
      const tTitle = updCards[2].querySelector('.toggle-row .toggle-title');
      const tHint = updCards[2].querySelector('.toggle-row .hint');
      if (tTitle) tTitle.textContent = d.upd_auto_chk;
      if (tHint) tHint.textContent = d.upd_auto_chk_hint;
      const secSpan = updCards[2].querySelector('.security-note span');
      if (secSpan) secSpan.textContent = d.upd_sec_note;
    }
    setText('#betaUpdatesTitle', d.upd_beta_chk);
    setText('#betaUpdatesHint', d.upd_beta_chk_hint);

    // Konsol & Skin Stüdyosu & Sürükle-Bırak
    setText('#page-console .page-title', d.con_page_title);
    setText('#btnAnalyzeCrash', d.con_analyze);
    setText('#btnShareLogs', d.con_share);
    setText('#btnClearLog', d.con_clear);
    setText('#skinStudioModal .modal-head .badge', d.skin_studio_badge);
    setText('#skinStudioModal .modal-head h3', d.skin_studio_title);
    setText('#btnSkinUseName', d.skin_use_name);
    setText('#btnSkinDownloadPng', d.skin_dl_png);
    setText('#dropOverlayTitle', d.drop_title);
    setText('#dropOverlaySub', d.drop_sub);
    setText('#btnModDoctor', d.btn_mod_doctor);
    setText('#modDoctorModal .modal-head h3', d.doc_title);
    setText('#btnModDoctorLaunchAnyway .play-label', d.doc_launch_anyway);
    setText('#btnScPreviewCopy .play-label', d.sc_copy_preview_btn);
    setPlaceholder('#cmdPaletteInput', d.cmd_ph);
    setText('#bentoWorldsTitle', d.bento_worlds);
    setText('#bentoServersTitle', d.bento_servers);
    setText('#bentoWorldsAll', d.bento_all);
    setText('#bentoServersAll', d.bento_all);

    return activeLang;
  }

  window.LumoraI18n = {
    TRANSLATIONS,
    applyLanguage,
    detectSystemLanguage,
    t,
    fmt,
    getGreeting,
    getActiveLanguage: () => activeLang
  };
})();
