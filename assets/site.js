(function () {
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  var divisionPages = ['electrical.html', 'fabrication.html', 'civil.html'];

  document.querySelectorAll('[data-nav]').forEach(function (link) {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('is-active');
    }
  });

  if (divisionPages.indexOf(currentPage) !== -1) {
    document.querySelectorAll('[data-nav-group="divisions"]').forEach(function (element) {
      element.classList.add('is-active');
    });
  }

  var menuButton = document.getElementById('mobile-menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function () {
      mobileMenu.classList.toggle('hidden');
      menuButton.setAttribute('aria-expanded', String(!mobileMenu.classList.contains('hidden')));
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var revealTargets = document.querySelectorAll('.reveal');
  if (!revealTargets.length) {
    return;
  }

  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach(function (element) {
      element.classList.add('visible');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries, io) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealTargets.forEach(function (element) {
    observer.observe(element);
  });
})();
