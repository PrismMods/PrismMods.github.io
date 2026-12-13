// Draws every mod's logo from its crystal in site.js: the dark and light 1000 px tiles, the -tile.webp the pages show
// and the docs' logo.png. Needs cwebp and a Chromium browser:
//   node logos/render.mjs "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" [mod …]
// With --crystals <folder> it draws only the crystals instead, without a tile, as <folder>/<mod>/<mod>-crystal.png and
// -crystal-light.png.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url)), root = join(here, '..');
const [browser, ...only] = process.argv.slice(2);
const at = only.indexOf('--crystals'), crystals = at < 0 ? null : resolve(only.splice(at, 2)[1]);

// The crystal's colour, the tile, its rim and shadow, and what shows through the glass (else the crystal's colour): dark,
// then light. Quartz has a main logo besides, on its own red: that is quartz.png, and its dark one quartz-dark.png.
const MODS = {
  quartz: [['#e5484d', '#2b191b', '#1a0f10'], ['#d42a31', '#f9e1e1', '#eec6c7', '#d42a3199'], ['#ffb3b2', '#e5484d', '#c93b41', '#ffd3d1cc']],
  topaz: [['#f0703c', '#2a1e18', '#19110d'], ['#e3622a', '#f6e3dd', '#e8cbc1']],
  sapphire: [['#3a6ff0', '#1b2130', '#10141d'], ['#2f64ea', '#e0e8f7', '#c7d3eb']],
  amethyst: [['#8b5cf6', '#221d30', '#14111d'], ['#7b4cde', '#e8e5f6', '#d3cfe9']],
  celestine: [['#78aeda', '#1a252d', '#0f161b'], ['#498dc1', '#dceaf6', '#bfd6e9']],
};
const TURN = { celestine: -0.6 }; // radians, where the page's own first angle hides a crystal

// Runs in the page. The site draws the crystal; this cuts it out and sets it in the tile with a 45° long shadow.
const page = (mod, [gem, face, rim, behind], backing, bare) => {
  const layer = (w, h = w) => Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d', { willReadFrequently: true });
  const spec = CRYSTALS[mod], c = Math.cos(TURN[mod] ?? 0), s = Math.sin(TURN[mod] ?? 0), turn = ([x, y, z]) => [x * c + z * s, y, z * c - x * s];
  const parts = spec.parts.map((p) => ({
    ...p, faces: p.faces.map((f) => ({ ...f, pts: f.pts.map(turn), n: turn(f.n) })),
    lines: p.lines.map((l) => ({ ...l, a: turn(l.a), b: turn(l.b), n: turn(l.n) })),
  }));
  const el = document.createElement('canvas'), get = HTMLCanvasElement.prototype.getContext, px = 1600;
  el.style.cssText = `position:fixed;width:${px}px;height:${px}px;--gem:${gem};--ink:#f1f2f5;--is-dark:1`;
  document.body.append(el);
  HTMLCanvasElement.prototype.getContext = function (t, o) { return get.call(this, t, { ...o, preserveDrawingBuffer: true }); };
  drawCrystal(el, { ...spec, parts });
  HTMLCanvasElement.prototype.getContext = get;
  const shot = layer(px); shot.drawImage(el, 0, 0);
  const a = shot.getImageData(0, 0, px, px).data;
  let x0 = px, y0 = px, x1 = 0, y1 = 0;
  for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) if (a[(y * px + x) * 4 + 3] > 10) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  // Its own colour behind the glass, so the tile doesn't dull it.
  const back = layer(w, h); back.drawImage(shot.canvas, -x0, -y0);
  back.globalCompositeOperation = 'source-in'; back.fillStyle = behind ?? gem + backing; back.fillRect(0, 0, w, h);
  const art = layer(w, h); art.drawImage(back.canvas, 0, 0); art.drawImage(back.canvas, 0, 0); art.drawImage(shot.canvas, -x0, -y0);

  const show = (canvas) => { document.body.replaceChildren(canvas); canvas.style.cssText = 'position:fixed;left:0;top:0'; };
  const out = layer(1000);
  if (bare) {
    const k = 1000 / Math.max(w, h);
    out.drawImage(art.canvas, 500 - w * k / 2, 500 - h * k / 2, w * k, h * k);
    return show(out.canvas);
  }
  const k = Math.min(700 / w, 780 / h), at = [505 - w * k / 2, 500 - h * k / 2, w * k, h * k];
  const box = (inset, r) => { out.beginPath(); out.roundRect(inset, inset, 1000 - 2 * inset, 1000 - 2 * inset, r); };
  box(0, 220); out.fillStyle = rim; out.fill();
  box(20, 200); out.fillStyle = face; out.fill();
  const sil = layer(1000); sil.drawImage(art.canvas, ...at);
  const id = sil.getImageData(0, 0, 1000, 1000);
  for (let i = 3; i < id.data.length; i += 4) id.data[i] = id.data[i] > 70 ? 255 : 0;
  sil.putImageData(id, 0, 0);
  const shadow = layer(1000); shadow.drawImage(sil.canvas, 0, 0);
  for (let step = 1; step < 1400; step *= 2) shadow.drawImage(shadow.canvas, -step, step);
  shadow.globalCompositeOperation = 'destination-out'; shadow.drawImage(sil.canvas, 0, 0);
  shadow.globalCompositeOperation = 'source-in'; shadow.fillStyle = rim; shadow.fillRect(0, 0, 1000, 1000);
  out.save(); box(0, 220); out.clip(); out.drawImage(shadow.canvas, 0, 0); out.restore();
  out.drawImage(art.canvas, ...at);
  show(out.canvas);
};

