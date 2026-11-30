// Couvertures et cartes finales des micro-vidéos (1080×1920) -> brand/out/videos/*.png
// Usage: node brand/build-video.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const dir = path.dirname(fileURLToPath(import.meta.url));
const cfg = JSON.parse(readFileSync(path.join(dir, 'videos.json'), 'utf8'));
const cal = JSON.parse(readFileSync(path.join(dir, 'calendar.json'), 'utf8'));
mkdirSync(path.join(dir, 'out', 'videos'), { recursive: true });
mkdirSync(path.join(dir, 'html'), { recursive: true });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const title = s => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');
const wrap = b => `<!doctype html><html lang="es"><head><meta charset="utf-8"><link rel="stylesheet" href="../brand.css"></head><body>${b}</body></html>`;
const motif = m => `<div class="motif ${m}"><i></i><i></i><i></i></div>`;
const COL = ['#0a7cff', '#f0189b', '#ff8a00', '#10b45a', '#7a4dff'];
// guirlande de Noël discrète : ampoules aux couleurs du logo sur une courbe
function lights() {
  const pts = Array.from({ length: 13 }, (_, i) => { const x = 40 + i * 83, y = 70 + 46 * Math.sin(i * 0.9) + (i % 2) * 18; return [x, y, COL[i % 5]]; });
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1] - 14}`).join(' ');
  return `<svg class="lights" viewBox="0 0 1080 260"><path d="M0,40 Q540,110 1080,40" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="4"/>${pts.map(([x, y, c]) => `<line x1="${x}" y1="${y - 38}" x2="${x}" y2="${y - 14}" stroke="rgba(255,255,255,.55)" stroke-width="4"/><ellipse cx="${x}" cy="${y}" rx="15" ry="22" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="30" ry="38" fill="${c}" opacity=".25"/>`).join('')}</svg>`;
}
const cover = c => wrap(`<div class="post reel t-${c.theme} ${c.color ? 'c-' + c.color : ''}">
  ${motif(c.motif || 'a')}${c.lights ? lights() : ''}
  <div class="top"><div class="brand"><img src="../assets/kn-logo.png" alt=""><b>Digital</b></div><div class="tag">${esc(c.week)}</div></div>
  <div class="main"><h1>${title(c.title)}</h1><p class="sub">${esc(c.sub)}</p></div>
  <div class="foot"><div class="site">${esc(cal.site)}</div></div></div>`);
const end = c => wrap(`<div class="post reel end t-color c-${c.color}">
  ${motif('c')}${c.lights ? lights() : ''}
  <div class="main"><img class="logo-big" src="../assets/kn-logo.png" alt=""><h1>${title(c.title)}</h1><p class="sub">${esc(c.sub)}</p><div class="cta">${esc(c.cta)}</div></div>
  <div class="foot"><div><div class="loc">Consultoría IA · Alicante</div><div class="site">${esc(cal.site)}</div></div><div>${esc(cal.handle)}</div></div></div>`);
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
for (const [list, fn, pre] of [[cfg.covers, cover, 'portada'], [cfg.end, end, '']]) {
  for (const c of list) {
    const f = path.join(dir, 'html', `video-${c.id}.html`); writeFileSync(f, fn(c));
    const pg = await ctx.newPage(); await pg.goto(pathToFileURL(f).href); await pg.evaluate(() => document.fonts.ready);
    await pg.locator('.post').screenshot({ path: path.join(dir, 'out', 'videos', `${pre ? pre + '-' : ''}${c.id}.png`) });
    const over = await pg.evaluate(() => { const m = document.querySelector('.main'), f = document.querySelector('.foot'); return m.getBoundingClientRect().bottom > f.getBoundingClientRect().top + 2; });
    if (over) console.warn('⚠ débordement:', c.id);
    await pg.close();
  }
}
await browser.close(); console.log('OK vidéos');
