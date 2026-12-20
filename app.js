(function () {
  const header = document.querySelector('[data-header]');
  const mobileNav = document.querySelector('.mobile-nav');

  function updateHeader() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
  }

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (mobileNav) {
    mobileNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        mobileNav.removeAttribute('open');
      }
    });

    document.addEventListener('click', function (event) {
      if (mobileNav.open && !mobileNav.contains(event.target)) {
        mobileNav.removeAttribute('open');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileNav.open) {
        mobileNav.removeAttribute('open');
        const summary = mobileNav.querySelector('summary');
        if (summary) summary.focus();
      }
    });
  }
})();
