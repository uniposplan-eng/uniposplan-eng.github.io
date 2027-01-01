// Mise en ligne du site sur GitHub Pages (https://uniposplan-eng.github.io/), SEULEMENT sur son « publie ».
//   node publier-site.mjs              vérifie seulement (rien n'est envoyé)
//   node publier-site.mjs --publier --il-a-dit-publie    vérifie, puis crée le dépôt si besoin, envoie, active Pages,
//                                      attend que le site réponde et met son adresse sur la page du programme
// Après : SITE=https://uniposplan-eng.github.io node essai.mjs (mêmes essais, sur le site en ligne).
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ici = path.dirname(fileURLToPath(import.meta.url));
const COMPTE = "uniposplan-eng";
const DEPOT = `${COMPTE}.github.io`;
const ADRESSE = `https://${DEPOT}/`;
const AUTEUR_MASQUE = "365725980+uniposplan-eng@users.noreply.github.com";
// Deux mots exigés : le 8/12/2026 à 01 h 33, un --publier lancé par erreur a envoyé le site
// sans son accord (dépôt remis en privé une minute après).
const PUBLIER =
  process.argv.includes("--publier") &&
  process.argv.includes("--il-a-dit-publie");
if (process.argv.includes("--publier") && !PUBLIER) {
  console.log(
    "ARRÊT : --publier seul ne suffit pas. Ajouter --il-a-dit-publie, seulement après son « publie ».",
  );
  process.exit(1);
}
const sh = (c) =>
  execSync(c, {
    cwd: ici,
    encoding: "utf8",
    stdio: ["pipe", "pipe", "pipe"],
  }).trim();
const arreter = (m) => {
  console.error(`ARRÊT : ${m}`);
  process.exit(1);
};

// 0. Seulement la branche du site en ligne : les brouillons vivent sur d'autres branches (site-guides).
const branche = sh("git branch --show-current");
if (branche !== "master") arreter(`branche « ${branche} » : brouillon, à fusionner d'abord dans master.`);

// 1. Rien de privé ne part.
if (sh("git status --porcelain"))
  arreter("des changements ne sont pas enregistrés dans Git (git status).");
const auteurs = new Set(sh("git log --format=%ae%n%ce").split(/\r?\n/));
for (const a of auteurs)
  if (a !== AUTEUR_MASQUE)
    arreter(`adresse d'auteur non masquée dans l'historique : ${a}`);
const suivis = sh("git ls-files").split(/\r?\n/);
const interdits = suivis.filter(
  (f) =>
    /\.(trik|key|jks|keystore|pem|env)$/i.test(f) ||
    /exemples|cles-signature/i.test(f),
);
if (interdits.length)
  arreter(`fichiers qui ne doivent pas partir : ${interdits.join(", ")}`);
const MOTS = [
  /randybilla/i,
  /@outlook\./i,
  /uniposplan@gmail/i,
  /C:[\\/]Users/i,
  /ProjetRGIE/,
];
for (const f of suivis) {
  if (f === "publier-site.mjs") continue; // contient les mots cherchés eux-mêmes
  const texte = fs.readFileSync(path.join(ici, f), "latin1");
  const m = MOTS.find((x) => x.test(texte));
  if (m) arreter(`${f} contient ${m}`);
}
console.log(
  `Vérification : ${suivis.length} fichiers, auteur masqué seulement, aucune adresse ni chemin privé.`,
);

// 2. Le jeton du compte (gardé par Git Credential Manager).
const jeton = execSync("git credential fill", {
  input: `protocol=https\nhost=github.com\nusername=${COMPTE}\n\n`,
  env: { ...process.env, GCM_INTERACTIVE: "never" },
  encoding: "utf8",
})
  .match(/^password=(.*)$/m)?.[1]
  ?.trim();
