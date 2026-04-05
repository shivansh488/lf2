/**
 * Scroll Animations — IntersectionObserver-based reveals
 */
export function initScrollAnimations() {
  // Add reveal classes to elements
  const revealSelectors = [
    '.section__header',
    '.countdown__item',
    '.date-card',
    '.memory-card',
    '.performers-teaser',
    '.sponsor-logo',
    '.footer__col',
  ];

  revealSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 0.1}s`;
    });
  });

  // Observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}
