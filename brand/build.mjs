// Génère les visuels Instagram (PNG 1080×1350), CALENDARIO.md et ROTACION.md depuis brand/calendar.json
// Usage: node brand/build.mjs   (nécessite playwright, déjà installé dans l'environnement)
// Formats : texto (visuel unique), personalizado (thème photo, via segments.json), carrusel (champ "slides")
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
const format = p => (p.slides ? 'carrusel' : p.theme === 'photo' ? 'personalizado' : 'texto');
mkdirSync(path.join(dir, 'out'), { recursive: true });
mkdirSync(path.join(dir, 'html'), { recursive: true });

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const title = s => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');
const logo = '../assets/kn-logo.png';
const NUMCOL = ['blue', 'pink', 'orange', 'green', 'purple'];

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

const wrap = body => `<!doctype html><html lang="es"><head><meta charset="utf-8"><link rel="stylesheet" href="../brand.css"></head><body>${body}</body></html>`;

function page(p) {
  const cls = [`post`, `t-${p.theme}`, p.color ? `c-${p.color}` : '', p.accent ? `a-${p.accent}` : ''].join(' ');
  const style = p.theme === 'photo' ? ` style="--photo:url('photos/${p.photo}')"` : '';
  return wrap(`<div class="${cls}"${style}>
  ${p.theme === 'photo' ? '' : `<div class="motif ${p.motif || 'a'}"><i></i><i></i><i></i></div>`}
  <div class="top"><div class="brand"><img src="${logo}" alt=""><b>Digital</b></div><div class="tag">${esc(p.pillar)}</div></div>
  <div class="main">
    <h1 ${p.size ? `style="--size:${p.size}px"` : ''}>${title(p.title)}</h1>
    ${p.sub ? `<p class="sub">${esc(p.sub)}</p>` : ''}
    ${items(p)}
    ${p.cta ? `<div class="cta">${esc(p.cta)}</div>` : ''}
  </div>
  <div class="foot"><div><div class="loc">Consultoría IA · Alicante</div><div class="site">${esc(cal.site)}</div></div><div>${esc(cal.handle)}</div></div>
</div>`);
}

