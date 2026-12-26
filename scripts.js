document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-navigation');
  const navLinks = primaryNav ? primaryNav.querySelectorAll('.nav-link') : [];

  if (!navToggle || !primaryNav) return;

  const setMenuState = (isOpen) => {
    navToggle.setAttribute('aria-expanded', String(isOpen));
    primaryNav.classList.toggle('is-open', isOpen);
  };

  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    setMenuState(!isExpanded);
  });

  // Close mobile menu when a link is selected
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        setMenuState(false);
      }
    });
  });

  // Close mobile menu on Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      setMenuState(false);
      navToggle.focus();
    }
  });

  // Reset mobile menu state when resizing to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && primaryNav.classList.contains('is-open')) {
      setMenuState(false);
    }
  });
});