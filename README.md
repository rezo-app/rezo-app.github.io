# Rezo : site vitrine

Site statique de présentation de l'application Rezo, publié avec GitHub Pages.

- Pages générées par `node outils/generer.js`, à partir des gabarits du script et des textes légaux de `contenu/`.
- Après une modification d'un texte de `contenu/` ou du script : relancer le script, puis commiter.
- Le jour où l'app est publiée : passer `disponible` à `true` dans `assets/stores.js`.
- Nom de domaine : changer `ADRESSE_SITE` dans `outils/generer.js`, relancer le script, ajouter le domaine dans Settings, Pages.
