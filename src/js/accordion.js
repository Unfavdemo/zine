/**
 * Quick-facts accordions: toggle panels, keyboard support, optional one-open-per-group.
 */

export function initAccordions() {
  const groups = document.querySelectorAll('[data-accordion-group]');

  groups.forEach((group) => {
    const buttons = group.querySelectorAll('.zine-accordion-btn');

    buttons.forEach((btn) => {
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const setExpanded = (expanded) => {
        btn.setAttribute('aria-expanded', String(expanded));
        panel.hidden = !expanded;
        const icon = btn.querySelector('.accordion-icon');
        if (icon) icon.textContent = expanded ? '−' : '+';
      };

      btn.addEventListener('click', () => {
        const willExpand = btn.getAttribute('aria-expanded') !== 'true';

        // Collapse siblings in same group (one open at a time)
        if (willExpand) {
          buttons.forEach((other) => {
            if (other === btn) return;
            const otherPanelId = other.getAttribute('aria-controls');
            const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
            other.setAttribute('aria-expanded', 'false');
            if (otherPanel) otherPanel.hidden = true;
            const otherIcon = other.querySelector('.accordion-icon');
            if (otherIcon) otherIcon.textContent = '+';
          });
        }

        setExpanded(willExpand);
      });

      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
    });
  });
}
