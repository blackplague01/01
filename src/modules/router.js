import {
  renderLimiar,
  renderEnsaio,
  renderArquivo,
  renderPesquisa,
  renderPacto,
} from './renderers.js';

const ROUTES = {
  limiar: renderLimiar,
  ensaio: renderEnsaio,
  arquivo: renderArquivo,
  pesquisa: renderPesquisa,
  pacto: renderPacto,
};

const DEFAULT_ROUTE = 'limiar';

/**
 * Roteador leve baseado em hash (#limiar, #ensaio, #arquivo, #pesquisa, #pacto).
 * Aborta rigorosamente o AbortController da view anterior antes de montar a próxima,
 * eliminando vazamentos de memória de EventListeners.
 */
export function initRouter({ appRoot, modal, onRouteChange }) {
  let viewController = null;
  const globalController = new AbortController();

  const resolveRoute = () => {
    const raw = window.location.hash.replace(/^#/, '').trim().toLowerCase();
    return Object.prototype.hasOwnProperty.call(ROUTES, raw) ? raw : DEFAULT_ROUTE;
  };

  const renderCurrent = () => {
    const route = resolveRoute();

    if (viewController) {
      viewController.abort();
    }
    modal.close();

    viewController = new AbortController();
    appRoot.innerHTML = '';

    ROUTES[route](appRoot, {
      navigate,
      modal,
      signal: viewController.signal,
    });

    if (typeof onRouteChange === 'function') {
      onRouteChange(route);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const navigate = (route) => {
    const target = Object.prototype.hasOwnProperty.call(ROUTES, route)
      ? route
      : DEFAULT_ROUTE;

    if (window.location.hash === `#${target}`) {
      renderCurrent();
    } else {
      window.location.hash = `#${target}`;
    }
  };

  window.addEventListener('hashchange', renderCurrent, {
    signal: globalController.signal,
  });

  renderCurrent();

  return {
    navigate,
    destroy: () => {
      if (viewController) viewController.abort();
      globalController.abort();
    },
  };
}
