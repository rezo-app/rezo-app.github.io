// Liens vers les stores. Les boutons s'affichent toujours comme disponibles. Passe `disponible`
// à true le jour où l'app est publiée sur ce store : les boutons mènent alors au store, et
// /telecharger y redirige. D'ici là, ils gardent leur lien de la page (section Télécharger).
window.REZO_STORES = {
  android: { disponible: false, url: 'https://play.google.com/store/apps/details?id=fr.rezo.app' },
  ios: { disponible: false, url: 'https://apps.apple.com/fr/app/rezo' },
};

(function () {
  var stores = window.REZO_STORES;
  document.querySelectorAll('[data-store]').forEach(function (bouton) {
    var store = stores[bouton.getAttribute('data-store')];
    if (!store) return;
    if (!store.disponible) return;
    bouton.setAttribute('href', store.url);
    bouton.setAttribute('rel', 'noopener');
  });
})();
