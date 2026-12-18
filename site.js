// Shared by every page: theme toggle, language toggle, the strings they read,
// and the step switch for pinned scenes. Each page's <head> has already applied
// any saved theme and language before paint; this wires the buttons and text.

const root = document.documentElement;
const btn = document.getElementById('theme-toggle');
const label = () => {
  const dark = getComputedStyle(root).getPropertyValue('--is-dark').trim() === '1';
  const dict = STRINGS[lang];
  btn.setAttribute('aria-label', dark ? dict.THEME_TO_LIGHT : dict.THEME_TO_DARK);
};
btn.addEventListener('click', () => {
  const dark = getComputedStyle(root).getPropertyValue('--is-dark').trim() === '1';
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { }
  label();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', label);

// Locale codes and key style follow PrismMods/Quartz-i18n. Product names stay
// in Latin script there, so they stay in Latin here too. One table for every
// page, so a translator only ever opens this file.
const STRINGS = {
  'en-US': {
    LANG_NAME: '한국어',
    LANG_SWITCH: 'Switch to Korean',
    SKIP_TO_MODS: 'Skip to the mods',
    SKIP_TO_CONTENT: 'Skip to content',
    THEME_TO_DARK: 'Switch to dark theme',
    THEME_TO_LIGHT: 'Switch to light theme',
    TO_TOP: 'Go to top',
    TO_BOTTOM: 'Go to bottom',
    PAGER_LABEL: 'Mods',
    CAT_GAMEPLAY: 'Gameplay',
    CAT_GAMEPLAY_LITE: 'Gameplay, lite',
    CAT_EDITOR: 'Editor',
    CAT_MULTIPLAYER: 'Multiplayer',
    CAT_MANAGER: 'Mod manager',
    CAT_LIBRARY: 'Library',
    STAGE_ALPHA: 'Alpha',
    STAGE_STABLE: 'Stable',
    STAGE_DEV: 'In development',
    STAGE_BETA: 'Beta',
    STAGE_PRE: 'Pre-release',
    BTN_DOWNLOAD: 'Download',
    BTN_DOCS: 'Docs',
    BTN_SOURCE: 'Source',
    BTN_SITE: 'quartzz.xyz',
    BTN_INSTALL: 'Install guide',
    BTN_FOLLOW: 'GitHub',
    GET_HEADING: 'Install',
    MORE_HEADING: 'Other features',

    PAGE_TITLE: 'PrismMods — Mods for A Dance of Fire and Ice',
    PAGE_DESC: 'Free, open-source mods for A Dance of Fire and Ice: Quartz, Topaz, Sapphire and CamDisplay, with Amethyst in development. Celestine Client installs mods on macOS and Linux.',
    HOME_TAG: 'A new start for A\u00a0Dance\u00a0of\u00a0Fire\u00a0and\u00a0Ice',
    LEDE: 'Free, open-source mods for playing and making levels, and an app that installs them.',
    MODS_HEADING: 'Mods and tools',
    OTHER_MODS_HEADING: 'Other mods',
    QUARTZ_BLURB: 'Overlays, input tools, calibration and TUF levels in one mod.',
    SAPPHIRE_BLURB: 'Tools for the level editor, for charting and VFX.',
    TOPAZ_BLURB: 'A lighter Quartz, with stats, a key viewer and custom fonts.',
    CELESTINE_BLURB: 'Installs a mod loader and your mods, on macOS and Linux.',
    CAMDISPLAY_BLURB: 'Shows your hand cam in the game.',
    CREDITS_HEADING: 'Credits',
    CREDITS_DEVS: 'Developers',
    CREDITS_THANKS: 'Special thanks',
    CREDITS_TESTERS: 'and every early supporter and alpha or beta tester',

    QUARTZ_TITLE: 'Quartz — PrismMods',
    QUARTZ_DESC: 'Quartz is an all-in-one mod for A Dance of Fire and Ice, with overlays, input tools, calibration and a TUF level browser.',
    QUARTZ_TAG: 'An all-in-one mod for A\u00a0Dance of Fire and Ice.',
    QUARTZ_S1_TITLE: 'Features',
    QUARTZ_S1_BODY: 'The Features tab lists everything in Quartz, each with its own switch. A feature that is off does not run, and it keeps its settings.',
    QUARTZ_S2_TITLE: 'Overlays',
    QUARTZ_S2_BODY: 'Key viewer, combo, judgements, progress bar, song title and your own stat panels. Press the menu key to move, resize, rotate and anchor them on screen.',
    QUARTZ_S3_TITLE: 'TUF levels',
    QUARTZ_S3_BODY: 'Browse, download and play levels and packs from TUF without leaving the game.',
    QUARTZ_F_CALIBRATION: 'Calibration',
    QUARTZ_F_CALIBRATION_LINE: 'Suggests an input offset from your own play, and keeps a timing history for each map.',
    QUARTZ_F_CHATTER: 'Keyboard chatter blocker',
    QUARTZ_F_CHATTER_LINE: 'Drops the double presses of a worn or bouncy key.',
    QUARTZ_F_INPUT: 'Key limiter',
    QUARTZ_F_INPUT_LINE: 'Only the keys you choose count during a level.',
    QUARTZ_F_PRACTICE: 'Practice difficulty',
    QUARTZ_F_PRACTICE_LINE: 'Keys that change the difficulty and pitch during a level.',
    QUARTZ_F_RESTRICTION: 'Restriction',
    QUARTZ_F_RESTRICTION_LINE: 'Ends a run early when it breaks a judgement rule or passes a miss limit.',
    QUARTZ_F_COUNTDOWN: 'Countdown',
    QUARTZ_F_COUNTDOWN_LINE: 'Slows the countdown when you start from a checkpoint.',
    QUARTZ_F_TILEARC: 'Tile arc',
    QUARTZ_F_TILEARC_LINE: 'Rounds the outer corner of every turn, as much as you choose.',
    QUARTZ_F_PLANETS: 'Planet colours',
    QUARTZ_F_PLANETS_LINE: 'Your own colours for the planets and their tails.',
    QUARTZ_F_EDITOR: 'Editor tools',
    QUARTZ_F_EDITOR_LINE: 'Angle, beats and duration of the selected tiles, and a mode that hides the tiles for recording backgrounds.',
    QUARTZ_F_PROFILES: 'Profiles',
    QUARTZ_F_PROFILES_LINE: 'Keeps several setups to switch between or share as files.',
    QUARTZ_F_DEAFEN: 'Auto deafen',
    QUARTZ_F_DEAFEN_LINE: 'Deafens you on Discord once a run passes a percentage you set.',
    QUARTZ_F_EFFECTS: 'Effect remover',
    QUARTZ_F_EFFECTS_LINE: 'Turns off level effects by category, or removes the event types you choose.',
    QUARTZ_F_HIDE: 'UI hider',
    QUARTZ_F_HIDE_LINE: 'Hides parts of the game\'s UI, with separate settings for playing and recording.',
    QUARTZ_F_ADDONS: 'Addons',
    QUARTZ_F_ADDONS_LINE: 'Community addons with their own settings, panels and text tags.',
    QUARTZ_F_OPTIMIZER: 'Optimizer',
    QUARTZ_F_OPTIMIZER_LINE: 'Settings for smoother frames, lower memory use and faster loading.',
    QUARTZ_GET_NOTE: 'Runs on MelonLoader (recommended) or UnityModManager. The install guide and docs are on quartzz.xyz.',

    SAPPHIRE_TITLE: 'Sapphire — PrismMods',
    SAPPHIRE_DESC: 'Sapphire adds tools to the A Dance of Fire and Ice level editor: an event timeline, keyboard charting, audio analysis and ready-made effects.',
    SAPPHIRE_TAG: 'Tools for the A\u00a0Dance of Fire and Ice level editor.',
    SAPPHIRE_S1_TITLE: 'Docking',
    SAPPHIRE_S1_BODY: 'Drag a window to a sidebar to dock it as a tab, or pull it back out. Sapphire can keep the layout for next time.',
    SAPPHIRE_S2_TITLE: 'Quick charting',
    SAPPHIRE_S2_BODY: 'Twirls, speed changes, pauses and holds each take one key. The angle pad places a run of tiles from the angles you type, with a preview.',
    SAPPHIRE_S3_TITLE: 'Event timeline',
    SAPPHIRE_S3_BODY: 'Events, camera moves, decorations and filters each have a tab along the song. Camera moves can be edited as curves on a graph.',
    SAPPHIRE_S4_TITLE: 'Variables and Script',
    SAPPHIRE_S4_BODY: 'Number fields take formulas such as $beat*2 and update when the variable changes. Scripts turn into normal events, so levels play without Sapphire.',
    SAPPHIRE_S5_TITLE: 'Shape library',
    SAPPHIRE_S5_BODY: 'Built-in shapes and your own, with a preview for each key count. Save new ones from the angle pad or from selected tiles.',
    SAPPHIRE_F_VFX: 'VFX window',
    SAPPHIRE_F_VFX_LINE: 'Ready-made camera, screen and tile effects, previewed at the selected tile.',
    SAPPHIRE_F_EVENTS: 'Event panel',
    SAPPHIRE_F_EVENTS_LINE: 'A tile\'s events as icons. Sort them into folders, or edit several at once.',
    SAPPHIRE_F_HZ: 'Hz tool',
    SAPPHIRE_F_HZ_LINE: 'Charts a pitch: works out the angle, BPM and SetSpeed for a frequency.',
    SAPPHIRE_F_AUDIO: 'Audio window',
    SAPPHIRE_F_AUDIO_LINE: 'Finds the tempo and the start of each note, suggests an offset and plays a metronome.',
    SAPPHIRE_F_TEMPO: 'Tempo map',
    SAPPHIRE_F_TEMPO_LINE: 'Saves the song\'s tempo changes in the level and re-times tiles to match.',
    SAPPHIRE_F_TOOLBAR: 'Toolbar',
    SAPPHIRE_F_TOOLBAR_LINE: 'Circular paths, free angles, pseudos, zips and an event eyedropper.',
    SAPPHIRE_F_MULTI: 'Multitrack',
    SAPPHIRE_F_MULTI_LINE: 'A second track with its own tiles and BPM, saved in the level.',
    SAPPHIRE_F_FIELDS: 'Number fields',
    SAPPHIRE_F_FIELDS_LINE: 'Do sums in a field, or drag its label to change the value.',
    SAPPHIRE_F_COLOUR: 'Colour wheel',
    SAPPHIRE_F_COLOUR_LINE: 'An HSV picker for every colour setting.',
    SAPPHIRE_F_TRAY: 'Inspector',
    SAPPHIRE_F_TRAY_LINE: 'Keeps copied events for the session, and saves them as presets.',
    SAPPHIRE_F_FILTERS: 'Filter manager',
    SAPPHIRE_F_FILTERS_LINE: 'A searchable list of filters that previews them on the level.',
    SAPPHIRE_F_DECO: 'Decorations',
    SAPPHIRE_F_DECO_LINE: 'Decorations as thumbnails, with your own folders. Edit several at once.',
    SAPPHIRE_F_MODES: 'Edit and Play mode',
    SAPPHIRE_F_MODES_LINE: 'Switches between a layout for charting and one for playtesting.',
    SAPPHIRE_GET_NOTE: 'Alpha version, for game version 3.3 and later. Runs on UnityModManager, or on MelonLoader with UMMBridge.',

    TOPAZ_TITLE: 'Topaz — PrismMods',
    TOPAZ_DESC: 'Topaz is a lighter version of Quartz for A Dance of Fire and Ice, with stat overlays, a key viewer and custom fonts.',
    TOPAZ_TAG: 'A lighter version of Quartz with overlays and basic tools.',
    TOPAZ_S1_TITLE: 'Overlay',
    TOPAZ_S1_BODY: 'Progress, accuracy, BPM, KPS, judgements, combo, attempts and more. Each has its own switch, position and colours.',
    TOPAZ_S2_TITLE: 'Key viewer',
    TOPAZ_S2_BODY: 'Shows your hand and foot keys, with key rain, ghost keys and saved press counts.',
    TOPAZ_S3_TITLE: 'Game UI',
    TOPAZ_S3_BODY: 'Move, resize, rotate or hide the game\'s own UI on screen, including the results screen.',
    TOPAZ_F_LIMITER: 'Key limiter',
    TOPAZ_F_LIMITER_LINE: 'Only the keys you choose count as input.',
    TOPAZ_F_CHATTER: 'Chatter blocker',
    TOPAZ_F_CHATTER_LINE: 'Ignores a second press that comes too soon after the first.',
    TOPAZ_F_FONTS: 'Custom fonts',
    TOPAZ_F_FONTS_LINE: 'Font packs, your own .ttf and .otf files, or the fonts on your computer.',
    TOPAZ_F_HIDE: 'Hide UI',
    TOPAZ_F_HIDE_LINE: 'Hides the hit error meter, autoplay text, judgements, song title and more.',
    TOPAZ_F_COUNTDOWN: 'Custom countdown',
    TOPAZ_F_COUNTDOWN_LINE: 'Slows the checkpoint countdown on fast levels.',
    TOPAZ_F_GRAPH: 'Timing graph',
    TOPAZ_F_GRAPH_LINE: 'Shows how early or late your hits were.',
    TOPAZ_F_ATTEMPTS: 'Attempts',
    TOPAZ_F_ATTEMPTS_LINE: 'Counts your tries on each level and keeps your best progress.',
    TOPAZ_F_DMNOTE: 'DM Note presets',
    TOPAZ_F_DMNOTE_LINE: 'Imports and exports key viewer presets from DM Note.',
    TOPAZ_F_PROFILES: 'Profiles',
    TOPAZ_F_PROFILES_LINE: 'Saves all of Topaz\'s settings to switch between.',
    TOPAZ_F_TOOLS: 'Log viewer and reload',
    TOPAZ_F_TOOLS_LINE: 'Read Topaz\'s log or reload it without leaving the game.',
    TOPAZ_F_UPDATES: 'Updates',
    TOPAZ_F_UPDATES_LINE: 'Checks for new versions and installs them.',
    TOPAZ_GET_NOTE: 'For game version 3.3 and later. Runs on UnityModManager, or on MelonLoader with UMMBridge.',

    DOCS_TITLE: 'Docs — PrismMods',
    DOCS_DESC: 'Documentation for the PrismMods projects: Celestine Client, the Sapphire and Topaz mods, and PrismLib and Facet, the libraries the Prism mods are built on.',
    DOCS_HEADING: 'Docs',
    DOCS_LEDE: 'Pick a project to read its documentation.',
    DOCS_MODS: 'For players',
    DOCS_LIBS: 'For mod developers',
    PRISMLIB_BLURB: 'Shared state, keys, settings and the suite menu for mods that run side by side.',
    FACET_BLURB: 'A UI Toolkit engine for Unity mods: windows, controls, theming, search and undo.',

    AMETHYST_TITLE: 'Amethyst — PrismMods',
    AMETHYST_DESC: 'Amethyst is an online multiplayer mod for A Dance of Fire and Ice. It is in development.',
    AMETHYST_TAG: 'Online multiplayer for A\u00a0Dance of Fire and Ice.',
    AMETHYST_GET: 'Updates',
    AMETHYST_GET_NOTE: 'It will be released on the PrismMods GitHub.',

    CELESTINE_TITLE: 'Celestine Client — PrismMods',
    CELESTINE_DESC: 'Celestine Client installs a mod loader and mods for A Dance of Fire and Ice, on macOS and Linux.',
    CELESTINE_TAG: 'A mod manager for A\u00a0Dance of Fire and Ice.',
    CELESTINE_L_TITLE: 'Introducing Celestine, our own mod loader',
    CELESTINE_L_LEAD: 'Runs UnityModManager and MelonLoader mods together, from one Mods folder. Out now for macOS and Linux.',
    CELESTINE_S1_TITLE: 'Play',
    CELESTINE_S1_N1: 'Start the game',
    CELESTINE_S1_N1_LINE: 'With or without Steam',
    CELESTINE_S1_N2: 'Updates',
    CELESTINE_S1_N2_LINE: 'See mod updates and loader problems',
    CELESTINE_S2_TITLE: 'Find mods',
    CELESTINE_S2_N1: 'One list',
    CELESTINE_S2_N1_LINE: 'Search mods from modlist.org, TUF and our own list',
    CELESTINE_S2_N2: 'Install',
    CELESTINE_S2_N2_LINE: 'Get the file for your game version',
    CELESTINE_S3_TITLE: 'Manage mods',
    CELESTINE_S3_N1: 'On or Off',
    CELESTINE_S3_N1_LINE: 'Toggle mods',
    CELESTINE_S3_N2: 'Versions',
    CELESTINE_S3_N2_LINE: 'Select the mod version you want',
    CELESTINE_S3_N3: 'Undo',
    CELESTINE_S3_N3_LINE: 'Revert recent changes',
    CELESTINE_S4_TITLE: 'Mod loader',
    CELESTINE_S4_N1: 'Checks',
    CELESTINE_S4_N1_LINE: 'Find and fix loader problems',
    CELESTINE_S4_N2: 'Switch loaders',
    CELESTINE_S4_N2_LINE: 'Keep your mods when you change loaders',
    CELESTINE_L1_TITLE: 'Loading screen',
    CELESTINE_L1_N1: 'Progress',
    CELESTINE_L1_N1_LINE: 'See which mods are loading. Press Tab for details',
    CELESTINE_L2_TITLE: 'In-game menu',
    CELESTINE_L2_N1: 'All your mods',
    CELESTINE_L2_N1_LINE: 'UnityModManager and MelonLoader mods with their settings',
    CELESTINE_L2_N2: 'Status',
    CELESTINE_L2_N2_LINE: 'Green: loaded, ring: off, blue: update available',
    CELESTINE_L2_N3: 'Opens with Ctrl + F10',
    CELESTINE_L2_N3_LINE: 'Toggle mods in game. Some need a restart',
    CELESTINE_L3_TITLE: 'Crashes',
    CELESTINE_L3_N1: 'Safe start',
    CELESTINE_L3_N1_LINE: 'Turns off a mod that crashed the game at startup',
    CELESTINE_F_FITS: 'Version compatibility',
    CELESTINE_F_FITS_LINE: 'Shows which mods support the installed game version',
    CELESTINE_F_MANY: 'Batch actions',
    CELESTINE_F_MANY_LINE: 'Update, disable or remove multiple mods at once',
    CELESTINE_F_QUEUE: 'Changes during play',
    CELESTINE_F_QUEUE_LINE: 'Changes are applied after the game closes',
    CELESTINE_F_FAILED: 'Load failures',
    CELESTINE_F_FAILED_LINE: 'Lists mods that failed to load at the last launch',
    CELESTINE_F_REPORT: 'Problem reports',
    CELESTINE_F_REPORT_LINE: 'Sends logs to the developers, excluding your user name and Steam ID',
    CELESTINE_F_CLI: 'Command line',
    CELESTINE_F_CLI_LINE: 'Install and manage mod loaders and mods from a terminal with the cmm command',
    CELESTINE_C_TITLE: 'Mod loader comparison',
    CELESTINE_C_R1: 'Available to download',
    CELESTINE_C_R2: 'Works with other Unity games',
    CELESTINE_C_R3: 'Loads UMM mods',
    CELESTINE_C_R4: 'Loads MelonLoader mods',
    CELESTINE_C_R5: 'Loads BepInEx plugins',
    CELESTINE_C_R6: 'In-game mod menu',
    CELESTINE_C_R7: 'Turn mods on or off in game',
    CELESTINE_C_R8: 'Reload mods without restarting',
    CELESTINE_C_R9: 'Shows mod updates in game',
    CELESTINE_C_R10: 'Install mods in game',
    CELESTINE_C_R11: 'Error tracing and recommended actions',
    CELESTINE_C_R12: 'Restart the game from the menu',
    CELESTINE_C_R13: 'Workshop levels without Steam',
    CELESTINE_C_R14: 'Native on Apple Silicon',
    CELESTINE_C_PLUGIN: 'Plugin',
    CELESTINE_C_NEXT: 'Next version',
    CELESTINE_C_UMMVER: '0.34.0 or later',
    CELESTINE_C_BEPVER: '5.4.23.6 or later',
    CELESTINE_C_NOTE: 'X: not supported. ?: unconfirmed. Plugin: needs a separate plugin, and some are old. Reloading only works for mods that allow it. Checked in December 2026 against each project\'s code, releases and documentation.',
    CELESTINE_GET_NOTE: 'For macOS 12 or later and 64-bit Linux. Tested mainly on a Mac; Linux has had a first round of testing. The current download is an older version called Installer, which does not include Celestine or some of the other features shown here.',
  },
  'ko-KR': {
    LANG_NAME: 'English',
    LANG_SWITCH: '영어로 전환',
    SKIP_TO_MODS: '모드 목록으로 건너뛰기',
    SKIP_TO_CONTENT: '본문으로 건너뛰기',
    THEME_TO_DARK: '다크 테마로 전환',
    THEME_TO_LIGHT: '라이트 테마로 전환',
    TO_TOP: '맨 위로',
    TO_BOTTOM: '맨 아래로',
    PAGER_LABEL: '모드',
    CAT_GAMEPLAY: '게임플레이',
    CAT_GAMEPLAY_LITE: '게임플레이, 라이트',
    CAT_EDITOR: '에디터',
    CAT_MULTIPLAYER: '멀티플레이어',
    CAT_MANAGER: '모드 매니저',
    CAT_LIBRARY: '라이브러리',
    STAGE_ALPHA: '알파',
    STAGE_STABLE: '정식 버전',
    STAGE_DEV: '개발 중',
    STAGE_BETA: '베타',
    STAGE_PRE: '프리릴리스',
    BTN_DOWNLOAD: '다운로드',
    BTN_DOCS: '문서',
    BTN_SOURCE: '소스',
    BTN_SITE: 'quartzz.xyz',
    BTN_INSTALL: '설치 안내',
    BTN_FOLLOW: 'GitHub',
    GET_HEADING: '설치',
    MORE_HEADING: '기타 기능',

    PAGE_TITLE: 'PrismMods — 불과 얼음의 춤 모드',
    PAGE_DESC: '불과 얼음의 춤을 위한 무료 오픈 소스 모드 Quartz, Topaz, Sapphire, CamDisplay와 개발 중인 Amethyst. macOS와 Linux에서는 Celestine Client로 모드를 설치합니다.',
    HOME_TAG: '불과 얼음의 춤의 새로운 시작점',
    LEDE: '플레이와 레벨 제작을 위한 무료 오픈 소스 모드, 그리고 모드를 설치하는 앱.',
    MODS_HEADING: '모드와 도구',
    OTHER_MODS_HEADING: '기타 모드',
    QUARTZ_BLURB: '오버레이, 입력 도구, 보정, TUF 레벨을 하나에 담은 모드.',
    SAPPHIRE_BLURB: '채보와 VFX 제작을 위한 레벨 에디터 도구.',
    TOPAZ_BLURB: '통계, 키뷰어, 커스텀 폰트를 담은 Quartz의 경량 버전.',
    CELESTINE_BLURB: '모드 로더와 모드를 설치하는 앱. macOS와 Linux 지원.',
    CAMDISPLAY_BLURB: '게임 화면에 손캠을 표시하는 모드.',
    CREDITS_HEADING: '크레딧',
    CREDITS_DEVS: '개발자',
    CREDITS_THANKS: '특별 감사',
    CREDITS_TESTERS: '그리고 초기 서포터와 알파·베타 테스터 여러분',

    QUARTZ_TITLE: 'Quartz — PrismMods',
    QUARTZ_DESC: 'Quartz는 불과 얼음의 춤을 위한 올인원 모드입니다. 오버레이, 입력 도구, 보정, TUF 레벨 브라우저를 담았습니다.',
    QUARTZ_TAG: '불과 얼음의 춤을 위한 올인원 모드.',
    QUARTZ_S1_TITLE: '기능',
    QUARTZ_S1_BODY: '기능 탭에 Quartz의 모든 기능이 스위치와 함께 나옵니다. 꺼진 기능은 실행되지 않으며, 설정은 그대로 남습니다.',
    QUARTZ_S2_TITLE: '오버레이',
    QUARTZ_S2_BODY: '키뷰어, 콤보, 판정, 진행도 바, 노래 제목, 직접 만드는 통계 패널. 메뉴 키를 누르면 화면에서 옮기고, 크기와 각도를 바꾸고, 앵커를 정합니다.',
    QUARTZ_S3_TITLE: 'TUF 레벨',
    QUARTZ_S3_BODY: '게임을 나가지 않고 TUF의 레벨과 레벨 팩을 찾아 다운로드하고 플레이합니다.',
    QUARTZ_F_CALIBRATION: '보정',
    QUARTZ_F_CALIBRATION_LINE: '플레이 기록으로 입력 오프셋을 제안하고, 맵별 타이밍 기록을 남깁니다.',
    QUARTZ_F_CHATTER: '키보드 채터링 차단',
    QUARTZ_F_CHATTER_LINE: '낡거나 튀는 키가 만드는 이중 입력을 걸러냅니다.',
    QUARTZ_F_INPUT: '키 제한',
    QUARTZ_F_INPUT_LINE: '레벨 중에는 정한 키만 입력으로 인정합니다.',
    QUARTZ_F_PRACTICE: '연습 난이도',
    QUARTZ_F_PRACTICE_LINE: '레벨 중에 난이도와 피치를 바꾸는 키.',
    QUARTZ_F_RESTRICTION: '판정 제한과 죽음 제한',
    QUARTZ_F_RESTRICTION_LINE: '판정 규칙을 어기거나 미스 한도를 넘으면 바로 실패 처리합니다.',
    QUARTZ_F_COUNTDOWN: '카운트다운',
    QUARTZ_F_COUNTDOWN_LINE: '체크포인트에서 시작할 때 카운트다운을 느리게 합니다.',
    QUARTZ_F_TILEARC: '타일 곡선',
    QUARTZ_F_TILEARC_LINE: '모든 타일 꺾임의 바깥 모서리를 원하는 만큼 둥글게 만듭니다.',
    QUARTZ_F_PLANETS: '행성 색상',
    QUARTZ_F_PLANETS_LINE: '행성과 꼬리의 색을 정합니다.',
    QUARTZ_F_EDITOR: '에디터 도구',
    QUARTZ_F_EDITOR_LINE: '선택한 타일의 각도, 박자, 길이 표시와 배경 녹화용 타일 숨기기.',
    QUARTZ_F_PROFILES: '프로필',
    QUARTZ_F_PROFILES_LINE: '여러 설정을 저장해 바꿔 쓰고 파일로 공유합니다.',
    QUARTZ_F_DEAFEN: '자동 디스코드 헤드셋 음소거',
    QUARTZ_F_DEAFEN_LINE: '진행도가 정한 퍼센트를 넘으면 Discord 헤드셋을 음소거합니다.',
    QUARTZ_F_EFFECTS: '이펙트 제거',
    QUARTZ_F_EFFECTS_LINE: '레벨 이펙트를 종류별로 끄거나, 고른 이벤트를 제거합니다.',
    QUARTZ_F_HIDE: 'UI 숨기기',
    QUARTZ_F_HIDE_LINE: '게임 UI를 부분별로 숨깁니다. 플레이와 녹화 설정을 따로 둡니다.',
    QUARTZ_F_ADDONS: '애드온',
    QUARTZ_F_ADDONS_LINE: '설정, 패널, 텍스트 태그를 추가하는 커뮤니티 애드온.',
    QUARTZ_F_OPTIMIZER: '최적화',
    QUARTZ_F_OPTIMIZER_LINE: '프레임, 메모리 사용량, 로딩 속도를 개선하는 설정.',
    QUARTZ_GET_NOTE: 'MelonLoader(권장) 또는 UnityModManager에서 실행됩니다. 설치 안내와 문서는 quartzz.xyz에 있습니다.',

    SAPPHIRE_TITLE: 'Sapphire — PrismMods',
    SAPPHIRE_DESC: 'Sapphire는 불과 얼음의 춤 레벨 에디터에 이벤트 타임라인, 키보드 차팅, 오디오 분석, 기본 제공 이펙트를 추가합니다.',
    SAPPHIRE_TAG: '불과 얼음의 춤 레벨 에디터를 위한 도구.',
    SAPPHIRE_S1_TITLE: '도킹',
    SAPPHIRE_S1_BODY: '창을 사이드바로 끌면 탭으로 도킹되고, 다시 꺼낼 수도 있습니다. 배치는 다음 실행 때도 유지할 수 있습니다.',
    SAPPHIRE_S2_TITLE: '빠른 차팅',
    SAPPHIRE_S2_BODY: '회전, 속도 변경, 일시정지, 홀드를 키 하나로 넣습니다. 각도 패드는 입력한 각도대로 타일을 미리 보여 주고 배치합니다.',
    SAPPHIRE_S3_TITLE: '이벤트 타임라인',
    SAPPHIRE_S3_BODY: '이벤트, 카메라, 장식, 필터가 곡의 시간 축 위에 탭으로 나뉩니다. 카메라 움직임은 그래프에서 곡선으로 편집합니다.',
    SAPPHIRE_S4_TITLE: '변수와 스크립트',
    SAPPHIRE_S4_BODY: '숫자 입력란에 $beat*2 같은 수식을 쓰면 변수가 바뀔 때 값도 바뀝니다. 스크립트는 일반 이벤트로 변환되어 Sapphire 없이도 플레이됩니다.',
    SAPPHIRE_S5_TITLE: '도형 라이브러리',
    SAPPHIRE_S5_BODY: '기본 도형과 직접 만든 도형을 키 수별로 미리 봅니다. 각도 패드나 선택한 타일에서 새 도형을 저장합니다.',
    SAPPHIRE_F_VFX: '시각 효과 창',
    SAPPHIRE_F_VFX_LINE: '선택한 타일에서 미리 보는 카메라, 화면, 타일 이펙트 모음.',
    SAPPHIRE_F_EVENTS: '이벤트 패널',
    SAPPHIRE_F_EVENTS_LINE: '타일의 이벤트를 아이콘으로 표시합니다. 폴더로 정리하고 여러 개를 한 번에 편집합니다.',
    SAPPHIRE_F_HZ: 'Hz 도구',
    SAPPHIRE_F_HZ_LINE: '음높이를 채보로 옮깁니다. 주파수에 맞는 각도, BPM, SetSpeed를 계산합니다.',
    SAPPHIRE_F_AUDIO: '오디오 창',
    SAPPHIRE_F_AUDIO_LINE: '템포와 음의 시작 지점을 찾고, 오프셋을 제안하고, 메트로놈을 재생합니다.',
    SAPPHIRE_F_TEMPO: '템포 맵',
    SAPPHIRE_F_TEMPO_LINE: '곡의 템포 변화를 레벨에 저장하고 타일의 타이밍을 맞춥니다.',
    SAPPHIRE_F_TOOLBAR: '툴바',
    SAPPHIRE_F_TOOLBAR_LINE: '원형 경로, 자유 각도, 동타, 드르륵, 이벤트 스포이드.',
    SAPPHIRE_F_MULTI: '멀티트랙',
    SAPPHIRE_F_MULTI_LINE: '자체 타일과 BPM을 가진 두 번째 트랙. 레벨 안에 저장됩니다.',
    SAPPHIRE_F_FIELDS: '숫자 입력란',
    SAPPHIRE_F_FIELDS_LINE: '입력란에서 계산하고, 이름을 드래그해 값을 바꿉니다.',
    SAPPHIRE_F_COLOUR: '색상 휠',
    SAPPHIRE_F_COLOUR_LINE: '모든 색상 설정에 쓰는 HSV 색상 선택기.',
    SAPPHIRE_F_TRAY: '인스펙터',
    SAPPHIRE_F_TRAY_LINE: '복사한 이벤트를 실행 중에 보관하고 프리셋으로 저장합니다.',
    SAPPHIRE_F_FILTERS: '필터 관리자',
    SAPPHIRE_F_FILTERS_LINE: '필터를 검색하고 레벨에서 미리 봅니다.',
    SAPPHIRE_F_DECO: '장식',
    SAPPHIRE_F_DECO_LINE: '장식을 썸네일로 보고 폴더로 정리합니다. 여러 개를 한 번에 편집합니다.',
    SAPPHIRE_F_MODES: '편집 모드와 플레이 모드',
    SAPPHIRE_F_MODES_LINE: '차팅용 화면과 플레이테스트용 화면을 전환합니다.',
    SAPPHIRE_GET_NOTE: '알파 버전이며 게임 버전 3.3 이상을 지원합니다. UnityModManager 또는 UMMBridge를 설치한 MelonLoader에서 실행됩니다.',

    TOPAZ_TITLE: 'Topaz — PrismMods',
    TOPAZ_DESC: 'Topaz는 불과 얼음의 춤을 위한 Quartz의 경량 버전입니다. 통계 오버레이, 키뷰어, 커스텀 폰트를 담았습니다.',
    TOPAZ_TAG: '오버레이와 기본 도구를 담은 Quartz의 경량 버전.',
    TOPAZ_S1_TITLE: '오버레이',
    TOPAZ_S1_BODY: '진행도, 정확도, BPM, KPS, 판정, 콤보, 시도 횟수 등. 항목마다 켜고 끄고, 위치와 색을 정합니다.',
    TOPAZ_S2_TITLE: '키뷰어',
    TOPAZ_S2_BODY: '손과 발 키를 표시합니다. 키 레인, 고스트 키, 저장되는 입력 횟수를 지원합니다.',
    TOPAZ_S3_TITLE: '게임 UI',
    TOPAZ_S3_BODY: '결과 화면을 포함한 게임 UI를 화면에서 옮기고, 크기와 각도를 바꾸고, 숨깁니다.',
    TOPAZ_F_LIMITER: '키 제한',
    TOPAZ_F_LIMITER_LINE: '정한 키만 입력으로 인정합니다.',
    TOPAZ_F_CHATTER: '채터링 방지',
    TOPAZ_F_CHATTER_LINE: '같은 키가 너무 빨리 다시 눌리면 무시합니다.',
    TOPAZ_F_FONTS: '커스텀 폰트',
    TOPAZ_F_FONTS_LINE: '폰트 팩, 직접 넣은 .ttf와 .otf 파일, 컴퓨터에 설치된 폰트.',
    TOPAZ_F_HIDE: 'UI 숨기기',
    TOPAZ_F_HIDE_LINE: '판정선, 자동 플레이 텍스트, 판정, 곡 제목 등을 숨깁니다.',
    TOPAZ_F_COUNTDOWN: '커스텀 카운트다운',
    TOPAZ_F_COUNTDOWN_LINE: '빠른 레벨에서 체크포인트 카운트다운을 느리게 합니다.',
    TOPAZ_F_GRAPH: '타이밍 그래프',
    TOPAZ_F_GRAPH_LINE: '입력이 얼마나 빠르거나 늦었는지 보여 줍니다.',
    TOPAZ_F_ATTEMPTS: '시도 횟수',
    TOPAZ_F_ATTEMPTS_LINE: '레벨별 시도 횟수와 최고 진행도를 저장합니다.',
    TOPAZ_F_DMNOTE: 'DM Note 프리셋',
    TOPAZ_F_DMNOTE_LINE: 'DM Note 키뷰어 프리셋을 가져오고 내보냅니다.',
    TOPAZ_F_PROFILES: '프로필',
    TOPAZ_F_PROFILES_LINE: 'Topaz의 모든 설정을 저장해 두고 바꿔 씁니다.',
    TOPAZ_F_TOOLS: '로그 뷰어와 새로고침',
    TOPAZ_F_TOOLS_LINE: '게임 안에서 Topaz의 로그를 보고 모드를 다시 로드합니다.',
    TOPAZ_F_UPDATES: '업데이트',
    TOPAZ_F_UPDATES_LINE: '새 버전을 확인하고 설치합니다.',
    TOPAZ_GET_NOTE: '게임 버전 3.3 이상을 지원합니다. UnityModManager 또는 UMMBridge를 설치한 MelonLoader에서 실행됩니다.',

    DOCS_TITLE: '문서 — PrismMods',
    DOCS_DESC: 'PrismMods 프로젝트의 문서: Celestine Client, Sapphire와 Topaz 모드, 그리고 Prism 모드들이 바탕으로 삼는 라이브러리인 PrismLib과 Facet.',
    DOCS_HEADING: '문서',
    DOCS_LEDE: '문서를 읽을 프로젝트를 고르세요.',
    DOCS_MODS: '플레이어용',
    DOCS_LIBS: '모드 개발자용',
    PRISMLIB_BLURB: '함께 실행되는 모드들을 위한 공유 상태, 키, 설정, 스위트 메뉴.',
    FACET_BLURB: 'Unity 모드를 위한 UI Toolkit 엔진: 창, 컨트롤, 테마, 검색, 실행 취소.',

    AMETHYST_TITLE: 'Amethyst — PrismMods',
    AMETHYST_DESC: 'Amethyst는 불과 얼음의 춤을 위한 온라인 멀티플레이어 모드이며, 개발 중입니다.',
    AMETHYST_TAG: '불과 얼음의 춤을 위한 온라인 멀티플레이어.',
    AMETHYST_GET: '소식',
    AMETHYST_GET_NOTE: 'PrismMods GitHub에 공개될 예정입니다.',

    CELESTINE_TITLE: 'Celestine Client — PrismMods',
    CELESTINE_DESC: 'Celestine Client는 불과 얼음의 춤의 모드 로더와 모드를 설치하는 앱입니다. macOS와 Linux를 지원합니다.',
    CELESTINE_TAG: '불과 얼음의 춤을 위한 모드 매니저.',
    CELESTINE_L_TITLE: '새로운 자체 모드 로더 Celestine을 소개합니다',
    CELESTINE_L_LEAD: 'UnityModManager 모드와 MelonLoader 모드를 하나의 Mods 폴더에서 함께 실행합니다. macOS와 Linux용으로 출시되었습니다.',
    CELESTINE_S1_TITLE: '플레이',
    CELESTINE_S1_N1: '게임 실행',
    CELESTINE_S1_N1_LINE: 'Steam 없이도 가능',
    CELESTINE_S1_N2: '업데이트',
    CELESTINE_S1_N2_LINE: '모드 업데이트와 로더 문제 확인',
    CELESTINE_S2_TITLE: '모드 찾기',
    CELESTINE_S2_N1: '하나의 목록',
    CELESTINE_S2_N1_LINE: 'modlist.org, TUF, 자체 목록의 모드 검색',
    CELESTINE_S2_N2: '설치',
    CELESTINE_S2_N2_LINE: '게임 버전에 맞는 파일 설치',
    CELESTINE_S3_TITLE: '모드 관리',
    CELESTINE_S3_N1: '켜기/끄기',
    CELESTINE_S3_N1_LINE: '모드 켜고 끄기',
    CELESTINE_S3_N2: '버전',
    CELESTINE_S3_N2_LINE: '원하는 모드 버전 선택',
    CELESTINE_S3_N3: '되돌리기',
    CELESTINE_S3_N3_LINE: '최근 변경 되돌리기',
    CELESTINE_S4_TITLE: '모드 로더',
    CELESTINE_S4_N1: '설치 검사',
    CELESTINE_S4_N1_LINE: '로더 문제 찾기 및 해결',
    CELESTINE_S4_N2: '로더 바꾸기',
    CELESTINE_S4_N2_LINE: '로더를 바꿔도 모드는 그대로',
    CELESTINE_L1_TITLE: '로딩 화면',
    CELESTINE_L1_N1: '진행 상황',
    CELESTINE_L1_N1_LINE: '불러오는 모드 확인. Tab 키로 자세히 보기',
    CELESTINE_L2_TITLE: '게임 내 메뉴',
    CELESTINE_L2_N1: '모드 목록',
    CELESTINE_L2_N1_LINE: 'UnityModManager와 MelonLoader 모드와 설정',
    CELESTINE_L2_N2: '상태',
    CELESTINE_L2_N2_LINE: '초록: 로드됨, 고리: 꺼짐, 파랑: 업데이트 있음',
    CELESTINE_L2_N3: 'Ctrl + F10으로 열기',
    CELESTINE_L2_N3_LINE: '게임에서 모드 켜고 끄기. 일부는 재시작 필요',
    CELESTINE_L3_TITLE: '충돌',
    CELESTINE_L3_N1: '안전한 시작',
    CELESTINE_L3_N1_LINE: '시작 중 게임을 충돌시킨 모드 끄기',
    CELESTINE_F_FITS: '버전 호환성',
    CELESTINE_F_FITS_LINE: '설치된 게임 버전을 지원하는 모드 표시',
    CELESTINE_F_MANY: '일괄 작업',
    CELESTINE_F_MANY_LINE: '여러 모드를 한 번에 업데이트, 비활성화, 제거',
    CELESTINE_F_QUEUE: '게임 실행 중 변경',
    CELESTINE_F_QUEUE_LINE: '게임 종료 후 변경 사항 적용',
    CELESTINE_F_FAILED: '로드 실패',
    CELESTINE_F_FAILED_LINE: '마지막 실행에서 불러오지 못한 모드 표시',
    CELESTINE_F_REPORT: '문제 보고',
    CELESTINE_F_REPORT_LINE: '사용자 이름과 Steam ID를 제외한 로그를 개발자에게 전송',
    CELESTINE_F_CLI: '커맨드 라인',
    CELESTINE_F_CLI_LINE: 'cmm 명령어로 터미널에서 모드 로더와 모드를 설치하고 관리',
    CELESTINE_C_TITLE: '모드 로더 비교',
    CELESTINE_C_R1: '다운로드 가능',
    CELESTINE_C_R2: '다른 Unity 게임 지원',
    CELESTINE_C_R3: 'UMM 모드 로드',
    CELESTINE_C_R4: 'MelonLoader 모드 로드',
    CELESTINE_C_R5: 'BepInEx 플러그인 로드',
    CELESTINE_C_R6: '게임 내 모드 메뉴',
    CELESTINE_C_R7: '게임에서 모드 켜기/끄기',
    CELESTINE_C_R8: '재시작 없이 모드 다시 불러오기',
    CELESTINE_C_R9: '게임에서 모드 업데이트 표시',
    CELESTINE_C_R10: '게임에서 모드 설치',
    CELESTINE_C_R11: '오류 추적 및 권장 조치',
    CELESTINE_C_R12: '메뉴에서 게임 재시작',
    CELESTINE_C_R13: 'Steam 없이 창작마당 레벨 사용',
    CELESTINE_C_R14: 'Apple Silicon 네이티브',
    CELESTINE_C_PLUGIN: '플러그인',
    CELESTINE_C_NEXT: '다음 버전',
    CELESTINE_C_UMMVER: '0.34.0 이상',
    CELESTINE_C_BEPVER: '5.4.23.6 이상',
    CELESTINE_C_NOTE: 'X: 지원 안 함. ?: 확인하지 못함. 플러그인: 별도 플러그인이 필요하며 일부는 오래되었습니다. 다시 불러오기는 이를 허용하는 모드에서만 됩니다. 2026년 12월에 각 프로젝트의 코드, 릴리스, 문서를 확인했습니다.',
    CELESTINE_GET_NOTE: 'macOS 12 이상, 64비트 Linux용입니다. 주로 Mac에서 테스트했으며, Linux는 1차 테스트를 마쳤습니다. 지금 받을 수 있는 파일은 Installer라는 이름의 이전 버전이라, Celestine을 비롯해 여기 나온 기능 일부가 없습니다.',
  },
};

// The footer's own strings live in footer.js, loaded just before this file.
for (const l in FOOTER) Object.assign(STRINGS[l], FOOTER[l]);

// Buttons to the top and bottom of the page, each gone where it has nowhere to go.
const jump = document.createElement('div');
jump.className = 'jump';
jump.innerHTML = [['TO_TOP', 'M4 10l4-4 4 4'], ['TO_BOTTOM', 'M4 6l4 4 4-4']].map(([key, d]) =>
  `<button type="button" data-i18n-label="${key}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}"/></svg></button>`).join('');
document.body?.append(jump);
const [toTop, toBottom] = jump.children ?? [];
if (toTop) {
  const end = () => root.scrollHeight - innerHeight;
  const go = (top) => scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  const show = () => {
    toTop.classList.toggle('off', scrollY < innerHeight / 2);
    toBottom.classList.toggle('off', scrollY > end() - innerHeight / 2);
  };
  toTop.onclick = () => go(0);
  toBottom.onclick = () => go(end());
  addEventListener('scroll', show, { passive: true });
  addEventListener('resize', show);
  addEventListener('load', show);
  show();
}

const langBtn = document.getElementById('lang-toggle');
let lang = STRINGS[root.lang] ? root.lang : 'en-US';

// Pretendard covers Hangul; Geist stays ahead of it in the stack so Latin
// keeps its own face. 53KB of CSS, so it only loads once Korean is asked for.
let korFont = false;
const loadKorean = () => {
  if (korFont) return;
  korFont = true;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9'
    + '/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
  document.head.append(link);
};

const applyLang = (next) => {
  lang = STRINGS[next] ? next : 'en-US';
  const dict = STRINGS[lang];
  root.lang = lang;
  // <title> and <meta name="description"> carry keys too, so each page names
  // its own title without a special case here.
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const text = dict[el.dataset.i18n];
    if (el.tagName === 'META') el.content = text;
    else el.textContent = text;
  }
  for (const el of document.querySelectorAll('[data-i18n-label]')) {
    el.setAttribute('aria-label', dict[el.dataset.i18nLabel]);
  }
  langBtn.textContent = dict.LANG_NAME;
  langBtn.setAttribute('lang', lang === 'en-US' ? 'ko' : 'en');
  langBtn.setAttribute('aria-label', dict.LANG_SWITCH);
  label();
  if (lang === 'ko-KR') loadKorean();
};

langBtn.addEventListener('click', () => {
  applyLang(lang === 'ko-KR' ? 'en-US' : 'ko-KR');
  try { localStorage.setItem('lang', lang); } catch (e) { }
});

applyLang(lang);

// Latest releases: the newest stable and, when it is newer still, the newest
// alpha or beta, read from GitHub. Unauthenticated calls get 60 an hour per
// visitor, so each repo's answer is kept for an hour. Quartz also keeps rolling
// latest-* releases; only version tags count.
const VERSION_TAG = /^v?\d/;
const preKey = (tag) =>
  /beta|-b\d/i.test(tag) ? 'STAGE_BETA' : /alpha|-a\d/i.test(tag) ? 'STAGE_ALPHA' : 'STAGE_PRE';

const releases = async (repo) => {
  const key = 'releases:' + repo;
  try {
    const hit = JSON.parse(localStorage.getItem(key));
    if (hit && Date.now() - hit.t < 36e5) return hit.v;
  } catch (e) { }
  const api = 'https://api.github.com/repos/' + repo + '/releases';
  // /latest is 404 when a repo has no stable release yet; anything else failing
  // (a rate limit, say) shows nothing rather than a half answer.
  const read = (r) => (r.ok ? r.json() : r.status === 404 ? null : Promise.reject(r.status));
  const [latest, recent] = await Promise.all([
    fetch(api + '/latest').then(read),
    fetch(api + '?per_page=5').then(read),
  ]);
  const stable = latest && VERSION_TAG.test(latest.tag_name) ? latest : null;
  const pre = (recent || []).find((r) => r.prerelease && !r.draft && VERSION_TAG.test(r.tag_name)
    && (!stable || r.published_at > stable.published_at));
  const slim = (r) => r && { tag: r.tag_name, url: r.html_url };
  const v = { stable: slim(stable), pre: slim(pre) };
  try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), v })); } catch (e) { }
  return v;
};

