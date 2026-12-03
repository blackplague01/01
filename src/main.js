import { initTheme } from './modules/theme.js';
import { createModalController } from './modules/modal.js';
import { initRouter } from './modules/router.js';

function bootstrap() {
  const appRoot = document.getElementById('app-root');
  const modalRoot = document.getElementById('modal-root');
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const footerYear = document.getElementById('footer-year');

  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  initTheme(themeToggle);
  const modal = createModalController(modalRoot);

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
