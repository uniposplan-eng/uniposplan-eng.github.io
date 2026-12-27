// Refait les six images du site (schéma et plan, en trois langues) à partir de la version web fabriquée
// (site\app, après construire-app.mjs) : ce que tout le monde voit, avec les exemples du programme.
//   node images.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ici = path.dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(path.join(ici, '..', 'logiciel', 'package.json'))('playwright');
const exemples = path.join(ici, '..', 'logiciel', 'src', 'guides', 'exemples');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.wasm': 'application/wasm' };
const serveur = http.createServer((q, r) => {
  const f = path.join(ici, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
  if (!f.startsWith(ici) || !fs.existsSync(f)) return r.writeHead(404).end();
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] ?? 'application/octet-stream' }).end(fs.readFileSync(f));
});
await new Promise((ok) => serveur.listen(8771, ok));
const nav = await chromium.launch();
const VUES = [
  ['schema', 'immeuble-lambert.unipos', { fr: 'Schéma unifilaire', nl: 'Eendraadschema', de: 'Einlinienschema' }],
  ['plan', 'maison-dupont-2.unipos', { fr: 'Plan de position', nl: 'Situatieschema', de: 'Lageplan' }],
];
await Promise.all(['fr', 'nl', 'de'].map(async (l) => {
  for (const [nom, fichier, onglet] of VUES) {
    const ctx = await nav.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
    await ctx.addInitScript((l) => {
      localStorage.setItem('unipos-plan.langue', l);
      delete window.showOpenFilePicker;
    }, l);
    const page = await ctx.newPage();
    await page.goto('http://localhost:8771/app/', { waitUntil: 'load' });
    await page.locator('.onglets-liste button').first().click();
    const [choix] = await Promise.all([page.waitForEvent('filechooser'), page.getByRole('button', { name: /^(Ouvrir|Openen|Öffnen)/ }).first().click()]);
    await choix.setFiles(path.join(exemples, l === 'fr' ? '' : l, fichier));
    await page.waitForTimeout(1500);
    await page.getByRole('button', { name: onglet[l], exact: true }).first().click();
    await page.waitForTimeout(1500);
    // Rien devant le dessin : message d'ouverture fermé, aperçu de la domotique replié.
    for (const b of ['.schema-flottant-domotique:not(.replie) header button', '.message button'])
      if (await page.locator(b).count()) await page.locator(b).first().click();
    await page.mouse.move(640, 715);
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ici, 'images', `${nom}-${l}.png`) });
    await ctx.close();
  }
}));
await nav.close();
serveur.close();
console.log('Six images refaites.');