for (const el of document.querySelectorAll('[data-repo]')) {
  releases(el.dataset.repo).then(({ stable, pre }) => {
    // Home rows are links already, so their versions are plain text.
    const tag = el.closest('a') ? 'span' : 'a';
    el.replaceChildren(...[[stable, 'STAGE_STABLE'], [pre, pre && preKey(pre.tag)]]
      .filter(([r]) => r)
      .map(([r, k]) => {
        const item = document.createElement(tag);
        if (tag === 'a') item.href = r.url;
        const stage = document.createElement('span');
        stage.dataset.i18n = k;
        stage.textContent = STRINGS[lang][k];
        item.append(stage, ' ' + r.tag);
        return item;
      }));
  }, () => { });
}

// Pinned scenes: whichever step crosses the reading line owns the stage. The
// scrubbed motion inside each pane is CSS; only the swap between panes needs
// script, so browsers without scroll timelines still get the right picture.
// The line sits just under the sticky stage on phones and near the middle on
// wider screens, which is where the eye already is in both layouts.
for (const scene of document.querySelectorAll('.scene, .tour')) {
  const parts = scene.querySelectorAll('[data-step]');
  const reading = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const step = entry.target.dataset.step;
      parts.forEach((el) => el.classList.toggle('on', el.dataset.step === step));
    }
  }, { rootMargin: '-58% 0px -41% 0px' });
  scene.querySelectorAll('.step').forEach((el) => reading.observe(el));
}

