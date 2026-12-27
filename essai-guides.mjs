// Essai des pages d'explication (guides.mjs) et des trois accueils : liens et ancres qui existent, titres,
// langues, images, rien qui déborde sur téléphone, tablette et PC.
//   node essai-guides.mjs [chromium|webkit|firefox] [--images=dossier]
//   SITE=https://uniposplan-eng.github.io node essai-guides.mjs   (en ligne, après publication)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as pw from '../logiciel/node_modules/playwright/index.mjs';

const ici = path.dirname(fileURLToPath(import.meta.url));
const moteur = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? 'chromium';
const images = process.argv.find((a) => a.startsWith('--images='))?.slice(9);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
const EN_LIGNE = process.env.SITE?.replace(/\/$/, '');
let serveur;
let BASE = EN_LIGNE;
if (!EN_LIGNE) {
  serveur = http.createServer((q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ici, p);
    if (!f.startsWith(ici) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.writeHead(404).end();
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] ?? 'application/octet-stream' }).end(fs.readFileSync(f));
  });
  await new Promise((ok) => serveur.listen(0, ok));
  BASE = `http://localhost:${serveur.address().port}`;
}
const plan = await (await fetch(`${BASE}/sitemap.xml`)).text();
const pages = [...plan.matchAll(/<loc>https:\/\/uniposplan-eng\.github\.io(.*?)<\/loc>/g)].map((m) => m[1]);
const pb = [];
if (pages.length !== 15) pb.push(`${pages.length} pages dans le plan du site au lieu de 15`);
const nav = await pw[moteur].launch(moteur === 'firefox' ? { executablePath: 'C:/navigateurs-essai/firefox/firefox.exe' } : {});
const infos = {};
await Promise.all(
  [['telephone', 390, 844], ['tablette', 810, 1080], ['pc', 1440, 900]].map(async ([nom, width, height]) => {
    const page = await nav.newPage({ viewport: { width, height } });
    page.on('response', (x) => x.status() >= 400 && pb.push(`${nom} : ${x.status()} ${x.url()}`));
    page.on('pageerror', (e) => pb.push(`${nom} : ${e.message}`));
    for (const p of pages) {
      await page.goto(BASE + p, { waitUntil: 'load' });
      const i = await page.evaluate(() => ({
        langue: document.documentElement.lang,
        titre: document.title,
        description: document.querySelector('meta[name=description]').content,
        canonique: document.querySelector('link[rel=canonical]').href,
        h1: document.querySelectorAll('h1').length,
        autres: [...document.querySelectorAll('link[rel=alternate]')].map((a) => `${a.hreflang} ${a.href}`),
        liens: [...document.querySelectorAll('a')].map((a) => a.href),
        ancres: [...document.querySelectorAll('[id]')].map((e) => e.id),
        symboles: document.querySelectorAll('.symboles svg').length,
        vides: [...document.querySelectorAll('.symboles span')].filter((e) => !e.textContent.trim()).length,
        multi: /multifil|meerdra|mehrstrich|mehrpolig/i.test(document.body.innerText),
        reste: /\[\[|undefined|NaN/.test(document.body.innerHTML),
        deborde: document.documentElement.scrollWidth > window.innerWidth + 1,
        coupes: [...document.querySelectorAll('.guide h1, .guide h2, .guide li, .guide p, .guide cite, .guide .bouton')].filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1).length,
        cassees: [...document.images].filter((m) => m.loading !== 'lazy' && m.naturalWidth === 0).length,
      }));
      infos[p] = i;
      if (i.deborde || i.coupes) pb.push(`${nom} ${p} : déborde (${i.coupes})`);
      if (i.cassees) pb.push(`${nom} ${p} : ${i.cassees} images cassées`);
      if (images) await page.screenshot({ path: path.join(images, `${nom}${p.replace(/\//g, '_')}.png`), fullPage: true });
    }
  }),
);
await nav.close();
const EN_TETE = 'https://uniposplan-eng.github.io';
const vus = new Map();
for (const [p, i] of Object.entries(infos)) {
  const l = p.startsWith('/nl/') ? 'nl' : p.startsWith('/de/') ? 'de' : 'fr';
  if (i.langue !== l) pb.push(`${p} : langue ${i.langue}`);
  if (i.h1 !== 1) pb.push(`${p} : ${i.h1} grands titres`);
  if (i.titre.length > 70) pb.push(`${p} : titre de ${i.titre.length} lettres`);
  if (i.description.length > 165) pb.push(`${p} : description de ${i.description.length} lettres`);
  if (i.canonique !== EN_TETE + p) pb.push(`${p} : adresse officielle ${i.canonique}`);
  if (i.autres.length !== 4) pb.push(`${p} : ${i.autres.length} langues`);
  if (i.multi) pb.push(`${p} parle du multifilaire`);
  if (i.reste) pb.push(`${p} : reste de code dans le texte`);
  if (/symbol/.test(p) && (i.symboles !== 107 || i.vides)) pb.push(`${p} : ${i.symboles} symboles, ${i.vides} sans nom`);
  // Chaque langue citée renvoie bien vers cette page.
  for (const a of i.autres) {
    const cible = infos[a.split(' ')[1].replace(EN_TETE, '')];
    if (!cible) pb.push(`${p} : langue vers une page absente ${a}`);
    else if (!cible.autres.some((b) => b.endsWith(` ${EN_TETE}${p}`))) pb.push(`${p} : ${a} ne renvoie pas ici`);
  }
  for (const u of i.liens) vus.set(u, p);
}
let externes = 0;
await Promise.all(
  [...vus].map(async ([u, p]) => {
    const [adresse, ancre] = u.split('#');
    if (u.startsWith(BASE)) {
      const chemin = adresse.replace(BASE, '');
      if (ancre && !infos[chemin]?.ancres.includes(ancre)) pb.push(`${p} : ancre absente ${u}`);
      if (!infos[chemin]) {
        const r = await fetch(adresse);
        if (!r.ok) pb.push(`${p} : lien cassé ${u}`);
      }
    } else if (u.startsWith('https://youtu.be/')) {
      externes++;
      const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(u)}`);
      if (!r.ok) pb.push(`${p} : vidéo ${u} (${r.status})`);
      else console.log(`vidéo de ${p} : ${(await r.json()).title}`);
    }
  }),
);
serveur?.close();
console.log(pb.length ? `FAUX :\n${[...new Set(pb)].join('\n')}` : `BON : ${moteur}, ${pages.length} pages en 3 tailles, ${vus.size} liens (${externes} vidéos)`);
process.exit(pb.length ? 1 : 0);
