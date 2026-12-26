// The sample data in the pictures of Celestine Client. It answers in place of the client's own mock.js, which draws
// every screen in a plain web view; whatever is not listed here still comes from there.
(() => {
  const day = 86400e3, ago = (ms) => new Date(Date.now() - ms).toISOString();
  const mod = (slug, name, version, more = {}) => ({ slug, ref: slug, name, version, recorded: true, ...more });
  const prism = (slug, name, version, more) => mod(slug, name, version, { prism: slug, ...more });
  const entry = (slug, name, version, summary, categories, updated, advice) => ({
    slug, name, version, summary, categories, advice, updated: ago(updated * day), author: 'PrismMods', source: 'mods.json', sources: ['mods.json'],
    tufPage: null, project: `https://github.com/PrismMods/${name}`, downloads: null, needs: [], modlist: false, releases: true, visible: true,
    needsLoader: null, loaderFixable: false, celestineFixes: false });
  const fits = { kind: 'fits', build: '3.4.0 r150', checked: 120, unchecked: 0 };
  const answers = {
    state: (s) => ({ ...s, loader: 'celestine', current: 'celestine', loaderCopy: 'prism', loaderVersion: '1.0.1.0', celestine: true, gameRunning: false,
      pendingCount: 0, loaderSettings: { animationMs: 150, loadingScreen: true, detailedLoading: false, openOnStart: true } }),
    installed: () => ({ on: [
      prism('quartz', 'Quartz', '3.0.8-alpha-14'),
      prism('sapphire', 'Sapphire', '1.0.0-a12', { latest: '1.0.0-a13' }),
      prism('topaz', 'Topaz', '1.4.1', { latest: '1.5.0' }),
    ], off: [{ key: 'camdisplay-1', name: 'CamDisplay', slug: 'camdisplay', version: '0.3.0' }] }),
    catalog: () => ({ warnings: [], entries: [
      entry('quartz', 'Quartz', '3.0.8-alpha-14', 'Overlay, key viewer and gameplay tools', ['ui', 'gameplay'], 2, fits),
      entry('topaz', 'Topaz', '1.5.0', 'Overlay and key viewer, the lite version of Quartz', ['ui'], 1, fits),
      entry('sapphire', 'Sapphire', '1.0.0-a13', 'Editor tools for level makers', ['editor'], 1, fits),
      entry('camdisplay', 'CamDisplay', '0.3.0', 'Shows your hand camera in the game', ['ui'], 3, { kind: 'unchecked' }),
      entry('legacypatcher', 'LegacyPatcher', '0.2.1', 'Fixes for older versions of the game', ['utility'], 5, { kind: 'misfit', checked: 31, unchecked: 0 }),
    ] }),
    doctor: () => [], pending: () => [], newerLoader: () => null, history: () => [],
    failed: () => ({ problems: [], sources: [], umm: null }),
    checkUpdate: () => ({ current: '3.0.1.0', latest: '3.0.1.0', newer: false }),
    gameVersions: (g) => ({ ...g, branch: 'public', instances: [], previews: { [g.steamId]: { loader: 'celestine', mods: 3 } },
      profiles: { [g.steamId]: { active: 'Default', names: ['Default', 'Practice'] } }, branches: g.branches.filter((b) => !b.private), keep: false,
      playtime: { overall: 151200, untracked: 116400, instances: { steam: { seconds: 34800, last: ago(3 * 3600e3) } } } }),
  };
  window.answersFor?.(answers, { entry, mod, prism, ago, day });   // page.js
  const ops = {}, amm = webkit.messageHandlers.amm, post = amm.postMessage, receive = window.amm.receive;
  amm.postMessage = (json) => { const m = JSON.parse(json); ops[m.id] = m.op; post(json); };
  window.amm.receive = (m) => receive(m.event === 'hello' ? { ...m, version: '3.0.1.0' } : m.ok && answers[ops[m.id]] ? { ...m, data: answers[ops[m.id]](m.data) } : m);
})();
