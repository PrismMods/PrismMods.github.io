// The footer on every page. Edit its text here, in both languages, and its
// headings and links in the markup below. Each page loads this just before
// site.js, which adds FOOTER to its strings and translates the footer with the
// rest of the page. CELESTINE_BLURB and the button words are shared with the
// pages, so they stay in site.js.

const FOOTER = {
  'en-US': {
    FOOTER_NOTE: 'Unofficial community mods and mod manager. Not affiliated with 7th Beat Games.',
    FOOTER_SAFETY_TITLE: 'Crashes',
    FOOTER_SAFETY: 'Mods and mod loaders can crash the game. If you run into problems, try playing without mods, reinstall your mod loader, or contact the mod developers.',
    FOOTER_AI_TITLE: 'Major AI use',
    FOOTER_AI: 'AI tools were actively utilized in generating text and graphics of Prism projects and this site. All work is directed, reviewed, and tested by people.',
  },
  'ko-KR': {
    FOOTER_NOTE: '본 프로젝트는 비공식 커뮤니티 모드와 모드 매니저를 배포합니다. 7th Beat Games와 제휴되지 않았음을 알려드립니다.',
    FOOTER_SAFETY_TITLE: '충돌',
    FOOTER_SAFETY: '모드와 모드 로더로 인해 게임이 불안정해지거나 튕길 수 있습니다. 문제 발생 시 모드 없이 실행해 보거나, 모드 로더를 다시 설치하거나, 모드 개발자에게 문의하십시오.',
    FOOTER_AI_TITLE: 'AI 사용 비중 높음 (Major AI use)',
    FOOTER_AI: '본 프로젝트의 코드, 문구, 그래픽 상당 부분을 AI 도구를 활용해 작성했습니다. 방향 결정, 검토, 테스트는 사람이 했음을 알립니다.',
  },
};

document.querySelector('footer.foot').innerHTML = `
  <section>
    <h2>PrismMods</h2>
    <p data-i18n="FOOTER_NOTE"></p>
    <p><a href="https://github.com/PrismMods">GitHub</a></p>
  </section>
  <section>
    <h2>Celestine Client</h2>
    <p data-i18n="CELESTINE_BLURB"></p>
    <p>
      <a href="https://github.com/PrismMods/CelestineClient/releases/latest" data-i18n="BTN_DOWNLOAD"></a>
      <a href="https://github.com/PrismMods/CelestineClient" data-i18n="BTN_SOURCE"></a>
    </p>
  </section>
  <section>
    <h2 data-i18n="FOOTER_SAFETY_TITLE"></h2>
    <p data-i18n="FOOTER_SAFETY"></p>
  </section>
  <section>
    <h2 data-i18n="FOOTER_AI_TITLE"></h2>
    <p data-i18n="FOOTER_AI"></p>
  </section>`;
