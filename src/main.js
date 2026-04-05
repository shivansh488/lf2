/**
 * Le Fiestus 2026 — Main Entry Point
 * Initializes all modules
 */
import './styles/main.css';
import { initHero } from './hero/hero.js';
import { initNavbar } from './sections/navbar.js';
import { initCountdown } from './sections/countdown.js';
import { initMemories } from './sections/memories.js';
import { initScrollAnimations } from './animations/scroll.js';

// ═══ Boot ═══
document.addEventListener('DOMContentLoaded', () => {
  console.log('🎪 Le Fiestus 2026 — Initializing...');

  // Initialize modules
  initNavbar();
  initHero();
  initCountdown();
  initMemories();

  // Delay scroll animations to let elements render
  requestAnimationFrame(() => {
    initScrollAnimations();
  });

  console.log('✨ Le Fiestus 2026 — Ready!');
});
