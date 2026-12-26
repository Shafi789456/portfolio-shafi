const root = document.documentElement;

// The heartbeat line in the navbar follows how far the page is scrolled.
let queued = false;
const update = () => {
  queued = false;
  const distance = root.scrollHeight - window.innerHeight;
  root.style.setProperty('--scrolled', distance > 0 ? String(Math.min(window.scrollY / distance, 1)) : '0');
};
const queue = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
};
window.addEventListener('scroll', queue, { passive: true });
window.addEventListener('resize', queue);
update();

// Parts of the page appear as they are scrolled into view. Scrolling back up past them resets
// them, so they play again on the way down. They are only hidden from here, so everything
// shows if this script doesn't run.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const parts = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        const below = !isIntersecting && boundingClientRect.top > 0;
        // Never hide a form that someone is filling in.
        if (below && target.contains(document.activeElement)) continue;
        target.classList.toggle('seen', !below);
      }
    },
    { rootMargin: '0px 0px -10% 0px' }
  );
  document.querySelectorAll('[data-reveal]').forEach((element) => parts.observe(element));
  root.classList.add('reveal');

  // The stethoscope draws itself again each time the top of the page comes back.
  const drawings = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) target.classList.toggle('away', !isIntersecting);
  });
  document.querySelectorAll('[data-replay]').forEach((element) => drawings.observe(element));
}

export {};
