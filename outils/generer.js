// Génère les pages du site.
// - Accueil : contenu/accueil.html (maquette), adresses du site complétées.
// - Pages légales : textes Markdown de contenu/, dans la mise en page de la maquette.
// - Support, /telecharger, 404, sitemap.xml, robots.txt.
// Usage : node outils/generer.js   (depuis la racine du site)
// Le jour où un nom de domaine est ajouté, change ADRESSE_SITE puis relance le script.
const fs = require('fs');
const path = require('path');

const ADRESSE_SITE = 'https://rezo-app.github.io/';
const RACINE = path.join(__dirname, '..');
const ANNEE = new Date().getFullYear();
const LOGO = '<svg viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill="#0B3B83"/><circle cx="17" cy="17" r="3.4" fill="#fff"/><path d="M17 9.5a7.5 7.5 0 0 1 7.5 7.5M17 4.8A12.2 12.2 0 0 1 29.2 17" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M17 24.5A7.5 7.5 0 0 1 9.5 17" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.6" stroke-linecap="round"/></svg>';
const RETOUR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3.5v17a1 1 0 0 0 1.5.86l14.2-8.5a1 1 0 0 0 0-1.72L6.5 2.64A1 1 0 0 0 5 3.5z"/></svg>';
const TELEPHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="M12 18h.01"/></svg>';

const echappe = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ecrit = (chemin, contenu) => {
  const fichier = path.join(RACINE, chemin, chemin.endsWith('.html') ? '' : 'index.html');
  fs.mkdirSync(path.dirname(fichier), { recursive: true });
  fs.writeFileSync(fichier, contenu);
};

// ---------------------------------------------------------------- gabarit des pages secondaires
const page = ({ chemin, titre, description, indexer = true, corps, racine = '../' }) => `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${echappe(titre)}</title>
<meta name="description" content="${echappe(description)}">
${indexer ? '' : '<meta name="robots" content="noindex, follow">\n'}<link rel="canonical" href="${ADRESSE_SITE}${chemin}">
<meta name="theme-color" content="#0B3B83">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Rezo">
<meta property="og:title" content="${echappe(titre)}">
<meta property="og:description" content="${echappe(description)}">
<meta property="og:image" content="${ADRESSE_SITE}assets/apercu.png">
<link rel="icon" href="${racine}assets/marque/icone.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${racine}assets/marque/icone-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${racine}assets/style.css">
</head>
<body>
<header class="top scrolled">
  <div class="wrap">
    <a class="logo" href="${racine}" aria-label="Rezo, accueil"><img src="${racine}assets/marque/logo.svg" alt="Rezo" width="118" height="26"></a>
    <a class="btn btn-ink btn-sm" href="${racine}#telecharger" style="margin-left:auto">Télécharger</a>
  </div>
</header>
<main class="doc">
<a class="back" href="${racine}">${RETOUR}Retour à l'accueil</a>
${corps}
</main>
<footer class="foot">
  <div class="wrap">
    <div class="brand"><a class="logo" href="${racine}"><img src="${racine}assets/marque/logo.svg" alt="Rezo" width="118" height="26"></a><p>Rezo, l'appli des chauffeurs VTC et moto-taxi pour trouver les zones à forte demande.</p></div>
    <div><h4>Rezo</h4><ul><li><a href="${racine}">Accueil</a></li><li><a href="${racine}#faq">FAQ</a></li><li><a href="${racine}support/">Support</a></li></ul></div>
    <div><h4>Légal</h4><ul><li><a href="${racine}mentions-legales/">Mentions légales</a></li><li><a href="${racine}confidentialite/">Confidentialité</a></li><li><a href="${racine}cgu/">Conditions d'utilisation</a></li><li><a href="${racine}supprimer-mon-compte/">Supprimer mon compte</a></li></ul></div>
    <p class="copy">© ${ANNEE} Rezo, édité par KM PART. Rezo n'est affilié à aucune plateforme de VTC.</p>
  </div>
</footer>
<script src="${racine}assets/stores.js"></script>
</body>
</html>
`;

