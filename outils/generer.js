// Génère les pages du site à partir des gabarits ci-dessous et des textes de `contenu/`.
// Usage : node outils/generer.js   (depuis la racine du site)
// Le jour où un nom de domaine est ajouté, change ADRESSE_SITE puis relance le script.
const fs = require('fs');
const path = require('path');

const ADRESSE_SITE = 'https://hamid-1998-a.github.io/rezo/';
const RACINE = path.join(__dirname, '..');
const ANNEE = new Date().getFullYear();

// ---------------------------------------------------------------- pictogrammes (traits, 24 px)
const picto = (contenu) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${contenu}</svg>`;
const PICTOS = {
  radar: picto('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12l6-6"/>'),
  clients: picto('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18.5 14.8c1.6.8 2.6 2.6 3 5.2"/>'),
  chiffre: picto('<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>'),
  android: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.6 2.3a1 1 0 0 0-.4.8v17.8a1 1 0 0 0 .4.8l9.5-9.7L3.6 2.3Zm10.9 8.3 2.7-2.8L5.4 1.1l9.1 9.5Zm0 2.8-9.1 9.5 11.8-6.7-2.7-2.8Zm5.6-4.3-2.6-1.5-3 3 3 3 2.6-1.5a1.7 1.7 0 0 0 0-3Z"/></svg>',
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.8-3.2-.8-1.6 0-3.1 1-4 2.5-1.7 3-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4Z"/></svg>',
};

// ---------------------------------------------------------------- morceaux communs
const echappe = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const boutonsStores = () => `
          <div class="stores">
            <a class="bouton bouton-principal" data-store="android" aria-disabled="true">
              ${PICTOS.android}
              <span><span class="petit">Bientôt sur</span><span class="grand">Google Play</span></span>
            </a>
            <a class="bouton bouton-secondaire" data-store="ios" aria-disabled="true">
              ${PICTOS.apple}
              <span><span class="petit">Bientôt sur</span><span class="grand">l’App Store</span></span>
            </a>
          </div>`;

const page = ({ chemin, titre, description, indexer = true, corps, jsonLd = [], racine }) => `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${echappe(titre)}</title>
  <meta name="description" content="${echappe(description)}">
  ${indexer ? '' : '<meta name="robots" content="noindex, follow">'}
  <link rel="canonical" href="${ADRESSE_SITE}${chemin}">
  <meta name="theme-color" content="#0B3B83">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:site_name" content="Rezo">
  <meta property="og:title" content="${echappe(titre)}">
  <meta property="og:description" content="${echappe(description)}">
  <meta property="og:url" content="${ADRESSE_SITE}${chemin}">
  <meta property="og:image" content="${ADRESSE_SITE}assets/apercu.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${racine}assets/logo.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${racine}assets/style.css">
${jsonLd.map((d) => `  <script type="application/ld+json">${JSON.stringify(d)}</script>`).join('\n')}
</head>
<body>
  <header class="entete">
    <div class="conteneur">
      <a class="marque" href="${racine || './'}"><img src="${racine}assets/logo.svg" alt="" width="32" height="32">Rezo</a>
      <nav aria-label="Navigation principale">
        <a class="facultatif" href="${racine}#fonctions">Fonctions</a>
        <a class="facultatif" href="${racine}#prix">Prix</a>
        <a href="${racine}#questions">Questions</a>
      </nav>
    </div>
  </header>
  <main>
${corps}
  </main>
  <footer class="pied">
    <div class="conteneur">
      <p>Rezo, l’outil des VTC et moto-taxis. © ${ANNEE}</p>
      <nav aria-label="Informations légales">
        <a href="${racine}confidentialite/">Confidentialité</a>
        <a href="${racine}cgu/">Conditions d’utilisation</a>
        <a href="${racine}mentions-legales/">Mentions légales</a>
        <a href="${racine}supprimer-mon-compte/">Supprimer mon compte</a>
        <a href="mailto:rezo.app.fr@gmail.com">Contact</a>
      </nav>
    </div>
  </footer>
  <script src="${racine}assets/stores.js"></script>
