(function () {
  const HIDDEN_CLASS = 'sa-hidden';
  const VISIBLE_CLASS = 'sa-visible';

  const style = document.createElement('style');
  style.textContent = `
    .sa-hidden {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .sa-visible {
      opacity: 1;
      transform: translateY(0);
    }
    .sa-hidden.sa-left {
      transform: translateX(-28px);
    }
    .sa-hidden.sa-right {
      transform: translateX(28px);
    }
    .sa-visible.sa-left,
    .sa-visible.sa-right {
      transform: translateX(0);
    }
    a:focus-visible,
    button:focus-visible,
    input:focus-visible,
    select:focus-visible,
    [tabindex]:focus-visible {
      outline: 2px solid #001827;
      outline-offset: 2px;
      border-radius: 2px;
    }
    [aria-disabled="true"] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `;
  document.head.appendChild(style);

  function applyDelays(elements) {
    let groupStart = null;
    let delay = 0;
    elements.forEach((el) => {
      const parent = el.parentElement;
      if (parent !== groupStart) {
        groupStart = parent;
        delay = 0;
      }
      el.style.transitionDelay = delay + 'ms';
      delay += 80;
    });
  }

  function init() {
    const selectors = [
      'section',
      'article',
      'h1', 'h2', 'h3',
      'p',
      '.border',
      '[class*="p-6"]',
      '[class*="p-8"]',
      '[class*="p-12"]',
      'img',
      'aside',
      'button',
      'a[class*="px-"]',
    ];

    const candidates = document.querySelectorAll(selectors.join(','));

    candidates.forEach((el) => {
      if (el.closest('nav') || el.closest('footer') || el.closest('header')) return;
      if (el.dataset.saInit) return;
      el.dataset.saInit = '1';
      el.classList.add(HIDDEN_CLASS);
    });

    applyDelays([...document.querySelectorAll('.' + HIDDEN_CLASS)]);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(VISIBLE_CLASS);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.' + HIDDEN_CLASS).forEach((el) => observer.observe(el));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
