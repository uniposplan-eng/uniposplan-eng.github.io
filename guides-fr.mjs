// Pages d'explication du site, en français. Chaque règle porte son article du RGIE (Livre 1),
// relu dans sources/rgie. [[schema]], [[plan]], [[symboles]], [[trikker]] : liens entre les pages.
export default {
  schema: {
    dossier: 'schema-unifilaire/',
    titre: 'Comment faire un schéma unifilaire RGIE : exemple et étapes',
    description: 'Ce que le RGIE demande sur un schéma unifilaire, un exemple complet, les lettres et numéros des circuits, et les étapes pour le dessiner soi-même.',
    h1: 'Comment faire un schéma unifilaire',
    chapeau: 'Ce que le RGIE belge demande pour une habitation, un exemple complet, et les étapes pour le dessiner.',
    carte: 'Les étapes, un exemple complet et ce que le RGIE demande.',
    video: [4, 'La vidéo : dessiner les circuits'],
    blocs: [
      ['Qu’est-ce qu’un schéma unifilaire ?', `
<p>Le schéma unifilaire montre toute l’installation électrique, du compteur jusqu’à la dernière prise. « Unifilaire » veut dire qu’un seul trait représente tous les fils d’un même câble.</p>
<p>Il va toujours avec le <a href="[[plan]]">plan de position</a>, qui montre où chaque élément se trouve dans la maison.</p>
<p>Le RGIE demande les deux documents pour toute installation domestique nouvelle, et pour toute modification ou extension importante. C’est la personne responsable des travaux qui les établit. <cite>RGIE, Livre 1, 3.1.2.1</cite></p>`],
      ['Un exemple de schéma unifilaire', `
<p>Voici le schéma d’une maison inventée. Il se lit de bas en haut : le compteur, le différentiel général, les autres différentiels, les disjoncteurs, les câbles, puis les prises, les lampes et les appareils.</p>
[[image:exemple-schema|Exemple de schéma unifilaire d’une maison, avec ses circuits de A à P]]
[[image:exemple-schema-detail|Le même schéma de plus près : l’arrivée, les différentiels D1 et D2, et les circuits A à D]]`],
      ['Ce que le schéma doit montrer', `
<p>Pour une habitation, le schéma unifilaire reprend au moins : <cite>RGIE, Livre 1, 3.1.2.2</cite></p>
<ul>
<li>les câbles : type, section et nombre de conducteurs ;</li>
<li>la façon dont ils sont posés (dans un tube, encastrés, apparents…) ;</li>
<li>les différentiels : type et caractéristiques ;</li>
<li>les disjoncteurs ou fusibles : type et caractéristiques ;</li>
<li>les interrupteurs, les prises et les points lumineux ;</li>
<li>les boîtes de connexion et de dérivation ;</li>
<li>les machines et appareils fixes ;</li>
<li>les sources : transformateur, panneaux solaires, onduleur, batterie…</li>
</ul>
<p>Il porte aussi la tension et la nature du courant, l’adresse de l’installation, ainsi que le nom, la qualité et le numéro de TVA (s’il y en a un) de la personne responsable des travaux. <cite>3.1.2.1</cite></p>`],
      ['Les étapes', `
<ol class="etapes">
<li><strong>Rassemblez les informations.</strong> Adresse, tension, puissance du compteur, liste des pièces et des appareils.</li>
<li><strong>Dessinez l’arrivée.</strong> Le compteur, le câble vers le coffret et la prise de terre.</li>
<li><strong>Placez le différentiel général.</strong> Il se trouve à l’origine de l’installation et ne dépasse pas 300 mA. <cite>4.2.4.3</cite></li>
<li><strong>Ajoutez les différentiels à haute sensibilité</strong> (30 mA au plus) pour les prises, l’éclairage, la salle de bains, le lave-linge, le sèche-linge et le lave-vaisselle. Chacun protège au maximum 8 circuits. <cite>4.2.4.3</cite></li>
<li><strong>Dessinez chaque circuit :</strong> un disjoncteur, un câble, puis ce qu’il alimente.</li>
<li><strong>Donnez une lettre à chaque circuit</strong> et un numéro à chaque prise, chaque lampe et chaque commande.</li>
<li><strong>Relisez,</strong> puis reportez les mêmes lettres et numéros sur le plan de position.</li>
</ol>`],
      ['Les lettres et les numéros', `
<p>Chaque circuit reçoit une lettre majuscule. Dans le circuit, les prises, les points lumineux et les unités de commande sont numérotés dans l’ordre où on les rencontre en partant du disjoncteur. <cite>3.1.2.1</cite></p>
<p>La troisième prise du circuit B s’appelle donc B3, sur le schéma comme sur le plan.</p>`],
      ['Quatre règles à garder en tête', `
<ul>
<li><strong>8 prises au maximum par circuit.</strong> Une prise double compte pour une seule. <cite>5.3.5.2</cite></li>
<li><strong>2,5 mm² au minimum pour un circuit avec des prises.</strong> Le 1,5 mm² est admis pour les circuits sans prise, comme l’éclairage. <cite>5.2.1.2, tableau 5.1</cite></li>
<li><strong>Au moins deux circuits d’éclairage</strong> dès que le logement compte plus de deux pièces ou emplacements. <cite>5.3.5.2</cite></li>
<li><strong>Un circuit pour lui seul</strong> pour le lave-linge, le sèche-linge, le lave-vaisselle, la cuisinière, la taque, le four, et pour tout appareil à poste fixe de 2 600 W ou plus. <cite>5.2.1.2</cite></li>
</ul>
<p>Ces règles valent pour une installation nouvelle. Les anciennes installations ont des dérogations. <cite>Partie 8</cite></p>`],
    ],
    faq: [
      ['Faut-il refaire le schéma pour une petite modification ?', 'Pas si elle est vraiment petite. Quand la modification n’est pas importante, une courte description datée et signée suffit, avec le nom, la qualité et l’adresse de la personne responsable. Le plan de position, lui, doit toujours montrer la situation actuelle. <cite>3.1.2.1</cite>'],
      ['Quand faut-il un contrôle après des travaux ?', 'Pour toute modification ou extension importante, c’est-à-dire qui a un effet supplémentaire sur la sécurité. Le RGIE cite comme exemples l’ajout d’un circuit dans une habitation et le remplacement du tableau par un tableau différent. Il faut alors un nouveau schéma, un nouveau plan et un contrôle avant la mise en service, limité à la partie ajoutée ou modifiée. En cas de doute, demandez à un organisme agréé. <cite>2.11.2, 3.1.2.1 et 6.4.7.3</cite>'],
      ['Qui signe le schéma ?', 'Quand l’installation est conforme lors du contrôle, la personne responsable des travaux et l’organisme agréé signent et datent le schéma et le plan. <cite>3.1.2.1</cite>'],
      ['Comment indiquer une ancienne partie ?', 'Une partie commencée avant le 1er octobre 1981 porte la mention « partie ancienne » sur le schéma. <cite>3.1.2.1</cite>'],
    ],
    appel: ['Dessinez votre schéma gratuitement', 'Dans UniPos Plan, les lettres et les numéros se mettent tout seuls, et la vérification cite l’article du RGIE.'],
  },
  plan: {
    dossier: 'plan-de-position/',
    titre: 'Plan de position électrique RGIE : exemple et explications',
    description: 'Exemple de plan de position pour une installation électrique belge : ce que le RGIE demande, comment nommer les prises et les interrupteurs, et les étapes.',
    h1: 'Plan de position électrique : exemple et explications',
    chapeau: 'Le plan de position montre où se trouvent les prises, les lampes, les interrupteurs et les appareils dans la maison.',
    carte: 'Un exemple à regarder, et comment nommer prises et interrupteurs.',
    video: [7, 'La vidéo : du schéma au plan'],
    blocs: [
      ['Un exemple de plan de position', `
<p>Voici le rez-de-chaussée d’une maison inventée. Chaque symbole porte le même nom que sur le <a href="[[schema]]">schéma unifilaire</a>.</p>
[[image:exemple-plan|Exemple de plan de position du rez-de-chaussée d’une maison]]`],
      ['Ce que le plan doit montrer', `
<p>Pour une habitation, le plan indique l’emplacement des éléments qui figurent sur le schéma unifilaire : <cite>RGIE, Livre 1, 3.1.2.3</cite></p>
<ul>
<li>les tableaux électriques ;</li>
<li>les boîtes de connexion et de dérivation ;</li>
<li>les prises, les points lumineux et les interrupteurs ;</li>
<li>les machines et appareils fixes ;</li>
<li>les sources : transformateur, panneaux solaires, onduleur, batterie…</li>
</ul>
<p>L’adresse de l’installation et les coordonnées de la personne responsable des travaux y figurent aussi : son nom, sa qualité et son numéro de TVA s’il y en a un. <cite>3.1.2.1</cite></p>`],
      ['Comment nommer chaque élément', `
<ul>
<li><strong>Une prise ou une lampe</strong> porte la lettre de son circuit et son numéro sur le schéma. La deuxième prise du circuit C s’appelle C2.</li>
<li><strong>Un interrupteur</strong> porte la lettre de son circuit et le numéro de la lampe qu’il commande. L’interrupteur de la lampe A5 s’appelle donc A5, lui aussi.</li>
</ul>
<p><cite>RGIE, Livre 1, 3.1.2.1</cite></p>`],
      ['Schéma unifilaire et plan : la différence', `
<div class="tableau"><table>
<thead><tr><th></th><th>Schéma unifilaire</th><th>Plan de position</th></tr></thead>
<tbody>
<tr><th>Il répond à</th><td>Comment c’est raccordé ?</td><td>Où cela se trouve ?</td></tr>
<tr><th>On y voit</th><td>Protections, câbles, circuits</td><td>Pièces, prises, lampes, appareils</td></tr>
<tr><th>Forme</th><td>Un schéma par tableau</td><td>Souvent un dessin par étage</td></tr>
<tr><th>Lien</th><td colspan="2">Les mêmes lettres et les mêmes numéros</td></tr>
</tbody></table></div>`],
      ['Les étapes', `
<ol class="etapes">
<li><strong>Partez d’un plan de la maison :</strong> un PDF, une photo, ou des murs que vous dessinez.</li>
<li><strong>Placez le tableau électrique,</strong> puis les prises, les lampes et les interrupteurs, pièce par pièce.</li>
<li><strong>Ajoutez les appareils fixes</strong> et les sources, comme un onduleur ou une batterie.</li>
<li><strong>Écrivez les noms</strong> du schéma à côté de chaque symbole.</li>
<li><strong>Comparez avec le schéma :</strong> chaque élément du schéma doit se retrouver sur le plan.</li>
</ol>
<p>Les dessins à utiliser sont dans la page <a href="[[symboles]]">symboles électriques du RGIE</a>.</p>`],
    ],
    faq: [
      ['Faut-il dessiner le trajet des câbles ?', 'La liste du RGIE pour les plans de position d’une habitation ne cite pas le trajet des câbles. <cite>3.1.2.3</cite>'],
      ['Faut-il adapter le plan après des travaux ?', 'Oui. Toute modification ou extension est reportée sur le plan de position, qui doit montrer à tout moment la situation existante. <cite>3.1.2.1</cite>'],
      ['Peut-on commencer par le plan ?', 'Oui. Dans UniPos Plan, vous pouvez poser d’abord les prises et les lampes sur le plan, puis les raccorder à un circuit. Le schéma suit.'],
    ],
    appel: ['Dessinez votre plan gratuitement', 'Dans UniPos Plan, chaque prise du schéma se pose sur le plan avec son nom déjà écrit.'],
  },
  symboles: {
    dossier: 'symboles-rgie/',
    titre: 'Symboles électriques RGIE : liste du schéma unifilaire',
    description: 'Les symboles du tableau 2.23 du RGIE pour le schéma unifilaire et le plan de position : prises, interrupteurs, éclairage, protections, appareils.',
    h1: 'Les symboles électriques du RGIE',
    chapeau: 'Les symboles du tableau 2.23 du RGIE, à utiliser sur le schéma unifilaire et sur le plan de position d’une habitation.',
    carte: 'Prises, interrupteurs, éclairage, protections, appareils.',
    video: null,
    avant: `
<p>Ces symboles servent à la fois pour le <a href="[[schema]]">schéma unifilaire</a> et pour le <a href="[[plan]]">plan de position</a>. Les noms suivent le texte du règlement. <cite>RGIE, Livre 1, chapitre 2.13</cite></p>
<p>Il vous faut un symbole qui n’est pas dans le tableau ? Vous pouvez en utiliser un autre s’il est clairement identifiable et expliqué dans la légende. <cite>3.1.2.1</cite></p>`,
    parties: { E: 'Interrupteurs et commandes', F: 'Prises de courant', G: 'Éclairage et appareils', D: 'Protections et terre', C: 'Câbles et tubes', B: 'Tableaux et boîtes', H: 'Sources', J: 'Domotique', A: 'Nature du courant' },
    blocs: [],
    faq: [
      ['Quelle est la différence entre un va-et-vient et un permutateur ?', 'Deux interrupteurs va-et-vient commandent une lampe depuis deux endroits. Pour un troisième endroit ou plus, on ajoute des permutateurs entre les deux va-et-vient.'],
      ['Le tableau 2.23 contient-il tous les symboles ?', 'Non. Le RGIE précise que cette liste n’est pas limitative. <cite>2.13</cite>'],
    ],
    appel: ['Tous ces symboles sont dans UniPos Plan', 'Choisissez un symbole, cliquez où le placer. La légende du dossier se prépare toute seule.'],
  },
  trikker: {
    dossier: 'ouvrir-fichier-trikker/',
    titre: 'Ouvrir un fichier Trikker (.trik) gratuitement',
    description: 'Comment ouvrir un fichier .trik gratuitement avec UniPos Plan, sur Windows, Android, Linux ou dans le navigateur, et ce qui est repris.',
    h1: 'Ouvrir un fichier Trikker (.trik) gratuitement',
    chapeau: 'Vous avez reçu un fichier .trik ? UniPos Plan l’ouvre gratuitement et vous permet de continuer à travailler dessus.',
    carte: 'Vos fichiers .trik et .eds, à reprendre sans rien payer.',
    video: null,
    blocs: [
      ['En quatre étapes', `
<ol class="etapes">
<li><strong>Ouvrez UniPos Plan.</strong> <a href="[[telecharger]]">Installez-le</a> ou lancez-le <a href="[[app]]">dans le navigateur</a>.</li>
<li><strong>Dans l’onglet « Document », cliquez sur « Ouvrir »</strong> et choisissez votre fichier .trik.</li>
<li><strong>Lisez le message.</strong> Le programme signale les éléments qu’il n’a pas pu reprendre.</li>
<li><strong>Enregistrez.</strong> Votre dossier devient un fichier .unipos, dans un format ouvert.</li>
</ol>
<p>Votre fichier .trik n’est jamais modifié.</p>`],
      ['Ce qui est repris', `
<ul>
<li>les renseignements du dossier ;</li>
<li>le <a href="[[schema]]">schéma unifilaire</a> : protections, câbles, prises, lampes et appareils ;</li>
<li>le <a href="[[plan]]">plan de position</a> : étages, murs, portes et symboles posés ;</li>
<li>les symboles libres.</li>
</ul>`],
      ['Ce qu’il faut savoir', `
<ul>
<li><strong>Version de Trikker :</strong> l’ouverture a été vérifiée avec des fichiers de Trikker 1.5. Pour un fichier de Trikker 2, le programme prévient que le format n’a pas encore été vérifié.</li>
<li>Certaines annotations ne sont pas reprises. Le programme les signale.</li>
<li>Un élément que le programme ne connaît pas est remplacé par un petit appareil marqué « ? », à corriger à la main.</li>
<li>Un symbole du plan qui n’existe pas dans le schéma n’est pas repris. Le programme vous dit combien.</li>
<li>UniPos Plan lit les fichiers .trik, mais n’en écrit pas.</li>
</ul>
<p>Comparez toujours le résultat avec l’original avant de l’imprimer.</p>`],
    ],
    faq: [
      ['Mon fichier est-il envoyé sur Internet ?', 'Non. Même dans le navigateur, le fichier est lu sur votre appareil et y reste.'],
      ['Et les fichiers Eendraadschema (.eds) ?', 'Ils s’ouvrent de la même façon, par le bouton « Ouvrir ».'],
      ['UniPos Plan est-il lié à Trikker ?', 'Non. Trikker est un programme de Bluebits. UniPos Plan est un logiciel libre indépendant, sans lien avec cette société.'],
    ],
    appel: ['Essayez avec votre fichier', 'Gratuit, sans compte et sans publicité.'],
  },
};
export const mots = {
  guides: 'Guides', guidesTitre: 'Guides pratiques', guidesChapeau: 'Le schéma, le plan et les symboles, expliqués simplement avec les articles du RGIE.',
  accueil: 'Accueil', questions: 'Questions fréquentes', aussi: 'À lire aussi', agrandir: 'Agrandir l’image',
  source: 'Règles relues dans le RGIE, Livre 1, version 07, en vigueur depuis le 1er novembre 2026. Cette page aide à comprendre : le texte officiel et l’organisme agréé ont toujours le dernier mot.',
};
