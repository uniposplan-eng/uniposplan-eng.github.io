// Fabrique les pages du site (français, néerlandais, allemand) : l'accueil à partir d'un seul modèle,
// et les pages d'explication (guides.mjs).
// Les liens de téléchargement portent le numéro de la dernière version : refaire après chaque
// publication (node fabriquer.mjs), la version est lue dans ..\logiciel\package.json.
//   node fabriquer.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONFID, corpsConfidentialite } from './confidentialite.mjs';
import { cartesGuides, CLES, corpsGuide, GUIDES, MOTS } from './guides.mjs';

const ici = path.dirname(fileURLToPath(import.meta.url));
// VERSION_SITE=1.0.119 : refaire les pages sans changer les téléchargements (version du programme pas encore publiée).
const version = process.env.VERSION_SITE ?? JSON.parse(fs.readFileSync(path.join(ici, '..', 'logiciel', 'package.json'), 'utf8')).version;
// Fichiers Linux : version à part, ils se fabriquent sous Linux et peuvent sortir après les autres.
const LINUX_DE = '1.0.157';
const ADRESSE = 'https://uniposplan-eng.github.io/';
const DEPOT = 'https://github.com/uniposplan-eng/unipos-plan';
// Analyses VirusTotal des fichiers de la version (à refaire à chaque version : empreintes sha256).
// La version va avec les empreintes : une autre version n'affiche aucun lien, jamais l'analyse d'un autre fichier.
const ANALYSES_DE = '1.0.118';
const ANALYSES = version !== ANALYSES_DE ? {} : {
  windows: "719c59d638a8f0c89db4e00ef188e5af0a8936d5aac000f0461c83c431dc2db7",
  android: "33e719ff3a5c8d66140b23dc17658f99470fbdab08aad9c3a95c10c30031b0e6",
};
// Listes de vidéos YouTube, une par langue (les mêmes que logiciel/src/config/videos.ts).
const VIDEOS = Object.fromEntries(
  [...fs.readFileSync(path.join(ici, '..', 'logiciel', 'src', 'config', 'videos.ts'), 'utf8').matchAll(/^\s*(fr|nl|de): '([\w-]+)',/gm)]
    .map((m) => [m[1], `https://www.youtube.com/playlist?list=${m[2]}`]),
);
const analyse = (q, texte) => ANALYSES[q] ? `<small><a href="https://www.virustotal.com/gui/file/${ANALYSES[q]}">${texte}</a></small>` : "";
const fichier = (nom) => `${DEPOT}/releases/download/v${version}/${nom}`;
const fichierLinux = (sorte) => `${DEPOT}/releases/download/v${LINUX_DE}/UniPos-Plan-${LINUX_DE}_amd64.${sorte}`;

const ico = {
  schema: '<path d="M4 20h16M6 20V9m6 11V5m6 15v-8M4 9h4M10 5h4M16 12h4"/>',
  plan: '<path d="M3 4h18v16H3zM3 12h8V4M11 12v8M15 4v5h6"/>',
  verif: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  pdf: '<path d="M14 3H6v18h12V7l-4-4z"/><path d="M14 3v4h4M9 13h6M9 17h6M9 9h2"/>',
  trik: '<path d="M4 12h12M12 8l4 4-4 4"/><path d="M20 4v16"/>',
  materiel: '<path d="M9 5h11M9 12h11M9 19h11"/><path d="M3 5l1.2 1.2L6.5 4M3 12l1.2 1.2L6.5 11M3 19l1.2 1.2L6.5 18"/>',
  rgie: '<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h5M9 13h5"/>',
  videos: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
  appareils: '<rect x="2" y="4" width="14" height="10" rx="1"/><path d="M6 18h6M9 14v4"/><rect x="17" y="8" width="5" height="12" rx="1"/>',
};
const picto = (n) => `<div class="pictogramme"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[n]}</svg></div>`;

