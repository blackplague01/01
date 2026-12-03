import { initTheme } from './modules/theme.js';
import { createModalController } from './modules/modal.js';
import { initRouter } from './modules/router.js';

/**
 * Controla a barra fina de progresso editorial no topo do viewport.
 */
function initReadingProgress(progressEl) {
  if (!progressEl) return { refresh: () => {} };

  let rafId = null;

  const update = () => {
    rafId = null;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 120) {
      progressEl.classList.remove('is-visible');
      progressEl.style.transform = 'scaleX(0)';
      return;
    }

    const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
    progressEl.classList.toggle('is-visible', ratio > 0.01);
    progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };

  const scheduleUpdate = () => {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });

  return { refresh: scheduleUpdate };
}

function bootstrap() {
  const appRoot = document.getElementById('app-root');
  const modalRoot = document.getElementById('modal-root');
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const footerYear = document.getElementById('footer-year');
  const readingProgressEl = document.getElementById('reading-progress');

  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  initTheme(themeToggle);
  const modal = createModalController(modalRoot);
  const readingProgress = initReadingProgress(readingProgressEl);

  const navLinks = Array.from(document.querySelectorAll('[data-route]'));

  const closeMobileMenu = () => {
    if (!mobileNav || !menuToggle) return;
    mobileNav.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  const syncActiveNav = (activeRoute) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-route') === activeRoute;
      if (link.classList.contains('nav-link') || link.classList.contains('mobile-nav-link')) {
        link.classList.toggle('is-active', isMatch);
      }
    });
    closeMobileMenu();
    readingProgress.refresh();
  };

  const router = initRouter({
    appRoot,
    modal,
    onRouteChange: syncActiveNav,
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = link.getAttribute('data-route');
      if (!target) return;
      event.preventDefault();
      router.navigate(target);
    });
  });

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const willOpen = mobileNav.hidden;
      mobileNav.hidden = !willOpen;
      menuToggle.setAttribute('aria-expanded', String(willOpen));
    });
  }
}

document.addEventListener('DOMContentLoaded', bootstrap);