// Tours: a trackpad flick would coast past several steps, so wheel scrolling
// down holds at each step until the flick has died down. A new push lets go, and
// scrolling up is never held.
const stops = [...document.querySelectorAll('.tour-steps .step')];
if (stops.length) {
  const root = document.documentElement;
  let y = scrollY, wheelAt = -1e4, push = 0, held = 0, last = null;
  const release = () => { held = 0; root.style.overflow = ''; };
  const wait = () => {
    if (!held) return;
    const now = performance.now(), t = now - held;
    if (t > 1600 || (t > 600 && now - wheelAt > 100)) release();
    else setTimeout(wait, 50);
  };
  addEventListener('wheel', (e) => {
    const d = Math.abs(e.deltaY), now = performance.now();
    if (held && (e.deltaY < 0 || (now - held > 600 && d > 30 && d > push * 1.5))) release();
    push = d;
    wheelAt = now;
  }, { passive: true });
  addEventListener('scroll', () => {
    const from = y;
    y = scrollY;
    if (last !== null && Math.abs(y - last) > innerHeight / 2) last = null;
    if (held || y <= from || performance.now() - wheelAt > 200) return;
    for (const stop of stops) {
      const at = Math.round(stop.getBoundingClientRect().top + y - (parseFloat(getComputedStyle(stop).scrollMarginTop) || 0));
      if (from >= at || y < at || (last !== null && Math.abs(at - last) < 2)) continue;
      last = at;
      held = performance.now();
      y = at;
      scrollTo({ top: at, behavior: 'instant' });
      root.style.overflow = 'hidden';
      wait();
      break;
    }
  }, { passive: true });
}