</body>
</html>
`;

// ---------------------------------------------------------------- accueil
const QUESTIONS = [
  ['À qui s’adresse Rezo ?',
    'Aux chauffeurs VTC et moto-taxi indépendants qui veulent passer moins de temps à attendre entre deux courses, et gérer leurs clients privés sans tableau ni carnet.'],
  ['Où fonctionne Rezo ?',
    'Dans toute l’Île-de-France : Paris, petite et grande couronne, aéroports de Roissy et d’Orly, et les grands sites juste au-delà comme le Parc Astérix.'],
  ['D’où viennent les zones à forte demande ?',
    'Rezo croise plus de 7 500 lieux (gares, aéroports, quartiers de bureaux, hôtels, salles de spectacle, boîtes de nuit, hôpitaux, quartiers résidentiels…) avec leurs horaires de pointe, les événements et les départs en vacances. Les niveaux sont recalculés toutes les 5 minutes. Ce sont des estimations : elles t’aident à choisir où te placer, sans garantie de course.'],
  ['Rezo m’autorise-t-il à prendre des clients dans la rue ?',
    'Non. Rezo t’aide à te positionner au bon endroit au bon moment. Pour un VTC, la prise en charge se fait toujours sur réservation, comme le prévoit la réglementation.'],
  ['Combien coûte Rezo ?',
    'Le compte gratuit permet de gérer 10 courses par mois et 5 clients. Rezo Pro coûte 12,80 € par mois ou 98,80 € par an, avec 3 jours d’essai gratuit. L’abonnement se résilie à tout moment depuis le store.'],
  ['Que deviennent mes données ?',
    'Elles sont hébergées dans l’Union européenne, ne sont jamais vendues et ne servent à aucune publicité. Ta position n’est utilisée que pendant le scan et n’est pas enregistrée. Tu peux exporter ou supprimer tes données à tout moment.'],
];

const ZONES_ECRAN = [
  ['Gare du Nord', 'Arrivées TGV et Eurostar', 'rush', 'Rush', '0,4 km'],
  ['Opéra, Haussmann', 'Sorties de bureaux', 'chaud', 'Chaud', '1,2 km'],
  ['Hôtels Cadet', 'Départs vers les aéroports', 'anime', 'Animé', '0,8 km'],
  ['Quartier Poissonnière', 'Départs en soirée', 'actif', 'Actif', '0,3 km'],
];

const accueil = page({
  chemin: '',
  racine: '',
  titre: 'Rezo : les zones à forte demande pour VTC et moto-taxi en Île-de-France',
  description: 'Ne perds pas de temps entre 2 courses. Rezo te montre les zones à forte demande près de toi et gère tes clients privés en un clic. Pour les chauffeurs VTC et moto-taxi.',
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: 'Rezo',
      operatingSystem: 'Android, iOS',
      applicationCategory: 'BusinessApplication',
      description: 'Zones à forte demande et gestion des clients privés pour les chauffeurs VTC et moto-taxi en Île-de-France.',
      inLanguage: 'fr',
      offers: [
        { '@type': 'Offer', name: 'Rezo Pro mensuel', price: '12.80', priceCurrency: 'EUR' },
        { '@type': 'Offer', name: 'Rezo Pro annuel', price: '98.80', priceCurrency: 'EUR' },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: QUESTIONS.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })),
    },
  ],
  corps: `
    <section class="hero">
      <div class="conteneur">
        <div>
          <p class="surtitre">L’outil des VTC et moto-taxis</p>
          <h1>Ne perds pas de temps entre 2 courses</h1>
          <p class="accroche">Rezo te montre les zones à forte demande autour de toi, gère tes clients privés en un clic et suit ton chiffre d’affaires. Partout en Île-de-France.</p>
