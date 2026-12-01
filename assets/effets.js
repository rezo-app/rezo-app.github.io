// Effets de la page d'accueil, inspirés de React Bits, en JavaScript simple.
// Rien ne bouge si le visiteur a demandé de réduire les animations.
(function () {
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var survol = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.documentElement.classList.add('fx');
  if (reduit) {
    document.documentElement.classList.add('fx-reduit');
    return;
  }

  // 1. Titre : chaque mot sort du flou, l'un après l'autre (« Blur Text »).
  var titre = document.querySelector('.hero h1');
  if (titre) {
    var mots = titre.textContent.trim().split(/\s+/);
    titre.setAttribute('aria-label', titre.textContent.trim());
    titre.innerHTML = mots
      .map(function (mot, i) {
        return '<span class="mot" aria-hidden="true" style="animation-delay:' + (0.08 + i * 0.07).toFixed(2) + 's">' + mot + '</span>';
      })
      .join(' ');
  }

  // 2. Sections et cartes qui apparaissent au défilement (« Fade Content », « Animated List »).
  var cibles = document.querySelectorAll('.head, .step, .feat, .signal, .plan, .faq details, .big, .cta h2, .cta p');
  cibles.forEach(function (el) {
    el.classList.add('apparait');
    var freres = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.transitionDelay = Math.min(freres, 5) * 70 + 'ms';
  });
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(
      function (entrees) {
        entrees.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    cibles.forEach(function (el) { obs.observe(el); });
  } else {
    cibles.forEach(function (el) { el.classList.add('visible'); });
  }

  // 3. Liste du téléphone : les zones arrivent en cascade.
  document.querySelectorAll('.sheet .row').forEach(function (ligne, i) {
    ligne.classList.add('cascade');
    ligne.style.animationDelay = (0.6 + i * 0.12).toFixed(2) + 's';
  });

  if (!survol) return;

  // 4. Téléphone qui s'incline légèrement sous la souris (« Tilted Card »).
  var visuel = document.querySelector('.hero-visual');
  var tel = document.querySelector('.hero .phone');
  if (visuel && tel) {
    visuel.addEventListener('mousemove', function (ev) {
      var r = visuel.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - 0.5;
      var y = (ev.clientY - r.top) / r.height - 0.5;
      tel.style.transform = 'perspective(1200px) rotateY(' + (x * 8).toFixed(2) + 'deg) rotateX(' + (-y * 6).toFixed(2) + 'deg)';
    });
    visuel.addEventListener('mouseleave', function () {
      tel.style.transform = '';
    });
  }

  // 5. Halo qui suit la souris sur les cartes (« Spotlight Card »).
  document.querySelectorAll('.feat, .step, .signal').forEach(function (carte) {
    carte.classList.add('spot');
    carte.addEventListener('mousemove', function (ev) {
      var r = carte.getBoundingClientRect();
      carte.style.setProperty('--sx', ev.clientX - r.left + 'px');
      carte.style.setProperty('--sy', ev.clientY - r.top + 'px');
    });
  });
})();
