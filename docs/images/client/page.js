// Other sample data, for the pictures of the Celestine page (celestine/app): a player with mods from everywhere.
// render.sh page puts it before data.js, which asks answersFor for the answers it should give instead.
window.answersFor = (answers, { entry, mod, prism, ago, day }) => {
  const from = (author, downloads, slug, name, version, categories, more = {}) => ({
    ...entry(slug, name, version, '', categories, 3, { kind: 'fits', build: '3.4.0 r150', checked: 120, unchecked: 0 }), author, downloads, modlist: true,
    source: 'modlist.org', sources: ['modlist.org'], project: null, ...more });
  const entries = [
    from('modlist.org', 1538, 'overlayer', 'Overlayer', '5.10.0', ['overlay']),
    from('sharky1145', 861, 'together', 'Together', '5.1.5', ['gameplay']),
    from('PrismMods', 800, 'quartz', 'Quartz', '3.0.8-alpha-14', ['overlay', 'ui']),
    from('Jongyeol', 775, 'jalib', 'JALib', '1.0 Beta45', ['library']),
    from('teo_72', 639, 'tufhelperlite', 'TUFHelperLite', '1.0.0', ['quality of life']),
    from('hitmargin', 635, 'jipperkeyviewer', 'Jipper Key Viewer', '1.7.2', ['overlay']),
    from('modlist.org', 478, 'overlayer-module-adofai', 'Overlayer.Module.ADOFAI', '1.5.0', ['dependency'], { needs: ['overlayer'] }),
    from('ADOFAI Editor Forum', 433, 'adofai-renderer', 'ADOFAI Renderer', '0.4.1-BETA', ['utility']),
    from('PrismMods', 390, 'topaz', 'Topaz', '1.5.0', ['ui']),
    from('PrismMods', 310, 'sapphire', 'Sapphire', '1.0.0-a13', ['editor']),
    from('PizzaLovers007', 280, 'adofaitweaks', 'AdofaiTweaks', '2.9.3', ['utility', 'visuals']),
    from('Flower', 240, 'xperfect', 'XPerfect', '3.0.0', ['gameplay']),
  ];
  Object.assign(answers, {
    catalog: () => ({ warnings: [], entries }),
    installed: () => ({ on: [
      mod('adofaitweaks', 'AdofaiTweaks', '2.9.3'),
      mod('enhancedeffectremover', 'EnhancedEffectRemover', '2.0.4'),
      prism('quartz', 'Quartz', '3.0.8-alpha-14'),
      prism('sapphire', 'Sapphire', '1.0.0-a12', { latest: '1.0.0-a13' }),
      prism('topaz', 'Topaz', '1.5.0'),
      mod('xperfect', 'XPerfect', '3.0.0'),
    ], off: [] }),
    history: () => [
      { id: '2', description: 'Install topaz 1.5.0', created: ago(2 * 3600e3), status: 'committed' },
      { id: '1', description: 'Install xperfect 3.0.0', created: ago(day), status: 'committed' },
    ],
  });
};