const textes = {
  fr: {
    dossier: '',
    titrePage: 'UniPos Plan : schéma unifilaire et plan de position RGIE, gratuit',
    description: 'Logiciel gratuit : schéma unifilaire et plan de position d’une installation électrique domestique selon le RGIE belge. Windows, Android, Linux et navigateur.',
    menu: ['Fonctions', 'Télécharger', 'Signaler un problème'],
    surtitre: 'Logiciel libre et gratuit · RGIE belge',
    titre: 'Le schéma unifilaire et le plan de position, sans effort.',
    chapeau: 'UniPos Plan dessine le schéma unifilaire et le plan de position d’une installation électrique domestique selon le RGIE (Livre 1), et imprime le dossier complet en PDF.',
    telecharger: 'Télécharger gratuitement',
    essayer: 'Essayer dans le navigateur',
    atouts: ['Gratuit, pour toujours', 'Sans publicité ni compte', 'Fonctionne sans Internet', 'Français, néerlandais, allemand'],
    altSchema: 'Schéma unifilaire dessiné dans UniPos Plan',
    altPlan: 'Plan de position d’un rez-de-chaussée dans UniPos Plan',
    fonctionsTitre: 'Tout le dossier électrique, au même endroit',
    fonctionsChapeau: 'Pensé pour l’électricien et pour le particulier qui prépare le contrôle de son installation.',
    fonctions: [
      ['schema', 'Schéma unifilaire', 'Choisissez un élément, cliquez où le placer : différentiels, disjoncteurs, lettres et numéros des circuits se rangent tout seuls. Tableaux divisionnaires dans leurs propres onglets.'],
      ['plan', 'Plan de position', 'Sur une photo ou un PDF du plan, avec les symboles officiels du RGIE (tableau 2.23). Un étage par page, relié au schéma.'],
      ['verif', 'Vérification du RGIE', 'Chaque remarque cite l’article concerné. Une erreur n’est signalée que lorsque le RGIE le dit en toutes lettres.'],
      ['pdf', 'Dossier complet en PDF', 'Page de garde et sommaire, schémas, plans, liste des circuits, légende des symboles et étiquettes du coffret.'],
      ['trik', 'Vos anciens fichiers', 'Ouvre les fichiers Trikker (.trik) et Eendraadschema (.eds). Les dossiers UniPos Plan sont enregistrés dans un format ouvert et lisible.'],
      ['materiel', 'Liste du matériel', 'Une estimation tirée du schéma et du plan : câbles, tubes, boîtiers, prises, disjoncteurs. Chaque quantité se corrige à la main.'],
      ['rgie', 'Le RGIE dans le programme', 'Le Livre 1 officiel, avec recherche par mots. Posez une question : la réponse arrive avec le texte officiel qui la prouve.'],
      ['videos', 'Vidéos d’aide', 'De courtes vidéos en français montrent chaque étape, du premier disjoncteur au dossier imprimé.', 'Voir les vidéos'],
      ['appareils', 'Au bureau et sur chantier', 'Windows, Linux, tablette et téléphone Android. Au doigt, au stylet ou à la souris, avec sauvegarde automatique.'],
    ],
    planTitre: 'Du plan au schéma, et inversement',
    planTexte: 'Commencez par le plan ou par le schéma : les deux restent liés. Avec « Côte à côte », le schéma s’affiche à côté du plan.',
    planPoints: ['Murs, pièces et symboles posés directement sur le plan', 'Un clic sur un disjoncteur pour y raccorder les points choisis', 'Domotique : boutons-poussoirs, modules et relais', 'Feuilles A4 et A3 à l’échelle, prêtes à imprimer'],
    telTitre: 'Télécharger UniPos Plan',
    telChapeau: `Version ${version}. Gratuit, sans inscription.`,
    windows: ['Windows', 'Windows 10 et 11. Les nouvelles versions s’installent ensuite toutes seules.', 'Télécharger (.exe)'],
    android: ['Android', 'Tablette et téléphone, Android 8 ou plus récent. Le programme prévient quand une nouvelle version sort.', 'Télécharger (.apk)'],
    linux: ['Linux', 'Debian, Ubuntu, Linux Mint, Zorin OS… (.deb), ou toute autre distribution (.AppImage).', 'Télécharger (.deb)', 'AppImage'],
    web: ['iPhone, iPad, Mac', 'Directement dans le navigateur, sans rien installer. Sur iPhone, tenez-le à l’horizontale. Avec Safari, la version web est en bêta : essayée sur le moteur de Safari, pas encore sur des appareils Apple. Enregistrez vos dossiers en fichiers.', 'Ouvrir la version web', 'Bêta sur Safari'],
    ancienne: '<strong>Vous avez déjà UniPos Plan et il ne se met pas à jour ?</strong> Téléchargez la nouvelle version ici et installez-la par-dessus l’ancienne, une seule fois. Vos dossiers et vos réglages restent.',
    note: 'Sur Windows, un message « Windows a protégé votre ordinateur » peut apparaître : le programme n’est pas signé par un certificat payant. Cliquez sur « Informations complémentaires », puis sur « Exécuter quand même ». Sur Android, autorisez l’installation depuis cette source quand le téléphone le demande.',
    tousFichiers: 'Toutes les versions et le code source',
    vt: 'Analyse antivirus (VirusTotal)',
    retourTitre: 'Un problème, une idée ?',
    retourTexte: 'UniPos Plan est tout neuf. Un dessin faux, un symbole qui manque, une traduction maladroite : dites-le, chaque retour sert à l’améliorer. En français, en néerlandais ou en allemand.',
    retourBouton: 'Écrire un message',
    avertissement: 'UniPos Plan aide à dessiner les documents de l’installation. Il ne remplace pas le contrôle par un organisme agréé.',
    pied: ['Logiciel libre sous licence AGPL-3.0', 'Code source', 'Conditions d’utilisation'],
  },
  nl: {
    dossier: 'nl/',
    titrePage: 'UniPos Plan: eendraadschema en situatieschema volgens het AREI, gratis',
    description: 'Gratis software: eendraadschema en situatieschema van een huishoudelijke elektrische installatie volgens het Belgische AREI. Windows, Android, Linux en browser.',
    menu: ['Functies', 'Downloaden', 'Probleem melden'],
    surtitre: 'Vrije en gratis software · Belgisch AREI',
    titre: 'Het eendraadschema en het situatieschema, zonder moeite.',
    chapeau: 'UniPos Plan tekent het eendraadschema en het situatieschema van een huishoudelijke elektrische installatie volgens het AREI (Boek 1), en drukt het volledige dossier af als PDF.',
    telecharger: 'Gratis downloaden',
    essayer: 'Proberen in de browser',
    atouts: ['Gratis, voor altijd', 'Zonder reclame of account', 'Werkt zonder internet', 'Nederlands, Frans, Duits'],
    altSchema: 'Eendraadschema getekend in UniPos Plan',
    altPlan: 'Situatieschema van een gelijkvloers in UniPos Plan',
    fonctionsTitre: 'Het volledige elektrische dossier op één plek',
    fonctionsChapeau: 'Gemaakt voor de elektricien en voor de particulier die de keuring van zijn installatie voorbereidt.',
    fonctions: [
      ['schema', 'Eendraadschema', 'Kies een element en klik waar het moet komen: verliesstroomschakelaars, automaten, letters en nummers van de kringen schikken zich vanzelf. Onderverdeelborden in eigen tabbladen.'],
      ['plan', 'Situatieschema', 'Op een foto of PDF van het plan, met de officiële symbolen van het AREI. Eén verdieping per pagina, gekoppeld aan het eendraadschema.'],
      ['verif', 'Controle van het AREI', 'Elke opmerking vermeldt het betrokken artikel. Een fout wordt alleen gemeld als het AREI het letterlijk zegt.'],
      ['pdf', 'Volledig dossier als PDF', 'Voorblad en inhoudstafel, schema’s, plannen, lijst van de kringen, legende van de symbolen en etiketten van het verdeelbord.'],
      ['trik', 'Uw oude bestanden', 'Opent bestanden van Trikker (.trik) en Eendraadschema (.eds). Dossiers van UniPos Plan worden opgeslagen in een open, leesbaar formaat.'],
      ['materiel', 'Materiaallijst', 'Een schatting op basis van het schema en het plan: kabels, buizen, inbouwdozen, stopcontacten, automaten. Elke hoeveelheid kan met de hand worden aangepast.'],
      ['rgie', 'Het AREI in het programma', 'Het officiële Boek 1, met zoeken op woorden. Stel een vraag: het antwoord komt met de officiële tekst die het bewijst.'],
      ['videos', 'Hulpvideo’s', 'Korte video’s in het Nederlands tonen elke stap, van de eerste automaat tot het afgedrukte dossier.', 'Video’s bekijken'],
      ['appareils', 'Op kantoor en op de werf', 'Windows, Linux, Android-tablet en -telefoon. Met de vinger, de stylus of de muis, met automatische back-up.'],
    ],
    planTitre: 'Van plan naar schema, en omgekeerd',
    planTexte: 'Begin met het plan of met het schema: beide blijven gekoppeld. Met “Naast elkaar” verschijnt het schema naast het plan.',
    planPoints: ['Muren, ruimtes en symbolen rechtstreeks op het plan', 'Eén klik op een automaat om de gekozen punten aan te sluiten', 'Domotica: drukknoppen, modules en relais', 'A4- en A3-bladen op schaal, klaar om af te drukken'],
    telTitre: 'UniPos Plan downloaden',
    telChapeau: `Versie ${version}. Gratis, zonder registratie.`,
    windows: ['Windows', 'Windows 10 en 11. Nieuwe versies installeren zich daarna vanzelf.', 'Downloaden (.exe)'],
    android: ['Android', 'Tablet en telefoon, Android 8 of recenter. Het programma meldt wanneer er een nieuwe versie is.', 'Downloaden (.apk)'],
    linux: ['Linux', 'Debian, Ubuntu, Linux Mint, Zorin OS… (.deb), of elke andere distributie (.AppImage).', 'Downloaden (.deb)', 'AppImage'],
    web: ['iPhone, iPad, Mac', 'Rechtstreeks in de browser, zonder iets te installeren. Houd een iPhone horizontaal. In Safari is de webversie in bèta: getest op de motor van Safari, nog niet op Apple-toestellen. Sla uw dossiers op als bestand.', 'Webversie openen', 'Bèta in Safari'],
    ancienne: '<strong>Hebt u UniPos Plan al en wordt het niet bijgewerkt?</strong> Download de nieuwe versie hier en installeer ze één keer over de oude. Uw dossiers en instellingen blijven behouden.',
    note: 'Op Windows kan de melding “Windows heeft uw pc beschermd” verschijnen: het programma is niet ondertekend met een betalend certificaat. Klik op “Meer informatie” en daarna op “Toch uitvoeren”. Sta op Android de installatie vanaf deze bron toe wanneer de telefoon erom vraagt.',
    tousFichiers: 'Alle versies en de broncode',
    vt: 'Antivirusscan (VirusTotal)',
    retourTitre: 'Een probleem, een idee?',
    retourTexte: 'UniPos Plan is gloednieuw. Een fout in een tekening, een ontbrekend symbool, een onhandige vertaling: laat het weten, elke reactie helpt het te verbeteren. In het Nederlands, Frans of Duits.',
    retourBouton: 'Een bericht schrijven',
    avertissement: 'UniPos Plan helpt om de documenten van de installatie te tekenen. Het vervangt de keuring door een erkend organisme niet.',
    pied: ['Vrije software onder de AGPL-3.0-licentie', 'Broncode', 'Gebruiksvoorwaarden'],
  },
  de: {
    dossier: 'de/',
    titrePage: 'UniPos Plan: Einlinienschema und Lageplan nach AREI/RGIE, kostenlos',
    description: 'Kostenlose Software: Einlinienschema und Lageplan einer Hauselektroinstallation nach der belgischen AREI/RGIE. Windows, Android, Linux und Browser.',
    menu: ['Funktionen', 'Herunterladen', 'Problem melden'],
    surtitre: 'Freie und kostenlose Software · Belgische AREI/RGIE',
    titre: 'Einlinienschema und Lageplan, ganz ohne Mühe.',
    chapeau: 'UniPos Plan zeichnet das Einlinienschema und den Lageplan einer Hauselektroinstallation nach der AREI/RGIE (Buch 1) und druckt die vollständige Akte als PDF.',
    telecharger: 'Kostenlos herunterladen',
    essayer: 'Im Browser ausprobieren',
    atouts: ['Kostenlos, für immer', 'Ohne Werbung und ohne Konto', 'Funktioniert ohne Internet', 'Deutsch, Französisch, Niederländisch'],
    altSchema: 'Einlinienschema, gezeichnet in UniPos Plan',
    altPlan: 'Lageplan eines Erdgeschosses in UniPos Plan',
    fonctionsTitre: 'Die gesamte Elektroakte an einem Ort',
    fonctionsChapeau: 'Gedacht für den Elektriker und für Privatpersonen, die die Prüfung ihrer Anlage vorbereiten.',
    fonctions: [
      ['schema', 'Einlinienschema', 'Element wählen, an die gewünschte Stelle klicken: FI-Schutzschalter, Leitungsschutzschalter, Buchstaben und Nummern der Stromkreise ordnen sich von selbst. Unterverteiler in eigenen Registerkarten.'],
      ['plan', 'Lageplan', 'Auf einem Foto oder PDF des Plans, mit den offiziellen Symbolen der AREI/RGIE. Ein Stockwerk pro Seite, mit dem Einlinienschema verknüpft.'],
      ['verif', 'Prüfung nach AREI/RGIE', 'Jeder Hinweis nennt den betreffenden Artikel. Ein Fehler wird nur gemeldet, wenn die Vorschrift es ausdrücklich sagt.'],
      ['pdf', 'Vollständige Akte als PDF', 'Deckblatt und Inhaltsverzeichnis, Schemas, Pläne, Liste der Stromkreise, Symbollegende und Etiketten des Verteilers.'],
      ['trik', 'Ihre alten Dateien', 'Öffnet Dateien von Trikker (.trik) und Eendraadschema (.eds). Akten von UniPos Plan werden in einem offenen, lesbaren Format gespeichert.'],
      ['materiel', 'Materialliste', 'Eine Schätzung aus Schema und Plan: Kabel, Rohre, Dosen, Steckdosen, Leitungsschutzschalter. Jede Menge lässt sich von Hand ändern.'],
      ['rgie', 'Die AREI/RGIE im Programm', 'Das offizielle Buch 1 mit Wortsuche. Stellen Sie eine Frage: Die Antwort kommt mit dem offiziellen Text, der sie belegt.'],
      ['videos', 'Hilfevideos', 'Kurze Videos auf Deutsch zeigen jeden Schritt, vom ersten Leitungsschutzschalter bis zur gedruckten Akte.', 'Videos ansehen'],
      ['appareils', 'Im Büro und auf der Baustelle', 'Windows, Linux, Android-Tablet und -Telefon. Mit Finger, Stift oder Maus, mit automatischer Sicherung.'],
    ],
    planTitre: 'Vom Plan zum Schema und umgekehrt',
    planTexte: 'Beginnen Sie mit dem Plan oder mit dem Schema: Beide bleiben verknüpft. Mit „Nebeneinander“ erscheint das Schema neben dem Plan.',
    planPoints: ['Wände, Räume und Symbole direkt auf dem Plan', 'Ein Klick auf einen Leitungsschutzschalter schließt die gewählten Punkte an', 'Hausautomation: Taster, Module und Relais', 'A4- und A3-Blätter im Maßstab, druckfertig'],
    telTitre: 'UniPos Plan herunterladen',
    telChapeau: `Version ${version}. Kostenlos, ohne Anmeldung.`,
    windows: ['Windows', 'Windows 10 und 11. Neue Versionen installieren sich danach von selbst.', 'Herunterladen (.exe)'],
    android: ['Android', 'Tablet und Telefon, Android 8 oder neuer. Das Programm meldet, wenn eine neue Version erscheint.', 'Herunterladen (.apk)'],
    linux: ['Linux', 'Debian, Ubuntu, Linux Mint, Zorin OS… (.deb) oder jede andere Distribution (.AppImage).', 'Herunterladen (.deb)', 'AppImage'],
    web: ['iPhone, iPad, Mac', 'Direkt im Browser, ohne Installation. Halten Sie ein iPhone quer. In Safari ist die Webversion eine Beta: mit der Safari-Engine getestet, noch nicht auf Apple-Geräten. Speichern Sie Ihre Akten als Datei.', 'Webversion öffnen', 'Beta in Safari'],
    ancienne: '<strong>Sie haben UniPos Plan schon und es aktualisiert sich nicht?</strong> Laden Sie die neue Version hier herunter und installieren Sie sie ein einziges Mal über die alte. Ihre Akten und Einstellungen bleiben erhalten.',
    note: 'Unter Windows kann die Meldung „Der Computer wurde durch Windows geschützt“ erscheinen: Das Programm ist nicht mit einem kostenpflichtigen Zertifikat signiert. Klicken Sie auf „Weitere Informationen“ und dann auf „Trotzdem ausführen“. Erlauben Sie unter Android die Installation aus dieser Quelle, wenn das Telefon danach fragt.',
    tousFichiers: 'Alle Versionen und der Quellcode',
    vt: 'Virenprüfung (VirusTotal)',
    retourTitre: 'Ein Problem, eine Idee?',
    retourTexte: 'UniPos Plan ist ganz neu. Ein Fehler in einer Zeichnung, ein fehlendes Symbol, eine ungeschickte Übersetzung: Sagen Sie es uns, jede Rückmeldung hilft. Auf Deutsch, Französisch oder Niederländisch.',
    retourBouton: 'Eine Nachricht schreiben',
    avertissement: 'UniPos Plan hilft beim Zeichnen der Unterlagen der Anlage. Es ersetzt nicht die Prüfung durch eine zugelassene Stelle.',
    pied: ['Freie Software unter der Lizenz AGPL-3.0', 'Quellcode', 'Nutzungsbedingungen'],
  },
};

