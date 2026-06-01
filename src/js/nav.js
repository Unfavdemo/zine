/**
 * Sticky taped nav: mobile menu toggle + scroll spy via IntersectionObserver.
 */

export function initNav() {
  const nav = document.getElementById('main-nav');
  const toggle = document.getElementById('nav-toggle');
  const panel = document.getElementById('nav-panel');
  const links = document.querySelectorAll('.nav-link[data-section]');

  if (!nav || !links.length) return;

  // Mobile hamburger
  if (toggle && panel) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('hidden', expanded);
      panel.classList.toggle('flex', !expanded);
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
          toggle.setAttribute('aria-expanded', 'false');
          panel.classList.add('hidden');
          panel.classList.remove('flex');
        }
      });
    });
  }

  // Scroll spy
  const sections = [...links]
    .map((l) => document.getElementById(l.dataset.section))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((link) => {
          const active = link.dataset.section === id;
          link.classList.toggle('is-active', active);
          link.setAttribute('aria-current', active ? 'true' : 'false');
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
}