// ---------------------------------------------------------------- accueil
const accueil = fs.readFileSync(path.join(RACINE, 'contenu', 'accueil.html'), 'utf8')
  .split('https://VOTRE-DOMAINE.fr/').join(ADRESSE_SITE);
ecrit('index.html', accueil);

// ---------------------------------------------------------------- pages légales (Markdown simple → HTML)
const enLigne = (t) =>
  echappe(t)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|\s)(www\.cnil\.fr)/g, '$1<a href="https://www.cnil.fr">$2</a>')
    .replace(/rezo\.app\.fr@gmail\.com/g, '<a href="mailto:rezo.app.fr@gmail.com">rezo.app.fr@gmail.com</a>')
    .replace(/« Supprimer mon compte »/g, '<a href="../supprimer-mon-compte/">« Supprimer mon compte »</a>');

const versHtml = (md) => {
  const sortie = [];
  let liste = null;
  let titre = '';
  const ferme = () => { if (liste) { sortie.push(liste === 'ol' ? '</ol>' : '</ul>'); liste = null; } };
  for (const ligne of md.split(/\r?\n/)) {
    let m;
    if ((m = ligne.match(/^# (.+)$/))) { ferme(); titre = m[1]; sortie.push(`<h1>${enLigne(m[1])}</h1>`); }
    else if ((m = ligne.match(/^## (.+)$/))) { ferme(); sortie.push(`<h2>${enLigne(m[1])}</h2>`); }
    else if ((m = ligne.match(/^- (.+)$/))) { if (liste !== 'ul') { ferme(); sortie.push('<ul>'); liste = 'ul'; } sortie.push(`<li>${enLigne(m[1])}</li>`); }
    else if ((m = ligne.match(/^\d+\. (.+)$/))) { if (liste !== 'ol') { ferme(); sortie.push('<ol class="steps-list">'); liste = 'ol'; } sortie.push(`<li>${enLigne(m[1])}</li>`); }
    else if (ligne.trim() === '') { ferme(); }
    else if ((m = ligne.match(/^Dernière mise à jour : (.+)$/))) { ferme(); sortie.push(`<p class="upd">Dernière mise à jour : ${enLigne(m[1])}</p>`); }
    else { ferme(); sortie.push(`<p>${enLigne(ligne)}</p>`); }
  }
  ferme();
  return { titre, html: sortie.join('\n') };
};

const LEGALES = [
  ['1-confidentialite.md', 'confidentialite/', 'Comment Rezo utilise et protège tes données : position, profil, clients, abonnement, durées de conservation et droits.'],
  ['2-supprimer-mon-compte.md', 'supprimer-mon-compte/', "Supprimer ton compte Rezo et tes données, depuis l'application ou par e-mail."],
  ['3-conditions-utilisation.md', 'cgu/', "Conditions d'utilisation de l'application Rezo et de l'abonnement Rezo Pro."],
  ['4-mentions-legales.md', 'mentions-legales/', "Éditeur et hébergeurs de l'application Rezo et de ce site."],
];
const incomplet = (md) => /\[[A-ZÉÈ ]{3,}/.test(md);
const indexees = ['', 'support/'];

for (const [source, chemin, description] of LEGALES) {
  const md = fs.readFileSync(path.join(RACINE, 'contenu', source), 'utf8');
  const { titre, html } = versHtml(md);
  if (!incomplet(md)) indexees.push(chemin);
  ecrit(chemin, page({ chemin, titre: `${titre} | Rezo`, description, indexer: !incomplet(md), corps: html }));
}

// ---------------------------------------------------------------- support
ecrit('support/', page({
  chemin: 'support/',
  titre: 'Support | Rezo',
  description: "Besoin d'aide avec Rezo ? Contacte le support ou trouve une réponse rapide.",
  corps: `<h1>Support</h1>
<p class="upd">Une question, un problème, une idée ? Écris-nous.</p>
<div class="box"><b>Contact</b><a href="mailto:rezo.app.fr@gmail.com">rezo.app.fr@gmail.com</a></div>
<p>Pour aller plus vite, indique ton modèle de téléphone et joins une capture d'écran si possible. Depuis l'app : Paramètres, Aide et contact.</p>
<h2>Réponses rapides</h2>
<h3 style="font-size:18px;margin:24px 0 6px">Résilier mon abonnement</h3>
<p>Sur Android : Google Play, ton profil, Paiements et abonnements, Abonnements, Rezo. Sur iPhone : Réglages, ton nom, Abonnements, Rezo. Tu gardes l'accès jusqu'à la fin de la période payée.</p>
<h3 style="font-size:18px;margin:24px 0 6px">J'ai changé de téléphone</h3>
<p>Connecte-toi avec le même compte Google, puis appuie sur « Restaurer mes achats » dans Paramètres.</p>
<h3 style="font-size:18px;margin:24px 0 6px">Les zones ne s'affichent pas</h3>
<p>Vérifie que Rezo a l'autorisation d'accéder à ta position et que tu as une connexion Internet, puis relance un scan. Rezo couvre l'Île-de-France.</p>
<h3 style="font-size:18px;margin:24px 0 6px">Supprimer mon compte</h3>
<p>Tout est expliqué sur la page <a href="../supprimer-mon-compte/">Supprimer mon compte</a>.</p>`,
}));

// ---------------------------------------------------------------- /telecharger : le bon store selon le téléphone
ecrit('telecharger/', page({
  chemin: 'telecharger/',
  titre: 'Télécharger Rezo',
  description: "Télécharge Rezo sur Google Play ou l'App Store.",
  indexer: false,
  corps: `<h1>Télécharger Rezo</h1>
<p class="upd">Sur téléphone, tu es redirigé automatiquement vers ton store dès que l'app y est disponible.</p>
<div class="stores" style="margin:0">
  <a class="store" href="#" data-store="android">${PLAY}<span><small>Disponible sur</small><b>Google Play</b></span></a>
  <a class="store" href="#" data-store="ios">${TELEPHONE}<span><small>Télécharger dans</small><b>l'App Store</b></span></a>
</div>
<script>
  (function () {
    var s = window.REZO_STORES || {};
    var ua = navigator.userAgent || '';
    var cible = /android/i.test(ua) ? s.android : /iphone|ipad|ipod/i.test(ua) ? s.ios : null;
    if (cible && cible.disponible) window.location.replace(cible.url);
  })();
</script>`,
}).replace('<script src="../assets/stores.js"></script>\n</body>', '</body>').replace('<main class="doc">', '<script src="../assets/stores.js"></script>\n<main class="doc">'));

// ---------------------------------------------------------------- 404
ecrit('404.html', page({
  chemin: '404.html',
  racine: ADRESSE_SITE,
  titre: 'Page introuvable | Rezo',
  description: "Cette page n'existe pas.",
  indexer: false,
  corps: `<h1>Page introuvable</h1>
<p class="upd">Cette page n'existe pas ou a été déplacée.</p>
<p><a class="btn btn-ink" href="${ADRESSE_SITE}">Retour à l'accueil</a></p>`,
}));

// ---------------------------------------------------------------- référencement
fs.writeFileSync(path.join(RACINE, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexees.map((c) => `  <url><loc>${ADRESSE_SITE}${c}</loc></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(RACINE, 'robots.txt'), `User-agent: *
Allow: /
Sitemap: ${ADRESSE_SITE}sitemap.xml
`);

console.log(`Pages générées. Indexées : ${indexees.map((c) => '/' + c).join(', ')}`);