// ---------------------------------------------------------------------------
// Crystals. Each mod page turns its own mineral in the hero, drawn with WebGL
// and turning further as the page scrolls. Crystals are convex parts of
// glass, each drawn back faces first and then front faces, farthest part
// first, all blended.
// ---------------------------------------------------------------------------

const rgb = (s) => {
  const m = /^#?([\da-f]{6})$/i.exec(s.trim());
  const n = m ? parseInt(m[1], 16) : 0x8b5cf6;
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mean = (ps) => ps.reduce((m, p) => [m[0] + p[0] / ps.length, m[1] + p[1] / ps.length, m[2] + p[2] / ps.length], [0, 0, 0]);
const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];

const ring = (n, r, y) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * 2 * Math.PI;
  return [r * Math.cos(a), y, r * Math.sin(a)];
});

// A convex solid from vertices and faces: outward normals (away from its
// centre, so winding never matters), a tint per vertex for colour zoning, and
// its edges as lines. Each edge carries the sum of its two faces' normals, so
// the shader can tell an edge at the front from one round the back.
const solid = ({ v, f, tint }, alpha = 1) => {
  const c = mean(v), faces = [], seen = new Map();
  for (const idx of f) {
    const pts = idx.map((i) => v[i]);
    // Newell's normal, from every edge, so corners in a line don't matter.
    let n = unit(pts.reduce((s, p, k) => {
      const q = pts[(k + 1) % pts.length];
      return add(s, [(p[1] - q[1]) * (p[2] + q[2]), (p[2] - q[2]) * (p[0] + q[0]), (p[0] - q[0]) * (p[1] + q[1])]);
    }, [0, 0, 0]));
    if (dot(n, sub(mean(pts), c)) < 0) n = scale(n, -1);
    faces.push({ pts, n, tint: idx.map((i) => tint[i]) });
    idx.forEach((a, k) => {
      const b = idx[(k + 1) % idx.length], key = Math.min(a, b) + ',' + Math.max(a, b);
      if (seen.has(key)) seen.get(key).n = unit(add(seen.get(key).n, n));
      else seen.set(key, { a: v[a], b: v[b], n, w: 1 });
    });
  }
  return { faces, lines: [...seen.values()], alpha };
};

