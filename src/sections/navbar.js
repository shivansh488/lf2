/**
 * Navbar — Sticky + mobile toggle
 */
export function initNavbar() {
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('nav-burger');
  const links = document.getElementById('nav-links');

  if (!navbar || !burger || !links) return;

  // Scroll detection
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        navbar.classList.toggle('navbar--scrolled', window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  });

  // Mobile toggle
  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    links.classList.toggle('active');
  });

  // Close on link click
  links.querySelectorAll('.navbar__link').forEach((link) => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      links.classList.remove('active');
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = links.querySelectorAll('.navbar__link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove('active'));
          const activeLink = links.querySelector(`[data-section="${entry.target.id}"]`);
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach((s) => observer.observe(s));
}