// ---------- Carrousel : portada + diapositivas numeradas + cierre con CTA ----------
function slidePages(p) {
  const recap = p.recap !== false;
  const n = p.slides.length + 2 + (recap ? 1 : 0); // portada + lecciones + (resumen) + cierre
  const counter = i => `<div class="tag">${String(i).padStart(2, '0')}/${String(n).padStart(2, '0')}</div>`;
  const top = i => `<div class="top"><div class="brand"><img src="${logo}" alt=""><b>Digital</b></div>${counter(i)}</div>`;
  const motif = m => `<div class="motif ${m}"><i></i><i></i><i></i></div>`;
  const swipe = `<div class="foot"><div class="site">${esc(cal.site)}</div><div class="swipe">Desliza <b>→</b></div></div>`;
  const cover = wrap(`<div class="post t-${p.theme || 'dark'} ${p.color ? 'c-' + p.color : ''} cv">
  ${motif(p.motif || 'a')}${top(1)}
  <div class="main"><div class="tag kicker">${esc(p.pillar)}</div><h1 ${p.size ? `style="--size:${p.size}px"` : ''}>${title(p.title)}</h1>${p.sub ? `<p class="sub">${esc(p.sub)}</p>` : ''}</div>
  ${swipe}</div>`);
  // Cada diapositiva = mini-lección: idea (text) + ejemplo concreto + cómo empezar (tip)
  const steps = p.slides.map((s, i) => wrap(`<div class="post t-cream sl c-${NUMCOL[i % 5]}">
  ${motif(['b', 'c', 'a'][i % 3])}${top(i + 2)}
  <div class="main">
    <div class="lhead"><div class="lnum">${String(i + 1).padStart(2, '0')}</div><h2>${title(s.title)}</h2></div>
    <p class="body">${esc(s.text)}</p>
    ${s.example ? `<div class="ex"><b>Ejemplo</b><p>${esc(s.example)}</p></div>` : ''}
    ${s.tip ? `<div class="tip"><b>Cómo empezar</b><p>${esc(s.tip)}</p></div>` : ''}
  </div>
  ${swipe}</div>`));
  const rec = recap ? [wrap(`<div class="post t-dark sl rc">
  ${motif('a')}${top(p.slides.length + 2)}
  <div class="main"><h1 style="--size:104px">${title(p.recapTitle || 'Lo que *te llevas*')}</h1>
    <ol class="recap">${p.slides.map((s, i) => `<li><i>${i + 1}</i><span>${esc(s.title.replace(/\*/g, ''))}</span></li>`).join('')}</ol>
    <p class="sub">Guarda este carrusel para consultarlo cuando lo necesites.</p></div>
  ${swipe}</div>`)] : [];
  const end = wrap(`<div class="post t-color c-${p.endColor || 'blue'} cv end">
  ${motif('c')}${top(n)}
  <div class="main"><h1 style="--size:112px">${title(p.endTitle || 'Cuéntanos *tu caso*')}</h1><p class="sub">${esc(p.endSub || 'Reserva tu llamada gratuita y te decimos, sin rodeos, qué puedes automatizar ya.')}</p><div class="cta">${esc(p.cta || 'Reserva tu llamada gratuita')}</div></div>
  <div class="foot"><div><div class="loc">Consultoría IA · Alicante</div><div class="site">${esc(cal.site)}</div></div><div>${esc(cal.handle)}</div></div></div>`);
  return [cover, ...steps, ...rec, end];
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
async function shoot(htmlFile, html, pngFile, id) {
  writeFileSync(htmlFile, html);
  const pg = await ctx.newPage();
  await pg.goto(pathToFileURL(htmlFile).href);
  await pg.evaluate(() => document.fonts.ready);
  await pg.locator('.post').screenshot({ path: pngFile });
  // contrôle débordement : le contenu ne doit pas dépasser le cadre
  const over = await pg.evaluate(() => { const m = document.querySelector('.main'), f = document.querySelector('.foot'); return m.scrollHeight > m.clientHeight + 2 || (f && f.offsetParent && m.getBoundingClientRect().bottom > f.getBoundingClientRect().top + 2); });
  if (over) console.warn('⚠ débordement probable:', id, path.basename(pngFile));
  await pg.close();
}

const days = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const stem = p => (p.date ? `${p.date}-${p.id}` : p.id);
const built = {}; // id -> fichiers PNG (relatifs à brand/)
let md = `# Calendario editorial · KN Digital (generado por \`brand/build.mjs\`)\n\nFormato 1080×1350 (4:5). Horas = sugerencia a validar con tus estadísticas de Instagram. Orden de publicación sugerido (carrusel · texto · personalizado): ver \`ROTACION.md\`.\n\n`;
for (const p of cal.posts) {
  const fmt = format(p);
  const head = `${p.date ? days[new Date(p.date + 'T12:00:00').getDay()] + ' ' + p.date + ' · ' + (p.time || '') + ' · ' : ''}${fmt.toUpperCase()} · ${p.pillar} · \`${p.id}\``;
  const cap = `**Leyenda:**\n\n${p.caption}\n\n${cal.hashtags}\n\n---\n\n`;
  if (p.theme === 'photo' && !existsSync(path.join(dir, 'photos', p.photo))) {
    console.warn('⏭  photo manquante, post ignoré:', p.id, '→ brand/photos/' + p.photo);
    built[p.id] = null; md += `## ${head} (⏳ foto pendiente: \`brand/photos/${p.photo}\`)\n\n${cap}`; continue;
  }
  if (p.slides) {
    mkdirSync(path.join(dir, 'out', stem(p)), { recursive: true });
    const pages = slidePages(p);
    const files = [];
    for (let i = 0; i < pages.length; i++) {
      const nn = String(i + 1).padStart(2, '0');
      await shoot(path.join(dir, 'html', `${stem(p)}-${nn}.html`), pages[i], path.join(dir, 'out', stem(p), `${nn}.png`), p.id);
      files.push(`out/${stem(p)}/${nn}.png`);
    }
    built[p.id] = files;
    md += `## ${head}\n${files.map(f => `![](${f})`).join(' ')}\n\n**Diapositivas:** \`brand/out/${stem(p)}/01.png … ${String(pages.length).padStart(2, '0')}.png\` (publicar en este orden)\n\n${cap}`;
    continue;
  }
  await shoot(path.join(dir, 'html', `${stem(p)}.html`), page(p), path.join(dir, 'out', `${stem(p)}.png`), p.id);
  built[p.id] = [`out/${stem(p)}.png`];
  md += `## ${head}\n![](out/${stem(p)}.png)\n\n**Visual:** \`brand/out/${stem(p)}.png\`\n\n${cap}`;
}
writeFileSync(path.join(dir, 'CALENDARIO.md'), md);

// ---------- Rotation carrousel · texte · personnalisé ----------
const rot = cal.rotation;
if (rot) {
  const pattern = rot.pattern, queues = Object.fromEntries(pattern.map(f => [f, cal.posts.filter(p => format(p) === f && !p.seasonal)])), fixed = cal.posts.filter(p => p.seasonal);
  let r = `# Rotación de publicaciones (generada por \`brand/build.mjs\`)\n\nUna publicación cada ${rot.everyDays} días, rotando **${pattern.join(' → ')}**, desde ${rot.start}. Cambia \`rotation\` en \`calendar.json\` para ajustar el inicio o el orden. Cada formato consume sus contenidos por orden; si un formato se agota, la rotación sigue con los demás.\n\n| Fecha | Formato | Contenido | Archivos |\n|---|---|---|---|\n`;
  const d = new Date(rot.start + 'T12:00:00');
  for (let i = 0, k = 0; k < cal.posts.length - fixed.length && i < 400; i++) {
    const f = pattern[i % pattern.length]; const p = queues[f].shift(); if (!p) { if (pattern.every(x => !queues[x].length)) break; continue; }
    const iso = d.toISOString().slice(0, 10);
    const files = built[p.id];
    r += `| ${days[d.getDay()]} ${iso} | ${f} | ${p.title.replace(/\*/g, '')} (\`${p.id}\`) | ${files ? (files.length > 1 ? `\`brand/out/${stem(p)}/\` (${files.length} diapositivas)` : `\`brand/${files[0]}\``) : '⏳ falta la foto'} |\n`;
    d.setDate(d.getDate() + rot.everyDays); k++;
  }
  r += `\n## Publicaciones de temporada (fecha fija, fuera de la rotación)\n\n| Fecha | Formato | Contenido | Archivos |\n|---|---|---|---|\n`;
  for (const p of fixed.sort((a, b) => a.date.localeCompare(b.date))) { const files = built[p.id]; r += `| ${p.date} | ${format(p)} | ${p.title.replace(/\*/g, '')} (\`${p.id}\`) | ${files ? `\`brand/${files[0]}\`` : '⏳ falta la foto'} |\n`; }
  writeFileSync(path.join(dir, 'ROTACION.md'), r);
}
await browser.close();
console.log('OK', cal.posts.length, 'publicaciones');