const tmp = mkdtempSync(join(tmpdir(), 'logos-'));
const shoot = (html, png, w, h) => {
  writeFileSync(join(tmp, 'page.html'), `<!doctype html><meta charset="utf-8">${html}`);
  execFileSync(browser, ['--headless=new', `--user-data-dir=${join(tmp, 'profile')}`, '--no-first-run', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--force-prefers-reduced-motion', '--hide-scrollbars', '--default-background-color=00000000',
    `--window-size=${w},${h}`, '--virtual-time-budget=4000', `--screenshot=${png}`, `file://${join(tmp, 'page.html')}`], { stdio: 'ignore', timeout: 60000 });
  if (!existsSync(png)) throw new Error(`no picture: ${png}`);
};
for (const [mod, [dark, light, main]] of Object.entries(MODS)) {
  if (only.length && !only.includes(mod)) continue;
  const draw = (file, colours, backing, bare) => shoot(`<body><button id="lang-toggle"></button><button id="theme-toggle"></button><script src="file://${root}/site.js"></script>
<script>const TURN = ${JSON.stringify(TURN)}; (${page})(${JSON.stringify(mod)}, ${JSON.stringify(colours)}, '${backing}', ${bare});</script>`, file, 1000, 1000);
  if (crystals) {
    mkdirSync(join(crystals, mod), { recursive: true });
    draw(join(crystals, mod, `${mod}-crystal.png`), dark, '99', true);
    draw(join(crystals, mod, `${mod}-crystal-light.png`), light, '66', true);
    console.log(mod);
    continue;
  }
  for (const [file, colours, backing] of [[`${mod}${main ? '-dark' : ''}.png`, dark, '99'], [`${mod}-light.png`, light, '66'], ...(main ? [[`${mod}.png`, main]] : [])]) {
    draw(join(here, file), colours, backing, false);
  }
  const img = (file, top) => `<img src="file://${join(here, file)}" width="160" height="160" style="position:absolute;left:0;top:${top}px">`;
  const tile = join(tmp, `${mod}-tile.png`);
  shoot(`<body style="margin:0">${img(`${mod}-light.png`, 0)}${img(`${mod}${main ? '-dark' : ''}.png`, 176)}`, tile, 500, 336);
  execFileSync('cwebp', ['-quiet', '-q', '90', '-crop', '0', '0', '160', '336', tile, '-o', join(here, `${mod}-tile.webp`)]);
  const docs = join(root, 'docs', mod, 'docs/assets/logo.png');
  if (existsSync(docs)) execFileSync('sips', ['-z', '160', '160', join(here, `${mod}.png`), '--out', docs], { stdio: 'ignore' });
  console.log(mod);
}
rmSync(tmp, { recursive: true, force: true });
