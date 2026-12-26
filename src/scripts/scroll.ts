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

// Parts of the page appear once, when they are first scrolled into view.
// They are only hidden from here, so everything shows if this script doesn't run.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting && boundingClientRect.top > 0) continue;
        target.classList.add('seen');
        observer.unobserve(target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' }
  );
  document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
  root.classList.add('reveal');
}

export {};