// Cuts a convex solid's vertices and faces by a plane, keeping the side where
// dot(p, n) <= k, and closes the cut with a face of its own: a bevel.
const slice = ({ v, f }, n, k) => {
  const side = v.map((p) => dot(p, n) - k), pts = [...v], made = new Map();
  const meet = (a, b) => {
    const key = Math.min(a, b) + ',' + Math.max(a, b);
    if (!made.has(key)) made.set(key, pts.push(add(v[a], scale(sub(v[b], v[a]), side[a] / (side[a] - side[b])))) - 1);
    return made.get(key);
  };
  const faces = f.map((idx) => idx.flatMap((a, j) => {
    const b = idx[(j + 1) % idx.length], keep = side[a] <= 0 ? [a] : [];
    return (side[a] <= 0) === (side[b] <= 0) ? keep : [...keep, meet(a, b)];
  })).filter((idx) => idx.length > 2);
  // The new face: the cut's points in order round their centre.
  const cut = [...made.values()], c = mean(cut.map((i) => pts[i]));
  const u = unit(sub(pts[cut[0]], c)), w = cross(n, u);
  const turn = (i) => Math.atan2(dot(sub(pts[i], c), w), dot(sub(pts[i], c), u));
  faces.push(cut.sort((a, b) => turn(a) - turn(b)));
  // Renumbered, without the vertices cut away.
  const used = [...new Set(faces.flat())], at = new Map(used.map((i, j) => [i, j]));
  return { v: used.map((i) => pts[i]), f: faces.map((idx) => idx.map((i) => at.get(i))) };
};