const echapper = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CONFIDENTIALITE = 'confidentialite';
const fiche = (l, cle) => (cle === CONFIDENTIALITE ? CONFID[l] : GUIDES[l][cle]);

/** Une page du site : l'accueil, la page d'explication `cle`, ou la politique de confidentialité. */
function page(l, cle) {
  const x = textes[l];
  const g = cle && fiche(l, cle);
  const adresse = (k) => `${textes[k].dossier}${cle ? fiche(k, cle).dossier : ''}`;
  const titrePage = g ? g.titre : x.titrePage;
  const description = g ? g.description : x.description;
  const r = '../'.repeat(adresse(l).split('/').length - 1); // chemin vers la racine du site
  const accueil = `${r}${x.dossier}` || './';
  const alternates = Object.keys(textes)
    .map((k) => `<link rel="alternate" hreflang="${k}" href="${ADRESSE}${adresse(k)}">`)
    .join('\n  ');
  const langues = Object.keys(textes)
    .map((k) => `<a href="${`${r}${adresse(k)}` || './'}" hreflang="${k}" lang="${k}"${k === l ? ' aria-current="page"' : ''}>${k.toUpperCase()}</a>`)
    .join('');
  const fenetre = (img, alt, eager) =>
    `<div class="fenetre"><div class="barre"><span></span><span></span><span></span></div><img src="${r}images/${img}-${l}.png" alt="${echapper(alt)}" width="2560" height="1440"${eager ? '' : ' loading="lazy"'}></div>`;
  const corpsAccueil = () => `
  <main>
    <div class="haut">
      <div class="contenu">
        <div class="surtitre">${x.surtitre}</div>
        <h1>${x.titre}</h1>
        <p class="chapeau">${x.chapeau}</p>
        <div class="actions">
          <a class="bouton plein" href="#telecharger">${x.telecharger}</a>
          <a class="bouton vide" href="${r}app/">${x.essayer} <span class="etiquette">${x.web[3]}</span></a>
        </div>
        <ul class="atouts">${x.atouts.map((a) => `<li>${a}</li>`).join('')}</ul>
        ${fenetre('schema', x.altSchema, true)}
      </div>
    </div>

    <section id="fonctions">
      <div class="contenu">
        <div class="titre-section">
          <h2>${x.fonctionsTitre}</h2>
          <p>${x.fonctionsChapeau}</p>
        </div>
        <div class="grille">
          ${x.fonctions.map(([p, t, d, lien]) => `<div class="carte">${picto(p)}<h3>${t}</h3><p>${d}${lien ? ` <a href="${VIDEOS[l]}">${lien}</a>` : ''}</p></div>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="gris">
      <div class="contenu deux">
        <div>
          <h2>${x.planTitre}</h2>
          <p>${x.planTexte}</p>
          <ul class="liste-points">${x.planPoints.map((p) => `<li>${p}</li>`).join('')}</ul>
        </div>
        ${fenetre('plan', x.altPlan, false)}
      </div>
    </section>

    <section id="guides">
      <div class="contenu">
        <div class="titre-section">
          <h2>${MOTS[l].guidesTitre}</h2>
          <p>${MOTS[l].guidesChapeau}</p>
        </div>
        ${cartesGuides(l, accueil)}
      </div>
    </section>

    <section id="telecharger" class="gris">
      <div class="contenu">
        <div class="titre-section">
          <h2>${x.telTitre}</h2>
          <p>${x.telChapeau}</p>
        </div>
        <div class="systemes">
          <div class="systeme"><h3>${x.windows[0]}</h3><p>${x.windows[1]}</p><a class="bouton plein" href="${fichier(`UniPos-Plan-${version}-setup.exe`)}">${x.windows[2]}</a>${analyse('windows', x.vt)}</div>
          <div class="systeme"><h3>${x.android[0]}</h3><p>${x.android[1]}</p><a class="bouton plein" href="${fichier(`UniPos-Plan-${version}.apk`)}">${x.android[2]}</a>${analyse('android', x.vt)}</div>
          <div class="systeme"><h3>${x.linux[0]}</h3><p>${x.linux[1]}</p><a class="bouton plein" href="${fichierLinux('deb')}">${x.linux[2]}</a><a class="bouton vide second" href="${fichierLinux('AppImage')}">${x.linux[3]}</a></div>
          <div class="systeme"><h3>${x.web[0]} <span class="etiquette">${x.web[3]}</span></h3><p>${x.web[1]}</p><a class="bouton vide" href="${r}app/">${x.web[2]}</a></div>
        </div>
        <div class="note" id="mise-a-jour">${x.ancienne}</div>
        <div class="note">${x.note} <a href="${DEPOT}/releases">${x.tousFichiers}</a>.</div>
      </div>
    </section>

    <section>
      <div class="contenu">
        <div class="retour">
          <div><h2>${x.retourTitre}</h2><p>${x.retourTexte}</p></div>
          <a class="bouton" href="${DEPOT}/issues/new/choose">${x.retourBouton}</a>
        </div>
        <p class="avertissement">${x.avertissement}</p>
      </div>
    </section>
  </main>`;
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${echapper(titrePage)}</title>
  <meta name="description" content="${echapper(description)}">
  <meta name="msvalidate.01" content="63DFE774547B9930CC4E6C93A33C9CF2">
  <link rel="canonical" href="${ADRESSE}${adresse(l)}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${ADRESSE}${adresse('fr')}">
  <link rel="icon" href="${r}icone.svg" type="image/svg+xml">
  <meta property="og:type" content="${g ? 'article' : 'website'}">
  <meta property="og:title" content="${echapper(titrePage)}">
  <meta property="og:description" content="${echapper(description)}">
  <meta property="og:image" content="${ADRESSE}images/plan-${l}.png">
  <meta property="og:url" content="${ADRESSE}${adresse(l)}">
  <meta name="theme-color" content="#172f73">
  <link rel="stylesheet" href="${r}style.css">
</head>
<body>
  <header class="entete">
    <div class="contenu">
      <a class="marque" href="${accueil}"><img src="${r}icone.svg" alt="" width="32" height="32">UniPos Plan</a>
      <nav class="menu">
        <a href="${g ? accueil : ''}#fonctions">${x.menu[0]}</a>
        <a href="${g ? accueil : ''}#guides">${MOTS[l].guides}</a>
        <a href="${g ? accueil : ''}#telecharger">${x.menu[1]}</a>
        <a href="${DEPOT}/issues">${x.menu[2]}</a>
      </nav>
      <div class="langues">${langues}</div>
    </div>
  </header>
${cle === CONFIDENTIALITE ? corpsConfidentialite(l, accueil, MOTS[l].accueil) : g ? corpsGuide(l, cle, r, accueil, x) : corpsAccueil()}

  <footer>
    <div class="contenu">
      <span>UniPos Plan ${version} · ${x.pied[0]}</span>
      <span><a href="${DEPOT}">${x.pied[1]}</a> · <a href="${DEPOT}/blob/main/CONDITIONS.md">${x.pied[2]}</a> · <a href="${accueil}${CONFID[l].dossier}">${CONFID[l].nom}</a></span>
    </div>
  </footer>
  <script>
    // Version web ouverte depuis cette page : elle démarre dans la langue de la page, sauf si une
    // langue a déjà été choisie dans le programme (même mémoire du navigateur, clé du programme).
    document.querySelectorAll('a[href$="app/"]').forEach(function (a) {
      a.addEventListener('click', function () {
        try { if (!localStorage.getItem('unipos-plan.langue')) localStorage.setItem('unipos-plan.langue', '${l}'); } catch (e) {}
      });
    });
  </script>
</body>
</html>
`;
}

