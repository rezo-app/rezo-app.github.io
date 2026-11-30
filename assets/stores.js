// Liens vers les stores. Passe `disponible` à true le jour où l'app est publiée sur ce store :
// les boutons du site deviennent des liens, et /telecharger redirige vers le bon store.
window.REZO_STORES = {
  android: {
    disponible: false,
    url: 'https://play.google.com/store/apps/details?id=fr.rezo.app',
  },
  ios: {
    disponible: false,
    url: 'https://apps.apple.com/fr/app/rezo',
  },
};

(function () {
  var stores = window.REZO_STORES;
  document.querySelectorAll('[data-store]').forEach(function (bouton) {
    var store = stores[bouton.getAttribute('data-store')];
    if (!store || !store.disponible) return;
    bouton.setAttribute('href', store.url);
    bouton.removeAttribute('aria-disabled');
    var petit = bouton.querySelector('.petit');
    if (petit) petit.textContent = bouton.getAttribute('data-texte-dispo') || 'Disponible sur';
  });
})();
