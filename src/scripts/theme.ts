const root = document.documentElement;
const toggle = document.querySelector<HTMLButtonElement>('#theme-toggle');

if (toggle) {
  const sync = () => toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));

  toggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Storage can be blocked; the theme still changes for this page.
    }
    sync();
  });

  sync();
  toggle.hidden = false;
}