for (const l of Object.keys(textes)) {
  const dossier = path.join(ici, textes[l].dossier);
  fs.mkdirSync(dossier, { recursive: true });
  fs.writeFileSync(path.join(dossier, 'index.html'), page(l));
  for (const cle of [...CLES, CONFIDENTIALITE]) {
    const d = path.join(dossier, fiche(l, cle).dossier);
    fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(path.join(d, 'index.html'), page(l, cle));
  }
}
// Pour les moteurs de recherche (Google, Bing) : tout peut être lu, et la liste des pages avec leurs langues.
fs.writeFileSync(path.join(ici, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${ADRESSE}sitemap.xml
`);
const jour = new Date().toISOString().slice(0, 10);
const pagesSite = [undefined, ...CLES, CONFIDENTIALITE].flatMap((cle) => {
  const adresse = (k) => `${ADRESSE}${textes[k].dossier}${cle ? fiche(k, cle).dossier : ''}`;
  const autres = Object.keys(textes).map((k) => `    <xhtml:link rel="alternate" hreflang="${k}" href="${adresse(k)}"/>`).join('\n');
  return Object.keys(textes).map((l) => `  <url>
    <loc>${adresse(l)}</loc>
    <lastmod>${jour}</lastmod>
${autres}
  </url>`);
});
fs.writeFileSync(
  path.join(ici, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pagesSite.join('\n')}
</urlset>
`,
);
console.log(`Site fabriqué (version ${version}) : ${pagesSite.length} pages, robots.txt, sitemap.xml`);
