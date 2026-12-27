// Essai du site et de la version web, dans Chromium, Safari (WebKit), Firefox, et les vrais Chrome
// et Brave (copies d'essai sans installation dans C:/navigateurs-essai, hors d’AppData : Claude y écrit dans un coin isolé où Windows ne trouve plus leurs fichiers), en taille PC,
// téléphone et tablette. Le site est servi comme sur GitHub Pages (racine = ce dossier).
//   node essai.mjs              (tout)
//   node essai.mjs webkit       (un seul : chromium, webkit, firefox, chrome, brave)
//   SITE=https://uniposplan-eng.github.io node essai.mjs   (le site en ligne, après publication)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit, firefox, devices } from '../logiciel/node_modules/playwright/index.mjs';

const ici = path.dirname(fileURLToPath(import.meta.url));
const exemple = path.join(ici, '..', 'logiciel', 'src', 'guides', 'exemples', 'maison-dupont.unipos');
const brouillon = path.join(ici, '..', 'essais', 'essai-site');
fs.mkdirSync(brouillon, { recursive: true });
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8', '.ttf': 'font/ttf', '.wasm': 'application/wasm',
};
// Site en ligne (SITE=…) : pas de serveur local.
const EN_LIGNE = process.env.SITE?.replace(/\/$/, '');
const serveur = EN_LIGNE ? null : http
  .createServer((q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ici, p);
    if (!f.startsWith(ici) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
      r.writeHead(404);
      return r.end();
    }
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] ?? 'application/octet-stream' });
    fs.createReadStream(f).pipe(r);
  })
  .listen(8770);
const BASE = EN_LIGNE ?? 'http://localhost:8770';

const copies = 'C:/navigateurs-essai';
const moteurs = {
  chromium: () => chromium.launch(),
  webkit: () => webkit.launch(),
  firefox: () => firefox.launch({ executablePath: path.join(copies, 'firefox', 'firefox.exe') }),
  chrome: () => chromium.launch({ executablePath: path.join(copies, 'chrome', 'chrome-win64', 'chrome.exe') }),
  brave: () => chromium.launch({ executablePath: path.join(copies, 'brave', 'brave.exe') }),
};
const choisis = process.argv[2] ? process.argv.slice(2) : ['chromium', 'webkit'];
// Firefox ne connaît pas le réglage « isMobile » des appareils : on le retire (taille et toucher gardés).
const appareil = (nom, nomMoteur) => {
  const d = { ...devices[nom] };
  if (nomMoteur === 'firefox') delete d.isMobile;
  return d;
};
const resultats = [];
const noter = (bon, quoi, detail = '') => {
  resultats.push({ bon, quoi, detail });
  console.log(`${bon ? 'BON ' : 'FAUX'}  ${quoi}${detail ? ' : ' + detail : ''}`);
};
const limite = (p, ms, quoi) => Promise.race([p, new Promise((_, n) => setTimeout(() => n(new Error(`trop long (${quoi})`)), ms))]);

async function etape(quoi, f) {
  try {
    const d = await limite(f(), 90000, quoi);
    noter(d !== false, quoi, typeof d === 'string' ? d : '');
  } catch (e) {
    noter(false, quoi, String(e.message ?? e).split('\n')[0]);
  }
}