// Leans a part over its base (about z, then x) and moves it, lines and all.
const place = (part, rz, rx, at) => {
  const cz = Math.cos(rz), sz = Math.sin(rz), cx = Math.cos(rx), sx = Math.sin(rx);
  const R = ([x, y, z]) => {
    const x1 = x * cz - y * sz, y1 = x * sz + y * cz;
    return [x1, y1 * cx - z * sx, y1 * sx + z * cx];
  };
  const P = (p) => add(R(p), at);
  return {
    ...part,
    faces: part.faces.map((f) => ({ ...f, pts: f.pts.map(P), n: R(f.n) })),
    lines: part.lines.map((l) => ({ ...l, a: P(l.a), b: P(l.b), n: R(l.n) })),
  };
};

// One crystal of a cluster, planted `out` from the middle in the direction
// `toward` (degrees round the cluster) and leaning that same way by `lean`
// radians, so a cluster opens upward like a bouquet.
const bouquet = (part, toward, out, lean) => {
  const a = (toward * Math.PI) / 180;
  return place(part, -lean * Math.cos(a), lean * Math.sin(a), [out * Math.cos(a), -1.4, out * Math.sin(a)]);
};

// Quartz's habit: a six-sided prism under a point whose faces alternate large
// and small (the r and z rhombohedra), which is the top ring stepping up and
// down. `foot` points the bottom the same way, out of step; with none the base
// is flat. Tint runs from 0 at the foot to 1 at the tip.
const quartzPoint = ({ r, length, tip, foot = 0, step = 0.2 }, alpha = 1) => {
  const lift = (i) => (i % 2 ? step * r : 0);
  const lo = ring(6, r, 0).map(([x, , z], i) => [x, foot ? -lift(i + 1) : 0, z]);
  const hi = ring(6, r, length).map(([x, , z], i) => [x, length + lift(i), z]);
  const v = [...lo, ...hi, [0, length + step * r + tip, 0]];
  const f = [];
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    f.push([i, j, 6 + j, 6 + i], [6 + i, 6 + j, 12]);
  }
  if (foot) {
    v.push([0, -step * r - foot, 0]);
    for (let i = 0; i < 6; i++) f.push([i, (i + 1) % 6, 13]);
  } else {
    f.push([0, 1, 2, 3, 4, 5]);
  }
  const top = v[12][1], bottom = foot ? v[13][1] : 0;
  return solid({ v, f, tint: v.map(([, y]) => (y - bottom) / (top - bottom)) }, alpha);
};

// Topaz grows as stout prisms, a six-sided lozenge in section, under a
// wedge: two sloping faces meeting in a ridge that runs the lozenge's long
// way, `roof` above the sides and tipped `tip` higher at one end. `bevel`
// takes a corner off the low end's top and the high end's foot, and `heel` a
// smaller one off the low end's foot, each that far in from the side. Tint
// runs from 0 at the foot to 1 at the ridge's top.
const topazPrism = ({ w, d, length, roof, tip = 0, bevel = 0, heel = 0 }) => {
  // Counter-clockwise from the ridge's high end, through the low end.
  const section = [[1, 0], [0.3, 1], [-0.3, 1], [-1, 0], [-0.3, -1], [0.3, -1]].map(([x, z]) => [x * w, z * d]);
  const n = section.length, m = section.findIndex(([x]) => x === -w);
  const v = [
    ...section.map(([x, z]) => [x, 0, z]),
    ...section.map(([x, z]) => [x, length + roof * (1 - Math.abs(z) / d) + (tip * x) / w, z]),
  ];
  // The two roof faces split the top ring where it crosses the ridge.
  const top = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => n + ((from + i) % n));
  const f = [[...Array(n).keys()], top(0, m), top(m, n)];
  for (let i = 0; i < n; i++) f.push([i, (i + 1) % n, n + ((i + 1) % n), n + i]);
  // A bevel is the plane through two points, cutting away what lies to the
  // left going from the first to the second (y up): one on the side, 2.5 ×
  // the bevel along it, the other the bevel in on the ridge or the floor.
  const across = ([x0, y0], [x1, y1]) => { const p = unit([y0 - y1, x1 - x0, 0]); return [p, dot(p, [x0, y0, 0])]; };
  const ridge = (x) => length + roof + (tip * x) / w;
  let shape = { v, f };
  if (bevel) {
    shape = slice(shape, ...across([-w, ridge(-w) - 2.5 * bevel], [-w + bevel, ridge(-w + bevel)]));
    shape = slice(shape, ...across([w, 2.5 * bevel], [w - bevel, 0]));
  }
  if (heel) shape = slice(shape, ...across([-w + heel, 0], [-w, 2.5 * heel]));
  return solid({ ...shape, tint: shape.v.map(([, y]) => y / ridge(w)) });
};

