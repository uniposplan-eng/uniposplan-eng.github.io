// Plan scanné (PDF au format fax) ouvert dans la version web : l'image doit se voir, pas une page blanche.
//   node essai-scanne.mjs        site de ce PC (serveur local)
//   SITE=https://uniposplan-eng.github.io node essai-scanne.mjs
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ici = path.dirname(fileURLToPath(import.meta.url));
const logiciel = path.join(ici, '..', 'logiciel');
const importer = (f) => import(pathToFileURL(f).href);
const { chromium, webkit } = createRequire(path.join(logiciel, 'package.json'))('playwright');
const { partFoncee, pdfFax } = await importer(path.join(logiciel, 'outils', 'pdf-fax.mjs'));
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.svg': 'image/svg+xml' };
const serveur = process.env.SITE ? null : http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ici, p);
  if (!f.startsWith(ici) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.writeHead(404).end();
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] ?? 'application/octet-stream' });
  fs.createReadStream(f).pipe(r);
}).listen(8771);
const BASE = process.env.SITE?.replace(/\/$/, '') ?? 'http://localhost:8771';
const fax = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'unipos-fax-')), 'fax.pdf');
fs.writeFileSync(fax, pdfFax());
let echecs = 0;
await Promise.all(Object.entries({ chromium, webkit }).map(async ([nom, moteur]) => {
  const nav = await moteur.launch();
  try {
    const page = await nav.newPage({ viewport: { width: 1500, height: 950 } });
    await page.addInitScript(() => delete window.showOpenFilePicker);
    await page.goto(`${BASE}/app/`, { waitUntil: 'load' });
    await page.locator('nav.proprietes-rail, .onglets').first().waitFor({ timeout: 60_000 });
    await page.keyboard.press('Control+3');
    await page.locator('nav.proprietes-rail button').first().click();
    const champ = page.locator('input[type=file][accept*="dxf"]');
    await champ.waitFor({ state: 'attached', timeout: 20_000 });
    await champ.setInputFiles(fax);
    const premiere = page.locator('.import-page').first();
    const image = page.locator('.import-zone image');
    await premiere.or(image).first().waitFor({ timeout: 40_000 });
    if (await premiere.count()) await Promise.race([premiere.click().catch(() => {}), image.waitFor({ timeout: 40_000 })]);
    await image.waitFor({ timeout: 40_000 });
    const fonce = await image.evaluate(partFoncee);
    const ok = Math.abs(fonce - 0.5) < 0.02;
    if (!ok) echecs++;
    console.log(`${ok ? 'BON  ' : 'ÉCHEC'} ${nom} : plan scanné, ${(fonce * 100).toFixed(1)} % de points foncés (50 attendus)`);
  } catch (e) {
    echecs++;
    console.log(`ÉCHEC ${nom} : ${String(e.message).split('\n')[0]}`);
  }
  await nav.close();
}));
serveur?.close();
process.exit(echecs ? 1 : 0);
