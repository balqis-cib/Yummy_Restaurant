'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const faqButtons = document.querySelectorAll('[data-faq-button]');

  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('aria-controls');
      const targetPanel = targetId ? document.getElementById(targetId) : null;
      if (!targetPanel) {
        return;
      }

      const isExpanded = button.getAttribute('aria-expanded') === 'true';

      faqButtons.forEach((otherButton) => {
        const otherId = otherButton.getAttribute('aria-controls');
        const otherPanel = otherId ? document.getElementById(otherId) : null;
        otherButton.setAttribute('aria-expanded', 'false');
        const otherIcon = otherButton.querySelector('.faq-icon');
        if (otherIcon) {
          otherIcon.textContent = '+';
        }
        if (otherPanel) {
          otherPanel.hidden = true;
        }
      });

      if (!isExpanded) {
        button.setAttribute('aria-expanded', 'true');
        const icon = button.querySelector('.faq-icon');
        if (icon) {
          icon.textContent = '−';
        }
        targetPanel.hidden = false;
      }
    });
  });
});
