// Les pages d'explication (schéma, plan, symboles, fichiers Trikker) en trois langues, avec le même
// habillage que l'accueil. Textes : guides-fr.mjs, guides-nl.mjs, guides-de.mjs. Dessins des symboles :
// symboles.json (fabriqué par logiciel/outils/symboles-site.mjs). Appelé par fabriquer.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import noms from './symboles-noms.mjs';
import fr, { mots as motsFr } from './guides-fr.mjs';
import nl, { mots as motsNl } from './guides-nl.mjs';
import de, { mots as motsDe } from './guides-de.mjs';

const ici = path.dirname(fileURLToPath(import.meta.url));
export const GUIDES = { fr, nl, de };
export const MOTS = { fr: motsFr, nl: motsNl, de: motsDe };
export const CLES = Object.keys(fr);
const symboles = JSON.parse(fs.readFileSync(path.join(ici, 'symboles.json'), 'utf8'));
// Épisodes montrés dans les pages (4 : les circuits, 7 : du schéma au plan). Liste complète :
// publication/videos/liens-youtube.txt.
const EPISODES = {
  fr: { 4: 'u6mzbqIHfPg', 7: 'tsDruJyIJkQ' },
  nl: { 4: 'B4bWpC3iv4c', 7: 'TUXbKkD95ZE' },
  de: { 4: 'd7MX_0BxaOI', 7: 'ng0ao-zh4u8' },
};

/** Largeur et hauteur d'une image PNG (lues dans son en-tête). */
function taille(fichier) {
  const b = fs.readFileSync(path.join(ici, fichier));
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

/** Grille des symboles, rangés par partie, dans l'ordre des titres de la langue. */
function grilleSymboles(l, parties) {
  const parId = Object.fromEntries(noms.map(([id, n, d]) => [id, { nl: n, de: d }]));
  return Object.entries(parties)
    .map(([p, titre]) => {
      const cartes = Object.entries(symboles)
        .filter(([, s]) => s.partie === p)
        .map(([id, s]) => `<li>${s.svg.replace(' role="img"', ' aria-hidden="true"').replace('type A', l === 'de' ? 'Typ A' : 'type A')}<span>${l === 'fr' ? s.fr : parId[id][l]}</span></li>`)
        .join('\n');
      return `<h2 id="${p.toLowerCase()}">${titre}</h2>\n<ul class="symboles">\n${cartes}\n</ul>`;
    })
    .join('\n');
}

/** Contenu d'une page (entre l'en-tête et le pied de page). `r` : chemin vers la racine du site. */
export function corpsGuide(l, cle, r, accueil, textesAccueil) {
  const g = GUIDES[l][cle];
  const m = MOTS[l];
  const lien = (k) => `${accueil}${GUIDES[l][k].dossier}`;
  const remplir = (html) =>
    html
      .replace(/\[\[image:([\w-]+)\|([^\]]+)\]\]/g, (_, nom, alt) => {
        const f = `images/${nom}-${l}.png`;
        const [large, haut] = taille(f);
        return `<figure><a href="${r}${f}"><img src="${r}${f}" alt="${alt}" width="${large}" height="${haut}"></a><figcaption>${alt}. <a href="${r}${f}">${m.agrandir}</a></figcaption></figure>`;
      })
      .replace(/\[\[telecharger\]\]/g, `${accueil}#telecharger`)
      .replace(/\[\[app\]\]/g, `${r}app/`)
      .replace(/\[\[(\w+)\]\]/g, (_, k) => lien(k));
  const video = g.video
    ? `<p class="video"><a class="bouton vide" href="https://youtu.be/${EPISODES[l][g.video[0]]}">${g.video[1]}</a></p>`
    : '';
  const corps = `
  <main class="guide">
    <div class="contenu etroit">
      <nav class="fil"><a href="${accueil}">${m.accueil}</a> › <a href="${accueil}#guides">${m.guides}</a></nav>
      <h1>${g.h1}</h1>
      <p class="chapeau">${g.chapeau}</p>
      ${video}
      ${g.avant ? remplir(g.avant) : ''}
      ${cle === 'symboles' ? grilleSymboles(l, g.parties) : ''}
      ${g.blocs.map(([t, html]) => `<h2>${t}</h2>${remplir(html)}`).join('\n')}
      <h2>${m.questions}</h2>
      <dl class="questions">${g.faq.map(([q, rep]) => `<dt>${q}</dt><dd>${remplir(rep)}</dd>`).join('')}</dl>
      <div class="retour">
        <div><h2>${g.appel[0]}</h2><p>${g.appel[1]}</p></div>
        <div class="deux-boutons"><a class="bouton" href="${accueil}#telecharger">${textesAccueil.telecharger}</a><a class="bouton" href="${r}app/">${textesAccueil.essayer}</a></div>
      </div>
      <h2>${m.aussi}</h2>
      ${cartesGuides(l, accueil, cle)}
      <p class="avertissement">${m.source}</p>
    </div>
  </main>`;
  // Français : espace insécable avant « : ; ? ! » et dans les guillemets.
  return l === 'fr' ? corps.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : corps;
}

/** Cartes vers les pages d'explication (accueil et bas de chaque page). */
export function cartesGuides(l, accueil, sauf) {
  return `<div class="cartes-guides">${CLES.filter((k) => k !== sauf)
    .map((k) => `<a class="carte" href="${accueil}${GUIDES[l][k].dossier}"><h3>${GUIDES[l][k].h1}</h3><p>${GUIDES[l][k].carte}</p></a>`)
    .join('')}</div>`;
}
