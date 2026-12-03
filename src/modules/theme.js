const STORAGE_KEY = 'aobp-reading-theme';
const THEMES = {
  BREU: 'breu',
  PAPEL: 'papel',
};

/**
 * Gerencia a alternância persistente entre Breu & Osso (padrão) e Papel & Tinta.
 * Retorna uma função `destroy()` para remoção limpa de EventListeners.
 */
export function initTheme(toggleButton) {
  const root = document.documentElement;
  const labelEl = toggleButton?.querySelector('.theme-toggle-label');
  const controller = new AbortController();

  const applyTheme = (theme) => {
    const safeTheme = theme === THEMES.PAPEL ? THEMES.PAPEL : THEMES.BREU;
    root.setAttribute('data-theme', safeTheme);

    if (labelEl) {
      labelEl.textContent = safeTheme === THEMES.BREU ? 'Papel & Tinta' : 'Breu & Osso';
    }

    if (toggleButton) {
      toggleButton.setAttribute(
        'aria-label',
        safeTheme === THEMES.BREU
          ? 'Mudar para modo Papel & Tinta'
          : 'Mudar para modo Breu & Osso'
      );
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, safeTheme);
    } catch {
      // Silencioso em contextos sem acesso ao localStorage
    }
  };

  let initialTheme = THEMES.BREU;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === THEMES.PAPEL || saved === THEMES.BREU) {
      initialTheme = saved;
    }
  } catch {
    initialTheme = THEMES.BREU;
  }

  applyTheme(initialTheme);

  if (toggleButton) {
    toggleButton.addEventListener(
      'click',
      () => {
        const current = root.getAttribute('data-theme');
        applyTheme(current === THEMES.BREU ? THEMES.PAPEL : THEMES.BREU);
      },
      { signal: controller.signal }
    );
  }

  return () => controller.abort();
}
