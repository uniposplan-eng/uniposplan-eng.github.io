// Service worker de la version web de UniPos Plan (fabriqué par construire-app.mjs).
// Garde le programme pour l'ouvrir sans Internet. Une nouvelle version du site change le nom du
// cache : l'ancien est effacé, rien ne reste bloqué sur une vieille version.
const CACHE = "unipos-plan-1.0.37-704b812da1";
const FICHIERS = ["./","./assets/LiberationSans-Bold-BPt4bU5Z.ttf","./assets/LiberationSans-BoldItalic-Bj53-jFw.ttf","./assets/LiberationSans-Italic-5QhGB3P9.ttf","./assets/LiberationSans-Regular-cbskN6YR.ttf","./assets/commandes-fichier-NllLrUhJ.js","./assets/core-C3Tq5oIc.js","./assets/core-C6U9l9cc.js","./assets/de-D7spHSqU.js","./assets/dist-js-Dam3ki6U.js","./assets/dist-js-DgBR-Owr.js","./assets/domotique-plan-B3d2GX9X.js","./assets/domotique-plan-J-SlvQ4U.js","./assets/domotique-une-carte-D0DXV2Fv.js","./assets/domotique-une-carte-D748mkgj.js","./assets/html2canvas-BM5yyqGY.js","./assets/immeuble-lambert-BQlO27mZ.js","./assets/immeuble-lambert-GVf-p7by.js","./assets/index-BkX9r_yi.css","./assets/index-Es4IixQP.js","./assets/index.es-CbVmv8P9.js","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/jspdf.es.min-0pahrRQg.js","./assets/jspdf.es.min-Dv1pSn7M.js","./assets/langues-ByvR6XQY.js","./assets/maison-classique-B-AguIz9.js","./assets/maison-classique-DWLudPih.js","./assets/maison-dupont-2-DHf-9lJ1.js","./assets/maison-dupont-2-PbfrDIwm.js","./assets/maison-dupont-2-avant-B3Fo1qEP.js","./assets/maison-dupont-2-avant-DMuVoerc.js","./assets/maison-dupont-2-huit-7BGc9HBw.js","./assets/maison-dupont-2-huit-dK-MNCMZ.js","./assets/maison-dupont-CPYtEDsz.js","./assets/maison-dupont-hmdyT-hg.js","./assets/nl-ylfhuHvp.js","./assets/path-IDn2TMEB.js","./assets/path-L58mwUny.js","./assets/pdf-Bw0IVAFa.js","./assets/pdf-C1bhXXkb.js","./assets/pdf.worker.min-Dkey6ZUl.mjs","./assets/pdf.worker.min-b6bxpu0k.js","./assets/preload-helper-BaNbYf_w.js","./assets/purify.es-Bvo9QlJ8.js","./assets/rolldown-runtime-CbXtAM7H.js","./assets/sauvegardes-DvxVdvA_.js","./assets/svg2pdf.es.min-BxFEdXyj.js","./assets/typeof-B5XbjTb1.js","./assets/window-vhuA67X5.js","./icone-256.png","./icone-512.png","./icone.svg","./licences-tiers.txt","./manifest.webmanifest"];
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
