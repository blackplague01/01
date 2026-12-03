/**
 * Modal de inspeção de peças/notas do Arquivo Vivo.
 * Garante remoção integral dos EventListeners ao fechar (AbortController).
 */
export function createModalController(modalRoot) {
  let activeController = null;
  let lastFocusedElement = null;

  const close = () => {
    if (activeController) {
      activeController.abort();
      activeController = null;
    }

    modalRoot.innerHTML = '';
    modalRoot.hidden = true;
    modalRoot.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  const open = (entry) => {
    close();
    lastFocusedElement = document.activeElement;
    activeController = new AbortController();
    const { signal } = activeController;

    const panel = document.createElement('div');
    panel.className = 'modal-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-labelledby', 'modal-entry-title');

    const head = document.createElement('div');
    head.className = 'modal-head';

    const titleWrap = document.createElement('div');
    const meta = document.createElement('p');
    meta.className = 'eyebrow';
    meta.style.marginBottom = '0.45rem';
    meta.textContent = `${entry.categoryLabel} · ${entry.year}`;

    const title = document.createElement('h2');
    title.id = 'modal-entry-title';
    title.className = 'archive-title';
    title.style.margin = '0';
    title.textContent = entry.title;

    titleWrap.append(meta, title);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-close';
    closeBtn.textContent = 'Fechar';
    closeBtn.addEventListener('click', close, { signal });

    head.append(titleWrap, closeBtn);
    panel.appendChild(head);

    if (entry.image) {
      const imgWrap = document.createElement('div');
      imgWrap.className = 'archive-visual';
      imgWrap.style.marginBottom = '1.5rem';
      const img = document.createElement('img');
      img.src = entry.image;
      img.alt = entry.title;
      imgWrap.appendChild(img);
      panel.appendChild(imgWrap);
    }

    const lead = document.createElement('p');
    lead.className = 'lead-text';
    lead.style.marginBottom = '1.5rem';
    lead.textContent = entry.excerpt;
    panel.appendChild(lead);

    if (Array.isArray(entry.notes)) {
      entry.notes.forEach((paragraph) => {
        const p = document.createElement('p');
        p.style.color = 'var(--ink-secondary)';
        p.textContent = paragraph;
        panel.appendChild(p);
      });
    }

    modalRoot.appendChild(panel);
    modalRoot.hidden = false;
    modalRoot.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    modalRoot.addEventListener(
      'click',
      (event) => {
        if (event.target === modalRoot) {
          close();
        }
      },
      { signal }
    );

    window.addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'Escape') {
          close();
        }
      },
      { signal }
    );

    closeBtn.focus();
  };

  return { open, close };
}
