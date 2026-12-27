// Fabrique la version web de UniPos Plan dans site\app, à partir du programme tel quel
// (..\logiciel, sans aucun changement : c'est la même version que le programme installé).
// Ajoute seulement ce qu'il faut pour un site : fiche d'appli (écran d'accueil d'un iPhone, d'un
// iPad, d'Android) et un service worker qui garde le programme pour l'ouvrir sans Internet.
//   node construire-app.mjs
import { execSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ici = path.dirname(fileURLToPath(import.meta.url));
const logiciel = path.join(ici, '..', 'logiciel');
const app = path.join(ici, 'app');
const version = JSON.parse(fs.readFileSync(path.join(logiciel, 'package.json'), 'utf8')).version;

execSync(`npx vite build --base=./ --outDir "${app}" --emptyOutDir --logLevel error`, { cwd: logiciel, stdio: 'inherit' });

// Icônes pour l'écran d'accueil (Apple demande une image PNG).
fs.copyFileSync(path.join(logiciel, 'src-tauri', 'icons', 'icon.png'), path.join(app, 'icone-512.png'));
fs.copyFileSync(path.join(logiciel, 'src-tauri', 'icons', '128x128@2x.png'), path.join(app, 'icone-256.png'));

fs.writeFileSync(
  path.join(app, 'manifest.webmanifest'),
  JSON.stringify(
    {
      name: 'UniPos Plan',
      short_name: 'UniPos Plan',
      description: 'Schéma unifilaire et plan de position RGIE',
      start_url: './',
      scope: './',
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#172f73',
      icons: [
        { src: 'icone-256.png', sizes: '256x256', type: 'image/png' },
        { src: 'icone-512.png', sizes: '512x512', type: 'image/png' },
        { src: 'icone.svg', sizes: 'any', type: 'image/svg+xml' },
      ],
    },
    null,
    2,
  ),
);

// Fichiers gardés dès la première ouverture : tout sauf les images des guides, l'IA et les
// pages du RGIE (gardées quand on s'en sert, pour ne pas charger 200 Mo d'office sur un téléphone).
const A_LA_DEMANDE = ['guide', 'ia', 'rgie'];
const liste = [];
const parcourir = (d, rel = '') => {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    const r = rel ? `${rel}/${f}` : f;
    if (fs.statSync(p).isDirectory()) {
      if (!A_LA_DEMANDE.includes(r)) parcourir(p, r);
    } else if (r !== 'sw.js') liste.push(r);
  }
};
parcourir(app);
const empreinte = crypto.createHash('sha256');
for (const r of liste.sort()) empreinte.update(r).update(fs.readFileSync(path.join(app, r)));
const cache = `unipos-plan-${version}-${empreinte.digest('hex').slice(0, 10)}`;

fs.writeFileSync(
  path.join(app, 'sw.js'),
  `// Service worker de la version web de UniPos Plan (fabriqué par construire-app.mjs).
// Garde le programme pour l'ouvrir sans Internet. Une nouvelle version du site change le nom du
// cache : l'ancien est effacé, rien ne reste bloqué sur une vieille version.
const CACHE = ${JSON.stringify(cache)};
const FICHIERS = ${JSON.stringify(['./', ...liste.filter((r) => r !== 'index.html').map((r) => './' + r)])};
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k.startsWith('unipos-plan-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  // Page d'accueil : d'abord Internet (pour recevoir les nouvelles versions), sinon la copie gardée.
  if (q.mode === 'navigate') {
    e.respondWith(
      fetch(q)
        .then((r) => {
          const copie = r.clone();
          caches.open(CACHE).then((c) => c.put('./', copie));
          return r;
        })
        .catch(() => caches.match('./')),
    );
    return;
  }
  // Le reste : la copie gardée, sinon Internet (et on garde ce qui arrive, comme les images des guides).
  e.respondWith(
    caches.match(q).then(
      (garde) =>
        garde ||
        fetch(q).then((r) => {
          if (r.ok) {
            const copie = r.clone();
            caches.open(CACHE).then((c) => c.put(q, copie));
          }
          return r;
        }),
    ),
  );
});
`,
);

// Page de l'appli : fiche d'appli, icône d'Apple, et inscription du service worker.
const indexHtml = path.join(app, 'index.html');
let html = fs.readFileSync(indexHtml, 'utf8');
html = html.replace(
  '<title>UniPos Plan</title>',
  `<title>UniPos Plan</title>
    <link rel="manifest" href="./manifest.webmanifest" />
    <link rel="apple-touch-icon" href="./icone-256.png" />
    <meta name="theme-color" content="#172f73" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-title" content="UniPos Plan" />`,
);
html = html.replace(
  '</body>',
  `  <script>
      if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('./sw.js'); });
    </script>
  </body>`,
);
fs.writeFileSync(indexHtml, html);
console.log(`Version web ${version} fabriquée dans site\\app : ${liste.length} fichiers gardés hors ligne, cache ${cache}`);
