// Génère les visuels Instagram (PNG 1080×1350) + CALENDRIER.md depuis brand/calendar.json
// Usage: node brand/build.mjs   (nécessite playwright, déjà installé dans l'environnement)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const dir = path.dirname(fileURLToPath(import.meta.url));
const cal = JSON.parse(readFileSync(path.join(dir, 'calendar.json'), 'utf8'));
const lib = JSON.parse(readFileSync(path.join(dir, 'segments.json'), 'utf8')).segments;
// Une entrée {segment, scene, idea} hérite du thème photo, de la photo et des textes du segment (les champs explicites priment)
cal.posts = cal.posts.map(p => {
  if (!p.segment) return p;
  const s = lib[p.segment], sc = s.scenes[p.scene], idea = s.ideas[p.idea ?? sc.idea];
  const q = { theme: 'photo', photo: sc.file, ...idea, ...p };
  if (!q.size) { const n = q.title.replace(/\*/g, '').length; q.size = n <= 24 ? 138 : n <= 34 ? 112 : 96; }
  return q;
});
mkdirSync(path.join(dir, 'out'), { recursive: true });
mkdirSync(path.join(dir, 'html'), { recursive: true });

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const title = s => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');

function items(p) {
  const it = p.items || [];
  switch (p.layout) {
    case 'steps':
      return `<div class="steps">${it.map(([h, d], i) =>
        `<div class="step${d ? '' : ' nodesc'}"><div class="num">${i + 1}</div><div><h3>${esc(h)}</h3>${d ? `<p>${esc(d)}</p>` : ''}</div></div>`).join('')}</div>`;
    case 'flow':
      return `<div class="flow">${it.map((t, i) => (i ? '<u>→</u>' : '') + `<span>${esc(t)}</span>`).join('')}</div>`;
    case 'bubbles':
      return `<div class="bubbles">${it.map(t => `<div class="bubble">${esc(t)}</div>`).join('')}</div>`;
    case 'checks':
      return `<div class="checks">${it.map(t => `<span>${esc(t)}</span>`).join('')}</div>`;
    default: return '';
  }
}

function page(p) {
  const cls = [`post`, `t-${p.theme}`, p.color ? `c-${p.color}` : '', p.accent ? `a-${p.accent}` : ''].join(' ');
  const logo = '../assets/kn-logo.png';
  const style = p.theme === 'photo' ? ` style="--photo:url('photos/${p.photo}')"` : '';
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><link rel="stylesheet" href="../brand.css"></head><body>
<div class="${cls}"${style}>
  ${p.theme === 'photo' ? '' : `<div class="motif ${p.motif || 'a'}"><i></i><i></i><i></i></div>`}
  <div class="top"><div class="brand"><img src="${logo}" alt=""><b>Digital</b></div><div class="tag">${esc(p.pillar)}</div></div>
  <div class="main">
    <h1 ${p.size ? `style="--size:${p.size}px"` : ''}>${title(p.title)}</h1>
    ${p.sub ? `<p class="sub">${esc(p.sub)}</p>` : ''}
    ${items(p)}
    ${p.cta ? `<div class="cta">${esc(p.cta)}</div>` : ''}
  </div>
  <div class="foot"><div><div class="loc">Consultoría IA · Alicante</div><div class="site">${esc(cal.site)}</div></div><div>${esc(cal.handle)}</div></div>
</div></body></html>`;
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
const days = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
let md = `# Calendario editorial · KN Digital (generado por \`brand/build.mjs\`)\n\n1 publicación cada 2 días · formato 1080×1350 (4:5). Horas = sugerencia a validar con tus estadísticas de Instagram.\n\n`;
for (const p of cal.posts) {
  if (p.theme === 'photo' && !existsSync(path.join(dir, 'photos', p.photo))) { console.warn('⏭  photo manquante, post ignoré:', p.id, '→ brand/photos/' + p.photo); md += `## ${p.date} · ${p.time} · ${p.pillar} (⏳ photo à ajouter : \`brand/photos/${p.photo}\`)\n\n**Légende :**\n\n${p.caption}\n\n${cal.hashtags}\n\n---\n\n`; continue; }
  const f = path.join(dir, 'html', `${p.date}-${p.id}.html`);
  writeFileSync(f, page(p));
  const pg = await ctx.newPage();
  await pg.goto(pathToFileURL(f).href);
  await pg.evaluate(() => document.fonts.ready);
  await pg.locator('.post').screenshot({ path: path.join(dir, 'out', `${p.date}-${p.id}.png`) });
  // contrôle débordement : le contenu ne doit pas dépasser le cadre
  const over = await pg.evaluate(() => { const m = document.querySelector('.main'), f = document.querySelector('.foot'); return m.scrollHeight > m.clientHeight + 2 || (f.offsetParent && m.getBoundingClientRect().bottom > f.getBoundingClientRect().top + 2); });
  if (over) console.warn('⚠ débordement probable:', p.id);
  await pg.close();
  const d = new Date(p.date + 'T12:00:00');
  md += `## ${days[d.getDay()]} ${p.date} · ${p.time} · ${p.pillar}\n![](out/${p.date}-${p.id}.png)\n\n**Visuel :** \`brand/out/${p.date}-${p.id}.png\`\n\n**Légende :**\n\n${p.caption}\n\n${cal.hashtags}\n\n---\n\n`;
}
writeFileSync(path.join(dir, 'CALENDARIO.md'), md);
await browser.close();
console.log('OK', cal.posts.length, 'visuels');
