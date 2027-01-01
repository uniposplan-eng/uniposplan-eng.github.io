// Service worker de la version web de UniPos Plan (fabriqué par construire-app.mjs).
// Garde le programme pour l'ouvrir sans Internet. Une nouvelle version du site change le nom du
// cache : l'ancien est effacé, rien ne reste bloqué sur une vieille version.
const CACHE = "unipos-plan-1.0.157-24c6d29468";
const FICHIERS = ["./","./assets/LiberationSans-Bold-BPt4bU5Z.ttf","./assets/LiberationSans-BoldItalic-Bj53-jFw.ttf","./assets/LiberationSans-Italic-5QhGB3P9.ttf","./assets/LiberationSans-Regular-cbskN6YR.ttf","./assets/commandes-fichier-DZmIDeOx.js","./assets/core-C3Tq5oIc.js","./assets/core-C6U9l9cc.js","./assets/de-DXqufRGD.js","./assets/dist-js-Dam3ki6U.js","./assets/dist-js-DgBR-Owr.js","./assets/domotique-plan-CLvDZ7vv.js","./assets/domotique-plan-DtQWu897.js","./assets/domotique-une-carte-B2QYgiq3.js","./assets/domotique-une-carte-DfObwGMu.js","./assets/html2canvas-BM5yyqGY.js","./assets/ia-DVSxD39I.js","./assets/ia-chargement-C-X6Jdnk.js","./assets/ia-ouvrier-Bk4fJc_0.js","./assets/immeuble-lambert-Bva5bWkS.js","./assets/immeuble-lambert-CLpp-kFk.js","./assets/index-D1LZ4Qrf.js","./assets/index-DjYMsT_7.css","./assets/index.es-CbVmv8P9.js","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/jspdf.es.min-0pahrRQg.js","./assets/jspdf.es.min-Dv1pSn7M.js","./assets/langues-Braczhqv.js","./assets/maison-classique-CThnQMCe.js","./assets/maison-classique-en0epmMj.js","./assets/maison-dupont-2-5wSXFf5t.js","./assets/maison-dupont-2-Y2EsVbwU.js","./assets/maison-dupont-2-avant-C2lH1dz4.js","./assets/maison-dupont-2-avant-D1JbQdq7.js","./assets/maison-dupont-2-huit-8bsQctqr.js","./assets/maison-dupont-2-huit-Re9gn4j1.js","./assets/maison-dupont-DGWoSUzh.js","./assets/maison-dupont-vKd_ASW8.js","./assets/nl-CecOAM2k.js","./assets/ort-wasm-simd-threaded-qh98TCA_.wasm","./assets/ort.wasm.bundle.min-h77xxbrs.js","./assets/path-IDn2TMEB.js","./assets/path-L58mwUny.js","./assets/pdf-C1bhXXkb.js","./assets/pdf-CwCyP20i.js","./assets/pdf.worker.min-Dkey6ZUl.mjs","./assets/pdf.worker.min-b6bxpu0k.js","./assets/preload-helper-BaNbYf_w.js","./assets/produit-DZFU47b8.js","./assets/purify.es-Bvo9QlJ8.js","./assets/rolldown-runtime-CbXtAM7H.js","./assets/sauvegardes-p1aBpZCE.js","./assets/svg2pdf.es.min-BxFEdXyj.js","./assets/tokenizers-Dbn3sgS0.js","./assets/typeof-B5XbjTb1.js","./assets/window-vhuA67X5.js","./icone-256.png","./icone-512.png","./icone.svg","./licences-tiers.txt","./manifest.webmanifest","./pdfjs/LICENSE_JBIG2","./pdfjs/LICENSE_OPENJPEG","./pdfjs/LICENSE_PDFJS_JBIG2","./pdfjs/LICENSE_PDFJS_OPENJPEG","./pdfjs/LICENSE_PDFJS_QCMS","./pdfjs/LICENSE_QCMS","./pdfjs/jbig2.wasm","./pdfjs/jbig2_nowasm_fallback.js","./pdfjs/openjpeg.wasm","./pdfjs/openjpeg_nowasm_fallback.js","./pdfjs/qcms_bg.wasm"];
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
