const form = document.querySelector<HTMLFormElement>('#contact-form');
const button = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
const notice = form?.querySelector<HTMLElement>('[role="status"]');

if (form && button && notice) {
  // Without this script the form still sends, and Web3Forms shows its own page.
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    notice.textContent = form.dataset.sending ?? '';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
        signal: AbortSignal.timeout(20_000)
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Not accepted');

      form.reset();
      notice.textContent = form.dataset.sent ?? '';
    } catch {
      // What was typed stays in the form, so it can be sent again.
      notice.textContent = form.dataset.failed ?? '';
    } finally {
      button.disabled = false;
    }
  });
}

// Makes this file a module, so its names stay private to it.
// Clicking the email copies it and says so. If copying is blocked, the mail app opens instead.
const copied = document.querySelector<HTMLElement>('#copied');
let hideCopied = 0;

document.querySelector<HTMLAnchorElement>('[data-copy]')?.addEventListener('click', async (event) => {
  const link = event.currentTarget as HTMLAnchorElement;
  event.preventDefault();
  try {
    await navigator.clipboard.writeText(link.dataset.copy ?? '');
  } catch {
    window.location.href = link.href;
    return;
  }
  const label = copied?.querySelector('span');
  if (!copied || !label) return;
  label.textContent = copied.dataset.text ?? '';
  copied.classList.add('shown');
  clearTimeout(hideCopied);
  hideCopied = window.setTimeout(() => {
    copied.classList.remove('shown');
    // Emptied once hidden, so that a screen reader announces it again next time.
    hideCopied = window.setTimeout(() => (label.textContent = ''), 300);
  }, 3000);
});

export {};
