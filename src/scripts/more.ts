// Each group of achievements shows its first entries, and a button shows the rest. They are only
// hidden from here, so every entry shows if this script doesn't run.
document.querySelectorAll<HTMLButtonElement>('button[data-more]').forEach((button) => {
  const list = document.getElementById(button.getAttribute('aria-controls')!)!;
  const label = button.querySelector('span')!;
  const rest = ([...list.children] as HTMLElement[]).slice(Number(button.dataset.shown));

  const show = (open: boolean) => {
    for (const entry of rest) {
      entry.hidden = !open;
      // Lets the entries come into focus as they open. See scroll.ts.
      if (open) entry.classList.remove('seen');
    }
    button.setAttribute('aria-expanded', String(open));
    label.textContent = (open ? button.dataset.fewer : button.dataset.more)!;
  };

  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    show(open);
    if (open) {
      // The new entries are above the button, so a keyboard or screen reader continues from there.
      rest[0].tabIndex = -1;
      rest[0].focus({ preventScroll: true });
    } else {
      button.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  });

  show(false);
  button.hidden = false;
});

// Makes this file a module, so its names stay private to it.
export {};
