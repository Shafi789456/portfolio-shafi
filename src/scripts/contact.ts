const form = document.querySelector<HTMLFormElement>('#contact-form');
const button = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
const notice = form?.querySelector<HTMLElement>('[role="status"]');

if (form && button && notice) {
  // Without this script the form still sends, and Web3Forms shows its own page.
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    notice.textContent = 'Sending…';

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
      notice.textContent = 'Message sent. Thank you.';
    } catch {
      // What was typed stays in the form, so it can be sent again.
      notice.textContent = "Your message wasn't sent. Check your connection and try again.";
    } finally {
      button.disabled = false;
    }
  });
}

// Makes this file a module, so its names stay private to it.
export {};