if (!jeton) arreter("pas de jeton GitHub pour uniposplan-eng.");
const api = async (methode, chemin, corps) => {
  const r = await fetch(`https://api.github.com${chemin}`, {
    method: methode,
    headers: {
      Authorization: `Bearer ${jeton}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "unipos-plan-site",
    },
    body: corps ? JSON.stringify(corps) : undefined,
  });
  return { statut: r.status, json: await r.json().catch(() => null) };
};
const existe = (await api("GET", `/repos/${COMPTE}/${DEPOT}`)).statut === 200;
console.log(`Dépôt ${DEPOT} : ${existe ? "existe déjà" : "à créer"}.`);
if (!PUBLIER)
  console.log(
    "Rien envoyé (ajouter --publier, seulement après son « publie »).",
  );
else await publier();

async function publier() {
  // 3. Création, envoi, Pages.
  if (!existe) {
    const c = await api("POST", "/user/repos", {
      name: DEPOT,
      description:
        "Site de UniPos Plan : schéma unifilaire et plan de position RGIE, gratuit",
      homepage: ADRESSE,
      has_wiki: false,
      has_projects: false,
    });
    if (c.statut !== 201)
      arreter(
        `création du dépôt refusée (${c.statut}) ${JSON.stringify(c.json)}`,
      );
    console.log("Dépôt créé.");
  }
  // Dépôt mis en privé après l'envoi par erreur du 8/12/2026 : le rendre public (Pages en a besoin).
  const visible = await api("PATCH", `/repos/${COMPTE}/${DEPOT}`, {
    private: false,
  });
  if (visible.statut !== 200)
    arreter(`dépôt pas rendu public (${visible.statut})`);
  sh(
    `git push --force https://${COMPTE}@github.com/${COMPTE}/${DEPOT}.git HEAD:main`,
  );
  console.log("Site envoyé (branche main).");
  const pages = await api("GET", `/repos/${COMPTE}/${DEPOT}/pages`);
  if (pages.statut === 404) {
    const p = await api("POST", `/repos/${COMPTE}/${DEPOT}/pages`, {
      source: { branch: "main", path: "/" },
    });
    if (p.statut !== 201 && p.statut !== 409)
      // 409 : déjà actif
      arreter(
        `activation de Pages refusée (${p.statut}) ${JSON.stringify(p.json)}`,
      );
  }
  console.log("GitHub Pages actif. Attente du site (jusqu’à 10 min)…");
  const empreinte = sh("git rev-parse --short HEAD");
  // En ligne = exactement la page envoyée (l'ancienne reste servie une minute ou plus après l'envoi).
  const attendu = {};
  for (const f of ["index.html", "sitemap.xml"])
    attendu[f] = sh(`git show HEAD:${f}`).replace(/\r/g, "").trim();
  const pareil = async (f) => {
    const adresse = ADRESSE.replace(/\/?$/, "/") + (f === "index.html" ? "" : f);
    const r = await fetch(`${adresse}?v=${Date.now()}`, { cache: "no-store" }).catch(() => null);
    return !!r?.ok && (await r.text()).replace(/\r/g, "").trim() === attendu[f];
  };
  for (let i = 0; i < 60; i++) {
    if ((await pareil("index.html")) && (await pareil("sitemap.xml"))) {
      console.log(`Site en ligne : ${ADRESSE} (version ${empreinte}).`);
      break;
    }
    if (i === 59)
      arreter(
        "le site ne répond pas après 10 minutes (regarder l’onglet Actions du dépôt).",
      );
    await new Promise((ok) => setTimeout(ok, 10000));
  }

  // 4. Adresse du site sur la page GitHub du programme.
  const h = await api("PATCH", `/repos/${COMPTE}/unipos-plan`, {
    homepage: ADRESSE,
  });
  console.log(
    h.statut === 200
      ? "Adresse du site mise sur la page du programme."
      : `Adresse du site non mise (${h.statut}).`,
  );
  console.log("Ensuite : SITE=https://uniposplan-eng.github.io node essai.mjs");
}