for (const nomMoteur of choisis) {
  const nav = await moteurs[nomMoteur]();
  const tailles = {
    PC: { viewport: { width: 1440, height: 900 } },
    iPhone: appareil('iPhone 14 landscape', nomMoteur),
    iPad: appareil('iPad (gen 7)', nomMoteur),
  };
  for (const [nomTaille, reglage] of Object.entries(tailles)) {
    const ou = `${nomMoteur} ${nomTaille}`;
    // Chromium ne doit pas prendre les fenêtres de fichiers natives (pas pilotables) : comme Safari,
    // il passe alors par le champ de fichier et le téléchargement.
    const ctx = await nav.newContext({ ...reglage, acceptDownloads: true, serviceWorkers: 'allow' });
    await ctx.addInitScript(() => {
      delete window.showOpenFilePicker;
      delete window.showSaveFilePicker;
    });
    const page = await ctx.newPage();
    const erreurs = [];
    const manquants = [];
    page.on('pageerror', (e) => erreurs.push(e.message.split('\n')[0]));
    page.on('response', (x) => x.status() >= 400 && manquants.push(`${x.status()} ${x.url().replace(BASE, '')}`));
    page.on('dialog', (d) => d.accept().catch(() => {}));

    // 1. Le site, en trois langues.
    await etape(`${ou} : site FR, NL, DE`, async () => {
      const pb = [];
      for (const l of ['', 'nl/', 'de/']) {
        await page.goto(`${BASE}/${l}`, { waitUntil: 'load' });
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(500);
        const r = await page.evaluate(() => ({
          large: document.documentElement.scrollWidth > window.innerWidth + 1,
          cassees: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length,
          liens: [...document.querySelectorAll('a[href*="releases/download"]')].length,
          videos: document.querySelector('a[href*="youtube.com/playlist"]')?.href.split('list=')[1],
          ancienne: document.querySelector('#mise-a-jour')?.textContent ?? '',
          multi: /multifil|meerdradig|mehrpolig|allpolig/i.test(document.body.innerText),
        }));
        const [liste, phrase] = { '': ['PLLzpfwAM869Q', 'par-dessus l’ancienne'], 'nl/': ['PLMwxCWV04z3M', 'over de oude'], 'de/': ['PLBJsdASdB4Go', 'über die alte'] }[l];
        if (r.videos !== liste) pb.push(`/${l} liste de vidéos ${r.videos}`);
        if (!r.ancienne.includes(phrase)) pb.push(`/${l} phrase sur l’ancienne version absente`);
        if (r.multi) pb.push(`/${l} parle du multifilaire`);
        if (r.large) pb.push(`/${l} déborde`);
        if (r.cassees) pb.push(`/${l} ${r.cassees} images cassées`);
        if (r.liens < 4) pb.push(`/${l} ${r.liens} liens de téléchargement`);
      }
      return pb.length ? (noter(false, `${ou} : site`, pb.join(', ')), false) : '3 pages, rien ne déborde, images et liens présents';
    });

    // 2. La version web démarre.
    await etape(`${ou} : version web démarre`, async () => {
      await page.goto(`${BASE}/app/`, { waitUntil: 'load' });
      await page.getByRole('button', { name: 'Document', exact: true }).first().waitFor({ timeout: 30000 });
      // Huit onglets, jamais le multifilaire (à l'essai chez l'auteur seulement).
      const onglets = (await page.locator('.onglets-liste button').allTextContents()).map((t) => t.trim());
      if (onglets.length !== 8 || onglets.some((t) => /multi/i.test(t))) throw new Error(`onglets : ${onglets.join(', ')}`);
      return `${onglets.length} onglets, pas de multifilaire`;
    });

    // 2 bis. Première ouverture légère : l'IA et le RGIE ne sont pas chargés d'office. Puis une question au RGIE.
    if (nomTaille === 'PC')
      await etape(`${ou} : première ouverture légère, puis question au RGIE`, async () => {
        const gardes = await page.evaluate(async () => {
          await navigator.serviceWorker.ready;
          const noms = [];
          for (const k of await caches.keys()) for (const q of await (await caches.open(k)).keys()) noms.push(new URL(q.url).pathname);
          return noms;
        });
        const lourds = gardes.filter((f) => /\/app\/(ia|rgie|guide)\//.test(f));
        if (!gardes.length || lourds.length) throw new Error(`${gardes.length} fichiers gardés, en trop : ${lourds.slice(0, 3).join(', ')}`);
        await page.getByRole('button', { name: 'RGIE', exact: true }).first().click();
        const champ = page.locator('.rgie-question input');
        await champ.waitFor({ timeout: 20000 });
        await champ.fill('Combien de prises maximum par circuit ?');
        await page.locator('.rgie-question button[type=submit]').click();
        await page.locator('.rgie-reponse-phrase, .rgie-citation').first().waitFor({ timeout: 60000 });
        return `${gardes.length} fichiers gardés ; réponse : ${(await page.locator('.rgie-reponse-phrase').allTextContents()).join(' ').slice(0, 90)}`;
      });

    // 3. Ouvrir un dossier (champ de fichier, comme sur iPhone).
    await etape(`${ou} : ouvrir un dossier .unipos`, async () => {
      await page.getByRole('button', { name: 'Document', exact: true }).first().click();
      const [choix] = await Promise.all([page.waitForEvent('filechooser', { timeout: 20000 }), page.getByRole('button', { name: /^Ouvrir/ }).first().click()]);
      await choix.setFiles(exemple);
      await page.waitForTimeout(1500);
      await page.getByRole('button', { name: 'Schéma unifilaire', exact: true }).first().click();
      await page.waitForTimeout(1000);
      const n = await page.locator('.symbole-schema').count();
      if (n < 20) throw new Error(`seulement ${n} symboles dans le schéma`);
      return `${n} symboles dans le schéma`;
    });

    // 4. Le plan.
    await etape(`${ou} : plan de position`, async () => {
      await page.getByRole('button', { name: 'Plan de position', exact: true }).first().click();
      await page.waitForTimeout(1200);
      const n = await page.evaluate(() => document.querySelectorAll('svg *').length);
      if (n < 300) throw new Error(`seulement ${n} traits dessinés`);
      return `${n} éléments dessinés`;
    });

    // 5. Enregistrer : le navigateur télécharge le dossier.
    await etape(`${ou} : enregistrer (téléchargement)`, async () => {
      await page.getByRole('button', { name: 'Document', exact: true }).first().click();
      const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.getByRole('button', { name: /^Enregistrer$/ }).first().click()]);
      const f = path.join(brouillon, `${nomMoteur}-${nomTaille}.unipos`);
      await dl.saveAs(f);
      const doc = JSON.parse(fs.readFileSync(f, 'utf8'));
      if (!doc || typeof doc !== 'object') throw new Error('fichier illisible');
      return `${dl.suggestedFilename()} (${fs.statSync(f).size} octets, lisible)`;
    });

    // 6. Le PDF.
    await etape(`${ou} : créer le PDF`, async () => {
      await page.getByRole('button', { name: 'Imprimer', exact: true }).first().click();
      await page.waitForTimeout(1500);
      const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 80000 }), page.getByRole('button', { name: 'Créer le PDF' }).first().click()]);
      const f = path.join(brouillon, `${nomMoteur}-${nomTaille}.pdf`);
      await dl.saveAs(f);
      const debut = fs.readFileSync(f).subarray(0, 5).toString();
      if (debut !== '%PDF-') throw new Error('pas un PDF');
      return `${Math.round(fs.statSync(f).size / 1024)} Ko`;
    });

    // 7. Sans Internet (service worker), seulement sur PC pour chaque moteur.
    if (nomTaille === 'PC') {
      await etape(`${ou} : s'ouvre sans Internet`, async () => {
        await page.goto(`${BASE}/app/`, { waitUntil: 'load' });
        const pret = await page.evaluate(async () => {
          if (!('serviceWorker' in navigator)) return 'pas de service worker';
          await navigator.serviceWorker.ready;
          return 'prêt';
        });
        if (pret !== 'prêt') throw new Error(pret);
        await page.reload({ waitUntil: 'load' });
        await page.waitForTimeout(1500);
        // Vraie coupure : le serveur s'arrête (la simulation « hors ligne » de WebKit casse le service worker).
        // En ligne : coupure simulée (Chrome seulement, elle casse WebKit).
        if (!serveur && nomMoteur === 'webkit') return 'non essayé en ligne dans WebKit (coupure simulée impossible)';
        if (serveur) await new Promise((ok) => { serveur.close(ok); serveur.closeAllConnections(); });
        else await ctx.setOffline(true);
        try {
          await page.reload({ waitUntil: 'load' });
          await page.getByRole('button', { name: 'Document', exact: true }).first().waitFor({ timeout: 20000 });
          await page.getByRole('button', { name: 'Imprimer', exact: true }).first().click();
          await page.waitForTimeout(800);
        } finally {
          if (serveur) await new Promise((ok) => serveur.listen(8770, ok));
          else await ctx.setOffline(false);
        }
        return 'rechargée sans serveur, onglets et impression ouverts';
      });
    }
    if (erreurs.length) noter(false, `${ou} : erreurs de la page`, erreurs.slice(0, 3).join(' | '));
    const vrais = manquants.filter((m) => !/favicon/.test(m));
    if (vrais.length) noter(false, `${ou} : fichiers introuvables`, vrais.slice(0, 4).join(' | '));
    await ctx.close();
  }

  // iPhone tenu debout : le programme demande de le tourner (écran trop étroit, voulu).
  await etape(`${nomMoteur} : iPhone debout, message « tournez »`, async () => {
    const ctx = await nav.newContext(appareil('iPhone 14', nomMoteur));
    const page = await ctx.newPage();
    await page.goto(`${BASE}/app/`, { waitUntil: 'load' });
    await page.waitForTimeout(1500);
    const vu = await page.locator('.depliez').isVisible();
    await ctx.close();
    if (!vu) throw new Error('pas de message');
    return 'message affiché';
  });

  // Navigateur en anglais : la version web ouverte depuis la page NL ou DE démarre dans cette langue.
  for (const [l, mot] of [['nl', 'Eendraadschema'], ['de', 'Einlinienschema']]) {
    await etape(`${nomMoteur} : depuis la page ${l}, navigateur en anglais`, async () => {
      const ctx = await nav.newContext({ viewport: { width: 1280, height: 800 }, locale: 'en-US', serviceWorkers: 'block' });
      const page = await ctx.newPage();
      await page.goto(`${BASE}/${l}/`, { waitUntil: 'load' });
      await page.locator('.systeme a[href$="app/"]').first().click();
      await page.getByRole('button', { name: mot, exact: true }).first().waitFor({ timeout: 30000 });
      await ctx.close();
      return `onglet « ${mot} »`;
    });
  }

  // 8. Langues de la version web.
  for (const [l, mot] of [['nl', 'Eendraadschema'], ['de', 'Einlinienschema']]) {
    await etape(`${nomMoteur} : version web en ${l}`, async () => {
      const ctx = await nav.newContext({ viewport: { width: 1280, height: 800 } });
      await ctx.addInitScript((l) => localStorage.setItem('unipos-plan.langue', l), l);
      const page = await ctx.newPage();
      await page.goto(`${BASE}/app/`, { waitUntil: 'load' });
      await page.getByRole('button', { name: mot, exact: true }).first().waitFor({ timeout: 30000 });
      await ctx.close();
      return `onglet « ${mot} »`;
    });
  }
  await nav.close();
}
serveur?.close();
const faux = resultats.filter((r) => !r.bon).length;
console.log(`\n${resultats.length - faux} bons sur ${resultats.length}`);
fs.writeFileSync(path.join(brouillon, 'resultat.json'), JSON.stringify(resultats, null, 2));
process.exit(faux ? 1 : 0);