// Celestine here is a four-sided crystal, a lozenge `w` by `d` from middle to
// corner at its shoulders, `length` up. Above them is a sharp point, `tip`
// higher: four diamond faces, each standing on a corner. Below, the sides close
// in toward a spot `root` under the floor. `turn` spins it about its own length
// (degrees). It is planted like `bouquet`, then cut level at the floor, so a
// cluster rests flat however its crystals lean. Tint runs from 0 at the floor
// to 1 at the point.
const celestinePoint = ({ w, d, length, tip, root, turn = 0 }, toward, out, lean) => {
  const a = (turn * Math.PI) / 180, next = (i) => (i + 1) % 4;
  const spin = ([x, y, z]) => [x * Math.cos(a) + z * Math.sin(a), y, z * Math.cos(a) - x * Math.sin(a)];
  const top = [0, length + tip, 0], aim = [0, -root, 0];
  const ring = [[w, length, 0], [0, length, d], [-w, length, 0], [0, length, -d]];
  // Neighbouring diamonds share an edge that runs down from the point until it
  // meets the side below, so every face stays flat.
  const meets = ring.map((p, i) => {
    const q = ring[next(i)], n = cross(sub(q, p), sub(aim, p));
    const down = sub(add(scale(add(p, q), 0.5), [0, tip / 2, 0]), top);
    return add(top, scale(down, dot(sub(p, top), n) / dot(down, n)));
  });
  const v = [...ring, ...meets, top, aim].map(spin), f = [];
  for (let i = 0; i < 4; i++) f.push([next(i), 4 + next(i), 8, 4 + i], [9, next(i), 4 + i, i]);
  // The page's down, as the leaning crystal sees it.
  const b = (toward * Math.PI) / 180, rz = -lean * Math.cos(b), rx = lean * Math.sin(b);
  const shape = slice({ v, f }, [-Math.sin(rz) * Math.cos(rx), -Math.cos(rz) * Math.cos(rx), Math.sin(rx)], 0);
  return bouquet(solid({ ...shape, tint: shape.v.map(([, y]) => Math.max(0, y / (length + tip))) }), toward, out, lean);
};

// `pale` is how far glass leans toward clear, `milk` how cloudy it is, and
// `glow` makes it a deep saturated colour with light edges on a dark page.
// `fade` dissolves a crystal's foot into the page over that height, measured
// up from its lowest point.
const CRYSTALS = {
  // Rose quartz: a doubly terminated point, pale and milky.
  quartz: {
    pitch: 0.28, pale: 0.5, milk: 1, parts: [
      place(quartzPoint({ r: 0.95, length: 2.1, tip: 1, foot: 1 }), 0, 0, [0, -1.05, 0]),
    ],
  },
  // Sapphire crystals are steep six-sided bipyramids; here a cluster of them,
  // fading out below.
  sapphire: {
    pitch: 0.22, glow: 1, fade: 0.55, parts: [
      bouquet(quartzPoint({ r: 0.5, length: 0.6, tip: 0.85, step: 0 }), 0, 0, 0.05),
      bouquet(quartzPoint({ r: 0.38, length: 0.45, tip: 0.8, step: 0 }), 20, 0.45, 0.38),
      bouquet(quartzPoint({ r: 0.32, length: 0.3, tip: 0.65, step: 0 }), 85, 0.4, 0.32),
      bouquet(quartzPoint({ r: 0.36, length: 0.4, tip: 0.7, step: 0 }), 150, 0.45, 0.4),
      bouquet(quartzPoint({ r: 0.3, length: 0.3, tip: 0.6, step: 0 }), 210, 0.42, 0.35),
      bouquet(quartzPoint({ r: 0.26, length: 0.25, tip: 0.5, step: 0 }), 270, 0.4, 0.42),
      bouquet(quartzPoint({ r: 0.3, length: 0.35, tip: 0.6, step: 0 }), 330, 0.45, 0.3),
    ],
  },
  // Imperial topaz: one stout crystal under a tipped wedge, bevelled at three
  // corners, leaning a little and fading out below. Nearly opaque, as dim orange glass reads
  // as brown on a dark page.
  topaz: {
    pitch: 0.25, milk: 0.9, fade: 0.3, parts: [
      place(topazPrism({ w: 0.95, d: 0.62, length: 3.1, roof: 0.55, tip: 0.45, bevel: 0.3, heel: 0.12 }), -0.2, 0.08, [0, 0, 0]),
    ],
  },
  // Amethyst is quartz too, but grows in clusters of single points, deepest
  // purple at the tips.
  amethyst: {
    pitch: 0.18, pale: 0.35, fade: 0.5, parts: [
      bouquet(quartzPoint({ r: 0.3, length: 1.8, tip: 0.55, step: 0.3 }), 200, 0.05, 0.1),
      bouquet(quartzPoint({ r: 0.22, length: 1.4, tip: 0.42, step: 0.3 }), 40, 0.32, 0.22),
      bouquet(quartzPoint({ r: 0.18, length: 1, tip: 0.34, step: 0.3 }), 140, 0.3, 0.3),
      bouquet(quartzPoint({ r: 0.15, length: 0.7, tip: 0.28, step: 0.3 }), 290, 0.32, 0.34),
      bouquet(quartzPoint({ r: 0.13, length: 0.5, tip: 0.22, step: 0.3 }), 230, 0.38, 0.4),
      bouquet(quartzPoint({ r: 0.12, length: 0.45, tip: 0.2, step: 0.3 }), 340, 0.36, 0.38),
    ],
  },
  // Celestine: a cluster of large, clear crystals, sharp at the tips,
  // closing in below and grown into one another at a level base.
  celestine: {
    pitch: 0.2, pale: 0.25, milk: 0.1, fade: 0.45, parts: [
      celestinePoint({ w: 0.66, d: 0.56, length: 1, tip: 1.1, root: 1.6, turn: 20 }, 0, 0, 0.04),
      celestinePoint({ w: 0.5, d: 0.42, length: 0.7, tip: 0.85, root: 1.3, turn: 50 }, 15, 0.425, 0.5),
      celestinePoint({ w: 0.46, d: 0.4, length: 0.6, tip: 0.8, root: 1.3, turn: 0 }, 165, 0.425, 0.54),
      celestinePoint({ w: 0.38, d: 0.32, length: 0.4, tip: 0.6, root: 1.2, turn: 30 }, 255, 0.425, 0.48),
      celestinePoint({ w: 0.4, d: 0.34, length: 0.45, tip: 0.65, root: 1.2, turn: 70 }, 85, 0.41, 0.46),
      celestinePoint({ w: 0.34, d: 0.29, length: 0.28, tip: 0.5, root: 1.1, turn: 10 }, 210, 0.425, 0.5),
      celestinePoint({ w: 0.34, d: 0.29, length: 0.32, tip: 0.52, root: 1.1, turn: 55 }, 315, 0.425, 0.5),
    ],
  },
};

const LIGHT = unit([-0.45, 0.75, -0.5]); // up, left, and toward the viewer
const FOCAL = 900;                       // in units of a 400 × 400 drawing

// Turns a crystal: a full turn every ~22 s plus a quarter turn per screen of
// scroll. Runs only while on screen, and holds still for reduced motion.
const animate = (el, draw) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    draw(0.6);
    return;
  }
  let raf = 0;
  const tick = (t) => {
    const scrolled = (window.scrollY || 0) / (window.innerHeight || 800);
    draw(t * 0.00028 + scrolled * 1.6);
    raf = requestAnimationFrame(tick);
  };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) raf = requestAnimationFrame(tick);
    else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; }
  }).observe(el);
};

// Camera space: y up, z away from the viewer, turned by yaw and tipped by
// pitch so the top shows.
const rotation = (yaw, pitch) => {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  return [[cy, 0, sy], [-sy * sp, cp, cy * sp], [-sy * cp, -sp, cy * cp]];
};

// Centres a crystal on its turning axis and sizes it so that, perspective
// included, it stays inside the drawing at any angle.
const fit = (spec) => {
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  const all = spec.parts.flatMap((p) => p.faces.flatMap((f) => f.pts));
  for (const p of all) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p[k]); hi[k] = Math.max(hi[k], p[k]); }
  const mid = scale(add(lo, hi), 0.5);
  const reach = Math.max(...all.map((p) => Math.hypot(...sub(p, mid))));
  return { mid, reach, scale: (190 * FOCAL) / (reach * (FOCAL + 190)), floor: lo[1] - mid[1] };
};

