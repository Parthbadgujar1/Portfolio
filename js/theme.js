(() => {
  const root = document.documentElement;
  try {
    if (localStorage.getItem('pb-orbit') === 'light') root.dataset.theme = 'light';
  } catch {}
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.mode');
    function sync() {
      const light = root.dataset.theme === 'light';
      document.querySelector('meta[name=theme-color]').content = light ? '#f3f8ff' : '#050b18';
      toggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
      toggle.title = toggle.getAttribute('aria-label');
      window.dispatchEvent(new Event('palette'));
    }
    toggle.onclick = () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('pb-orbit', root.dataset.theme) } catch {}
      sync();
    };
    sync();
  });
})();
