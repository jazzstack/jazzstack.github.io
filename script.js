(() => {
  const body = document.body;
  const label = document.getElementById('mode-label');
  const sections = Array.from(document.querySelectorAll('[data-route]'));
  const storageKey = 'theme';

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) {}
    return 'dark';
  }

  function applyTheme(theme) {
    const dark = theme === 'dark';
    body.classList.toggle('dark', dark);
    label.textContent = dark ? 'light mode' : 'dark mode';
  }

  function toggleTheme() {
    const next = body.classList.contains('dark') ? 'light' : 'dark';
    try { localStorage.setItem(storageKey, next); } catch (_) {}
    applyTheme(next);
  }

  function showRoute(route) {
    const name = sections.some((s) => s.dataset.route === route) ? route : 'home';
    sections.forEach((section) => {
      section.classList.toggle('active', section.dataset.route === name);
    });
    window.scrollTo(0, 0);
  }

  function routeFromHash() {
    const hash = window.location.hash.replace(/^#/, '').trim();
    return hash || 'home';
  }

  label.addEventListener('click', toggleTheme);
  label.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleTheme();
    }
  });

  window.addEventListener('hashchange', () => showRoute(routeFromHash()));

  applyTheme(getPreferredTheme());
  showRoute(routeFromHash());
})();