// One program draws every face. Glass reflects a small studio, fixed to the
// camera, so as a crystal turns its faces sweep through the lights and flash.
// It is tinted toward clear, brighter where it catches the light, deeper
// toward the tips, and most reflective at grazing angles, as glass is.
// `pass` picks back faces (0) or front faces (1).
const VERT = `
attribute vec3 p; attribute vec3 n; attribute float h; attribute float d;
uniform mat3 rot; uniform vec3 mid; uniform float scale, focal;
varying vec3 vp, vn; varying float vh, vd, vy;
void main() {
  vec3 c = rot * (p - mid);
  vp = c; vn = rot * n; vh = h; vd = d; vy = p.y - mid.y;
  float s = focal / (focal + c.z * scale);
  gl_Position = vec4(c.xy * scale * s / 200.0, c.z / 4.0, 1.0);
}`;
const FRAG = `
precision mediump float;
varying vec3 vp, vn; varying float vh, vd, vy;
uniform vec3 light, eye, gem;
uniform float pass, pale, milk, glow, fadeLo, fadeHi;
// The studio, as seen along a reflected ray in camera space: a big softbox
// overhead and to the left, strip lights either side, a bright ceiling and a
// faint wall all round, so most turns catch something.
vec3 studio(vec3 r) {
  float box = pow(max(dot(r, normalize(vec3(-0.5, 0.65, -0.55))), 0.0), 8.0);
  float right = pow(max(dot(r, normalize(vec3(0.9, 0.1, -0.4))), 0.0), 30.0);
  float left = pow(max(dot(r, normalize(vec3(-0.95, -0.1, -0.3))), 0.0), 40.0);
  float ceiling = smoothstep(0.1, 0.8, r.y);
  float wall = smoothstep(-0.3, 0.2, r.y) * (1.0 - smoothstep(0.2, 0.7, r.y));
  return vec3(1.5 * box + 1.2 * right + 0.8 * left + 0.4 * ceiling + 0.12 * wall);
}
void main() {
  vec3 n = normalize(vn), v = normalize(eye - vp);
  float facing = dot(n, v);
  float fade = fadeHi > fadeLo ? smoothstep(fadeLo, fadeHi, vy) : 1.0;
  float lit = max(dot(n, light), 0.0);
  // A broad highlight from the key light and a tight glint from a second,
  // behind and to the right.
  float shine = pow(max(dot(n, normalize(light + v)), 0.0), 48.0)
    + 0.8 * pow(max(dot(n, normalize(normalize(vec3(0.7, 0.3, 0.6)) + v)), 0.0), 90.0);
  vec3 shown = studio(reflect(-v, n));
  float grazing = pow(1.0 - abs(facing), 3.0);
  if ((pass < 0.5) == (facing > 0.0)) discard;
  vec3 c; float a;
  // Glowing glass is pushed toward a deep electric blue and whitens only
  // where light catches it, so the body colour stays saturated.
  vec3 body = mix(gem, vec3(0.08, 0.25, 1.0), 0.45 * glow) * (1.0 + 0.15 * glow);
  if (facing > 0.0) {
    float mirror = (0.55 + 0.9 * grazing) * (1.0 - 0.45 * milk);
    float white = pale * (1.0 - 0.6 * vd) + (0.45 - 0.3 * glow) * pow(lit, 1.5) + 0.8 * shine
      + 0.15 * glow * vd + mirror * shown.r;
    c = mix(body, vec3(1.0), clamp(white, 0.0, 1.0));
    a = 0.22 + 0.34 * lit + 0.4 * shine + 0.35 * (1.0 - milk) * grazing + 0.12 * vd + 0.28 * milk + 0.15 * glow
      + 0.5 * mirror * shown.r;
  } else {
    c = body * 0.85;
    a = 0.1 + 0.08 * vd + 0.15 * milk + 0.1 * glow;
  }
  a = clamp(a, 0.0, 1.0) * vh * fade;
  gl_FragColor = vec4(c * a, a);
}`;

// Glass edges are soft quads rather than GL lines, so they can widen and
// blur. Each corner knows both ends of its edge; the shader projects them and
// pushes the corner out sideways in screen space. Edges farther from the
// viewer are wider, softer and fainter. `hidden` draws the edges that sit
// behind glass, found with the depth test: wide, blurred and faint.
const EDGE_VERT = `
attribute vec3 a, b, n; attribute float w, end, side;
uniform mat3 rot; uniform vec3 mid; uniform float scale, focal, reach, px, dpr, hidden;
varying float vSide, vFar, vW, vy;
vec4 project(vec3 p) {
  vec3 c = rot * (p - mid);
  float s = focal / (focal + c.z * scale);
  return vec4(c.xy * scale * s / 200.0, c.z / 4.0, 1.0);
}
void main() {
  vec4 A = project(a), B = project(b);
  vec3 here = end < 0.5 ? a : b;
  vec2 d = B.xy - A.xy;
  d = length(d) > 0.00001 ? normalize(d) : vec2(1.0, 0.0);
  vFar = clamp((rot * (here - mid)).z / (2.0 * reach) + 0.5, 0.0, 1.0);
  float width = mix(1.1, 2.6, vFar) * (hidden > 0.5 ? 2.8 : 1.0) * dpr;
  gl_Position = end < 0.5 ? A : B;
  gl_Position.xy += vec2(-d.y, d.x) * side * width / px;
  vSide = side; vW = w; vy = here.y - mid.y;
}`;
const EDGE_FRAG = `
precision mediump float;
varying float vSide, vFar, vW, vy;
uniform vec3 gem, ink;
uniform highp float hidden; // shared with the vertex shader, so same precision
uniform float lightEdges, fadeLo, fadeHi;
void main() {
  float x = abs(vSide);
  float soft = hidden > 0.5 ? exp(-x * x * 3.0) : 1.0 - smoothstep(0.65 - 0.35 * vFar, 1.0, x);
  float fade = fadeHi > fadeLo ? smoothstep(fadeLo, fadeHi, vy) : 1.0;
  float a = vW * (hidden > 0.5 ? 0.2 : 0.8) * mix(1.0, 0.35, vFar) * soft * fade;
  vec3 c = mix(gem, lightEdges > 0.5 ? vec3(1.0) : ink, lightEdges > 0.5 ? 0.55 : 0.45);
  gl_FragColor = vec4(c * a, a);
}`;

const link = (gl, vert, frag) => {
  const program = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
    gl.attachShader(program, sh);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(program));
  return program;
};

const drawCrystal = (canvas, spec) => {
  const gl = canvas.getContext && canvas.getContext('webgl', { antialias: true, premultipliedAlpha: true });
  if (!gl) return;
  const faceProgram = link(gl, VERT, FRAG), edgeProgram = link(gl, EDGE_VERT, EDGE_FRAG);

  // Faces become triangle fans, each part's run of them remembered so glass
  // can draw part by part. Per vertex: position, normal, opacity and tint.
  // Edges become quads, six corners per edge.
  const { mid, reach, scale: S, floor } = fit(spec);
  const tris = [], quads = [], runs = [];
  for (const part of spec.parts) {
    const first = tris.length / 8;
    for (const f of part.faces) {
      const v = (i) => [...f.pts[i], ...f.n, part.alpha, f.tint[i]];
      for (let i = 1; i < f.pts.length - 1; i++) tris.push(...v(0), ...v(i), ...v(i + 1));
    }
    for (const l of part.lines) {
      for (const [end, side] of [[0, -1], [0, 1], [1, 1], [0, -1], [1, 1], [1, -1]]) {
        quads.push(...l.a, ...l.b, ...l.n, l.w * part.alpha, end, side);
      }
    }
    runs.push({ first, count: tris.length / 8 - first, centre: mean(part.faces.flatMap((f) => f.pts)) });
  }
  const upload = (data, stride) => {
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    return { buf, stride, count: data.length / stride };
  };
  const faceBuf = upload(tris, 8), quadBuf = upload(quads, 12);
  const LAYOUT = {
    8: [['p', 3], ['n', 3], ['h', 1], ['d', 1]],
    12: [['a', 3], ['b', 3], ['n', 3], ['w', 1], ['end', 1], ['side', 1]],
  };
  const bind = (program, { buf, stride }) => {
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    let offset = 0;
    for (const [name, size] of LAYOUT[stride]) {
      const loc = gl.getAttribLocation(program, name);
      if (loc >= 0) {
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * 4, offset * 4);
      }
      offset += size;
    }
  };
  const set = (program, values) => {
    gl.useProgram(program);
    for (const [name, value] of Object.entries(values)) {
      const loc = gl.getUniformLocation(program, name);
      if (loc === null) continue;
      if (Array.isArray(value)) (value.length === 9 ? gl.uniformMatrix3fv(loc, false, value) : gl.uniform3fv(loc, value));
      else gl.uniform1f(loc, value);
    }
  };
  const shared = {
    mid, scale: S, focal: FOCAL, reach,
    fadeLo: spec.fade ? floor : 0, fadeHi: spec.fade ? floor + spec.fade : 0,
  };
  set(faceProgram, {
    ...shared, light: LIGHT, eye: [0, 0, -FOCAL / S],
    pale: spec.pale || 0, milk: spec.milk || 0, glow: spec.glow || 0,
  });
  set(edgeProgram, shared);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.enable(gl.DEPTH_TEST);

  animate(canvas, (yaw) => {
    // Keep the drawing buffer at the element's real pixel size, and follow
    // the theme: edges mix toward the page's ink, or glow on a dark page.
    const dpr = window.devicePixelRatio || 1;
    const px = Math.round(canvas.clientWidth * dpr);
    if (px && (canvas.width !== px || canvas.height !== px)) canvas.width = canvas.height = px;
    const style = getComputedStyle(canvas);
    const r = rotation(yaw, spec.pitch);
    const rot = [r[0][0], r[1][0], r[2][0], r[0][1], r[1][1], r[2][1], r[0][2], r[1][2], r[2][2]];
    const gem = rgb(style.getPropertyValue('--gem'));
    set(faceProgram, { rot, gem });
    set(edgeProgram, {
      rot, gem, ink: rgb(style.getPropertyValue('--ink')), px: canvas.width, dpr,
      lightEdges: spec.glow && style.getPropertyValue('--is-dark').trim() === '1' ? 1 : 0,
    });
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.colorMask(true, true, true, true);
    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.depthFunc(gl.LEQUAL);

    bind(faceProgram, faceBuf);
    const pass = (n) => gl.uniform1f(gl.getUniformLocation(faceProgram, 'pass'), n);
    // Farthest part first, back faces before front, writing no depth,
    // so glass never hides glass.
    gl.depthMask(false);
    const depth = (run) => dot(r[2], sub(run.centre, mid));
    for (const run of runs.slice().sort((a, b) => depth(b) - depth(a))) {
      for (const n of [0, 1]) {
        pass(n);
        gl.drawArrays(gl.TRIANGLES, run.first, run.count);
      }
    }
    // Then the nearest glass surface goes into the depth buffer alone, nudged
    // back so the edges lying on it count as in front.
    gl.colorMask(false, false, false, false);
    gl.depthMask(true);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(2, 2);
    pass(1);
    gl.drawArrays(gl.TRIANGLES, 0, faceBuf.count);
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.colorMask(true, true, true, true);
    gl.depthMask(false);
    // Edges in the open, then edges behind glass.
    bind(edgeProgram, quadBuf);
    for (const [hidden, test] of [[0, gl.LEQUAL], [1, gl.GREATER]]) {
      gl.uniform1f(gl.getUniformLocation(edgeProgram, 'hidden'), hidden);
      gl.depthFunc(test);
      gl.drawArrays(gl.TRIANGLES, 0, quadBuf.count);
    }
  });
};

document.querySelectorAll('.gem[data-crystal]').forEach((el) => {
  const spec = CRYSTALS[el.dataset.crystal];
  if (spec) drawCrystal(el, spec);
});
