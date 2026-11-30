// Liens vers les stores. Passe `disponible` à true le jour où l'app est publiée sur ce store :
// les boutons deviennent des liens, et /telecharger redirige vers le bon store.
window.REZO_STORES = {
  android: { disponible: false, url: 'https://play.google.com/store/apps/details?id=fr.rezo.app' },
  ios: { disponible: false, url: 'https://apps.apple.com/fr/app/rezo' },
};

(function () {
  var stores = window.REZO_STORES;
  document.querySelectorAll('[data-store]').forEach(function (bouton) {
    var store = stores[bouton.getAttribute('data-store')];
    if (!store) return;
    var petit = bouton.querySelector('small');
    if (store.disponible) {
      bouton.setAttribute('href', store.url);
      bouton.setAttribute('rel', 'noopener');
    } else {
      bouton.setAttribute('aria-disabled', 'true');
      bouton.removeAttribute('href');
      if (petit) petit.textContent = 'Bientôt sur';
    }
  });
})();