${boutonsStores()}
          <p class="mention">Gratuit pour commencer. Rezo Pro : 3 jours d’essai offerts.</p>
        </div>
        <div class="telephone" aria-label="Aperçu de l’application : la carte et la liste des zones" role="img">
          <div class="ecran">
            <div class="carte-plan" aria-hidden="true">
              <span class="zone-plan" style="left:8%;top:10%;width:110px;height:110px;background:#7f1d1d"></span>
              <span class="zone-plan" style="left:58%;top:14%;width:90px;height:90px;background:#c62828"></span>
              <span class="zone-plan" style="left:55%;top:62%;width:80px;height:80px;background:#d9580b"></span>
              <span class="point-plan" style="left:24%;top:30%;background:#7f1d1d"></span>
              <span class="point-plan" style="left:70%;top:31%;background:#c62828"></span>
              <span class="point-plan" style="left:66%;top:75%;background:#d9580b"></span>
              <span class="point-plan" style="left:30%;top:78%;background:#f2c200"></span>
              <span class="moi"></span>
            </div>
            <div class="liste-ecran" aria-hidden="true">
              <p class="titre-ecran">Zones chaudes</p>
              <p class="sous-titre-ecran">Rayon 10 km</p>
${ZONES_ECRAN.map(([nom, raison, classe, niveau, km]) => `              <div class="ligne-zone"><div><strong>${nom}</strong><span>${raison} · <span class="chiffres">${km}</span></span></div><span class="puce ${classe}">${niveau}</span></div>`).join('\n')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="fonctions" class="teintee">
      <div class="conteneur">
        <h2>Gagne plus sur chaque heure au volant</h2>
        <p class="intro">Moins d’attente à vide, plus de clients réguliers : Rezo réunit dans une seule app ce qui te fait gagner du temps.</p>
        <div class="grille">
          <article class="carte">
            <div class="pictogramme">${PICTOS.radar}</div>
            <h3>Les zones qui paient, près de toi</h3>
            <p>Gares, aéroports, sorties de bureaux, hôtels, spectacles, boîtes de nuit : un scan te montre où la demande monte autour de toi, avec la raison et l’heure de fin du pic.</p>
          </article>
          <article class="carte">
            <div class="pictogramme">${PICTOS.clients}</div>
            <h3>Tes clients privés en un clic</h3>
            <p>Fiches clients, adresses favorites, courses à venir et rappels : tes réservations directes restent organisées, sans carnet ni tableau.</p>
          </article>
          <article class="carte">
            <div class="pictogramme">${PICTOS.chiffre}</div>
            <h3>Ton chiffre d’affaires en clair</h3>
            <p>Ta journée, ta semaine et ton mois en un coup d’œil, avec ton objectif mensuel. Tu sais où tu en es.</p>
          </article>
        </div>
      </div>
    </section>

    <section>
      <div class="conteneur">
        <h2>Comment ça marche</h2>
        <p class="intro">Trois gestes, garé, avant de repartir.</p>
        <div class="grille">
          <article class="carte"><div class="etape">1</div><h3>Lance un scan</h3><p>Rezo repère les zones actives dans ton rayon, des plus proches aux plus demandées.</p></article>
          <article class="carte"><div class="etape">2</div><h3>Choisis ta zone</h3><p>Chaque zone affiche son niveau, la raison de la demande, la distance et le temps de trajet.</p></article>
          <article class="carte"><div class="etape">3</div><h3>Vas-y</h3><p>« Y aller » ouvre Waze ou Google Maps directement vers la zone.</p></article>
        </div>
      </div>
    </section>

    <section class="teintee">
      <div class="conteneur">
        <h2>Quatre niveaux de demande</h2>
        <p class="intro">Recalculés toutes les 5 minutes, de jour comme de nuit.</p>
        <ul class="niveaux">
          <li class="puce rush">Rush</li>
          <li class="puce chaud">Chaud</li>
          <li class="puce anime">Animé</li>
          <li class="puce actif">Actif</li>
        </ul>
        <div class="chiffres-cles">
          <div><strong>7 500+</strong><span>lieux suivis en Île-de-France</span></div>
          <div><strong>5 min</strong><span>entre deux mises à jour</span></div>
          <div><strong>24 h / 24</strong><span>matin, sorties de bureaux, soirées et nuits</span></div>
          <div><strong>0 pub</strong><span>et aucune donnée vendue</span></div>
        </div>
      </div>
    </section>

    <section id="prix">
      <div class="conteneur">
        <h2>Prix</h2>
        <p class="intro">Commence gratuitement. Passe à Rezo Pro quand tu veux, résiliable à tout moment.</p>
        <div class="prix">
          <article class="carte">
            <h3>Gratuit</h3>
            <p class="montant">0 €</p>
            <ul class="liste-coches">
              <li>10 courses par mois</li>
              <li>5 clients privés</li>
              <li>Chiffre d’affaires de la semaine</li>
            </ul>
          </article>
          <article class="carte mise-en-avant">
            <h3>Rezo Pro</h3>
            <p class="montant">12,80 € <small>par mois</small></p>
            <p class="chiffres">ou 98,80 € par an, soit 35 % d’économie</p>
            <ul class="liste-coches">
              <li>Zones à forte demande en illimité</li>
              <li>Courses et clients illimités</li>
              <li>Chiffre d’affaires complet et objectif</li>
              <li>3 jours d’essai gratuit</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section id="questions" class="teintee">
      <div class="conteneur">
        <h2>Questions fréquentes</h2>
        <div class="questions">
${QUESTIONS.map(([q, r]) => `          <details><summary>${q}</summary><p>${r}</p></details>`).join('\n')}
        </div>
      </div>
    </section>

    <section>
      <div class="conteneur">
        <h2>Prêt à rouler malin ?</h2>
        <p class="intro">Télécharge Rezo et lance ton premier scan.</p>
${boutonsStores()}
      </div>
    </section>`,
});

// ---------------------------------------------------------------- pages légales (Markdown simple → HTML)
const enLigne = (t) =>
  echappe(t)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|\s)(www\.cnil\.fr)/g, '$1<a href="https://www.cnil.fr">$2</a>')
    .replace(/rezo\.app\.fr@gmail\.com/g, '<a href="mailto:rezo.app.fr@gmail.com">rezo.app.fr@gmail.com</a>')
    .replace(/« Supprimer mon compte »/g, '<a href="../supprimer-mon-compte/">« Supprimer mon compte »</a>');

const versHtml = (md) => {
  const lignes = md.split(/\r?\n/);
  const sortie = [];
  let liste = null;
  const fermeListe = () => { if (liste) { sortie.push(`</${liste}>`); liste = null; } };
  let titre = '';
  for (const ligne of lignes) {
    let m;
    if ((m = ligne.match(/^# (.+)$/))) { fermeListe(); titre = m[1]; sortie.push(`<h1>${enLigne(m[1])}</h1>`); }
    else if ((m = ligne.match(/^## (.+)$/))) { fermeListe(); sortie.push(`<h2>${enLigne(m[1])}</h2>`); }
    else if ((m = ligne.match(/^- (.+)$/))) { if (liste !== 'ul') { fermeListe(); sortie.push('<ul>'); liste = 'ul'; } sortie.push(`<li>${enLigne(m[1])}</li>`); }
    else if ((m = ligne.match(/^\d+\. (.+)$/))) { if (liste !== 'ol') { fermeListe(); sortie.push('<ol>'); liste = 'ol'; } sortie.push(`<li>${enLigne(m[1])}</li>`); }
    else if (ligne.trim() === '') { fermeListe(); }
    else if ((m = ligne.match(/^Dernière mise à jour : (.+)$/))) { fermeListe(); sortie.push(`<p class="date">Dernière mise à jour : ${enLigne(m[1])}</p>`); }
    else { fermeListe(); sortie.push(`<p>${enLigne(ligne)}</p>`); }
  }
  fermeListe();
  return { titre, html: sortie.join('\n') };
};

const LEGALES = [
  ['1-confidentialite.md', 'confidentialite/', 'Comment Rezo utilise et protège tes données : position, profil, clients, abonnement, durées de conservation et droits.'],
  ['2-supprimer-mon-compte.md', 'supprimer-mon-compte/', 'Supprimer ton compte Rezo et tes données, depuis l’application ou par e-mail.'],
  ['3-conditions-utilisation.md', 'cgu/', 'Conditions d’utilisation de l’application Rezo et de l’abonnement Rezo Pro.'],
  ['4-mentions-legales.md', 'mentions-legales/', 'Éditeur et hébergeurs de l’application Rezo et de ce site.'],
];

const ecrit = (chemin, contenu) => {
  const fichier = path.join(RACINE, chemin, chemin.endsWith('.html') ? '' : 'index.html');
  fs.mkdirSync(path.dirname(fichier), { recursive: true });
  fs.writeFileSync(fichier, contenu);
};

ecrit('index.html', accueil);

for (const [source, chemin, description] of LEGALES) {
  const md = fs.readFileSync(path.join(RACINE, 'contenu', source), 'utf8');
  const { titre, html } = versHtml(md);
  // Pas d'indexation tant que les informations de la société ne sont pas remplies.
  const incomplet = /\[[A-ZÉÈ ]{3,}/.test(md);
  ecrit(chemin, page({
    chemin,
    racine: '../',
    titre: `${titre} | Rezo`,
    description,
    indexer: !incomplet,
    corps: `    <article class="page-texte"><div class="conteneur">\n${html}\n    </div></article>`,
  }));
}

// ---------------------------------------------------------------- /telecharger : le bon store selon le téléphone
ecrit('telecharger/', page({
  chemin: 'telecharger/',
  racine: '../',
  titre: 'Télécharger Rezo',
  description: 'Télécharge Rezo sur Google Play ou l’App Store.',
  corps: `    <article class="page-texte"><div class="conteneur">
      <h1>Télécharger Rezo</h1>
      <p class="accroche">Choisis ton store. Sur téléphone, tu es redirigé automatiquement dès que l’app y est disponible.</p>
${boutonsStores()}
    </div></article>
    <script>
      (function () {
        var stores = window.REZO_STORES || {};
        var ua = navigator.userAgent || '';
        var cible = /android/i.test(ua) ? stores.android : /iphone|ipad|ipod/i.test(ua) ? stores.ios : null;
        if (cible && cible.disponible) window.location.replace(cible.url);
      })();
    </script>`,
}).replace('<script src="../assets/stores.js"></script>\n</body>', '</body>').replace('<main>', '<script src="../assets/stores.js"></script>\n  <main>'));

// ---------------------------------------------------------------- 404
ecrit('404.html', page({
  chemin: '404.html',
  racine: ADRESSE_SITE,
  titre: 'Page introuvable | Rezo',
  description: 'Cette page n’existe pas.',
  indexer: false,
  corps: `    <article class="page-texte"><div class="conteneur">
      <h1>Page introuvable</h1>
      <p>Cette page n’existe pas ou a été déplacée.</p>
      <p><a class="bouton bouton-principal" href="${ADRESSE_SITE}">Retour à l’accueil</a></p>
    </div></article>`,
}));

// ---------------------------------------------------------------- référencement
const indexees = ['', 'telecharger/', ...LEGALES.filter(([s]) => !/\[[A-ZÉÈ ]{3,}/.test(fs.readFileSync(path.join(RACINE, 'contenu', s), 'utf8'))).map(([, c]) => c)];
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
