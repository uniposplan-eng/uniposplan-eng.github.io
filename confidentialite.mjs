// Page « Politique de confidentialité » en trois langues (exigée par le Play Store, 1/1/2027). Le texte est celui du
// programme (logiciel/src/config/confidentialite.ts et ses traductions) : le changer là-bas, jamais ici.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONFIDENTIALITE, DATE_CONFIDENTIALITE, PAGE_QUESTIONS } from '../logiciel/src/config/confidentialite.ts';
import { empreinteTexte } from '../logiciel/outils/textes-commun.mjs';

const langues = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'logiciel', 'src', 'langues');
const dico = (l) => (l === 'fr' ? null : JSON.parse(fs.readFileSync(path.join(langues, `${l}.json`), 'utf8')));
const DOSSIERS = { fr: 'confidentialite/', nl: 'privacybeleid/', de: 'datenschutz/' };
const DESCRIPTIONS = {
  fr: 'UniPos Plan ne recueille aucune donnée : pas de compte, pas de publicité, vos dossiers restent sur votre appareil.',
  nl: 'UniPos Plan verzamelt geen gegevens: geen account, geen reclame, uw dossiers blijven op uw toestel.',
  de: 'UniPos Plan erhebt keine Daten: kein Konto, keine Werbung, Ihre Dossiers bleiben auf Ihrem Gerät.',
};

export const CONFID = Object.fromEntries(
  Object.keys(DOSSIERS).map((l) => {
    const d = dico(l);
    const t = (fr) => {
      if (!d) return fr;
      const v = d[empreinteTexte(fr)];
      if (!v) throw new Error(`confidentialité : pas de traduction ${l} pour « ${fr.slice(0, 50)} »`);
      return v;
    };
    const h1 = t('Politique de confidentialité');
    return [
      l,
      {
        dossier: DOSSIERS[l],
        nom: h1,
        titre: `${h1} – UniPos Plan`,
        description: DESCRIPTIONS[l],
        h1,
        date: t('Texte du {date}.').replace('{date}', DATE_CONFIDENTIALITE),
        blocs: CONFIDENTIALITE.map((c) => [
          t(c.titre).replace(/\.$/, ''),
          t(c.texte).replace('{page}', `<a href="https://${PAGE_QUESTIONS}">${PAGE_QUESTIONS}</a>`),
        ]),
      },
    ];
  }),
);

/** Contenu de la page, entre l'en-tête et le pied de page. */
export function corpsConfidentialite(l, accueil, motAccueil) {
  const c = CONFID[l];
  const corps = `
  <main class="guide">
    <div class="contenu etroit">
      <nav class="fil"><a href="${accueil}">${motAccueil}</a></nav>
      <h1>${c.h1}</h1>
      <p class="chapeau">UniPos Plan, Randy Billa. ${c.date}</p>
      ${c.blocs.map(([t, p]) => `<h2>${t}</h2><p>${p}</p>`).join('\n      ')}
    </div>
  </main>`;
  return l === 'fr' ? corps.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : corps;
}
