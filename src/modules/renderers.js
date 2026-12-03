import { siteContent } from '../data/siteContent.js';

/**
 * Helper seguro para criar elementos DOM sem HTML injection.
 */
function el(tag, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/**
 * Bloco editorial de epígrafe / citação com autoria.
 */
function createQuoteBlock(quote, extraClass = '') {
  const figure = el('figure', `epigraph-block ${extraClass}`.trim());
  const blockquote = el('blockquote', 'epigraph-text', `“${quote.text}”`);
  const caption = el('figcaption', 'epigraph-author', `— ${quote.author}`);
  figure.append(blockquote, caption);
  return figure;
}

/**
 * Emblema geométrico minimalista em SVG para a prancha de abertura.
 */
function createEngravingEmblem() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 120 120');
  svg.setAttribute('width', '132');
  svg.setAttribute('height', '132');
  svg.setAttribute('aria-hidden', 'true');

  const shapes = [
    ['circle', { cx: '60', cy: '60', r: '46', fill: 'none', stroke: 'currentColor', 'stroke-width': '0.9' }],
    ['polygon', { points: '60,12 96,60 60,108 24,60', fill: 'none', stroke: 'currentColor', 'stroke-width': '0.9' }],
    ['line', { x1: '60', y1: '6', x2: '60', y2: '114', stroke: 'currentColor', 'stroke-width': '0.7' }],
    ['line', { x1: '14', y1: '60', x2: '106', y2: '60', stroke: 'currentColor', 'stroke-width': '0.7' }],
    ['circle', { cx: '60', cy: '60', r: '4', fill: 'currentColor' }],
  ];

  shapes.forEach(([tag, attrs]) => {
    const shape = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([key, val]) => shape.setAttribute(key, val));
    svg.appendChild(shape);
  });

  return svg;
}

/**
 * VIEW 1 — LIMIAR (Home)
 */
export function renderLimiar(container, { navigate, signal }) {
  const data = siteContent.limiar;
  const shell = el('section', 'view-shell');

  const grid = el('div', 'threshold-grid');

  // Coluna esquerda: declaração de território
  const introCol = el('div');
  introCol.append(
    el('p', 'eyebrow', data.eyebrow),
    el('h1', 'page-title', data.title),
    el('p', 'lead-text', data.lead),
    el('p', 'threshold-manifesto', data.manifesto)
  );

  const actions = el('div', 'threshold-actions');
  const readEssayBtn = el('a', 'btn-primary', 'Ler o Ensaio Central');
  readEssayBtn.href = '#ensaio';
  readEssayBtn.addEventListener(
    'click',
    (e) => {
      e.preventDefault();
      navigate('ensaio');
    },
    { signal }
  );

  const pactBtn = el('a', 'btn-ghost', 'O Pacto & Contato');
  pactBtn.href = '#pacto';
  pactBtn.addEventListener(
    'click',
    (e) => {
      e.preventDefault();
      navigate('pacto');
    },
    { signal }
  );

  actions.append(readEssayBtn, pactBtn);
  introCol.appendChild(actions);

  // Coluna direita: prancha de gravura / silêncio
  const plate = el('aside', 'engraving-plate');
  const plateInner = el('div', 'engraving-plate-inner');
  const emblemWrap = el('div', 'plate-emblem');
  emblemWrap.appendChild(createEngravingEmblem());

  plateInner.append(
    el('span', 'plate-index', data.plateIndex),
    emblemWrap,
    el('p', 'plate-caption', data.plateCaption)
  );
  plate.appendChild(plateInner);

  grid.append(introCol, plate);
  shell.appendChild(grid);

  // Divisor
  shell.appendChild(el('div', 'divider-rule', '✦'));

  // Três portais internos
  const portalsGrid = el('div', 'portals-grid');
  data.portals.forEach((portal) => {
    const card = el('a', 'portal-card');
    card.href = `#${portal.route}`;
    card.addEventListener(
      'click',
      (e) => {
        e.preventDefault();
        navigate(portal.route);
      },
      { signal }
    );

    const top = el('div');
    top.append(
      el('div', 'portal-number', portal.number),
      el('h2', 'portal-title', portal.title),
      el('p', 'portal-desc', portal.description)
    );

    card.append(top, el('span', 'portal-link-label', `${portal.cta} →`));
    portalsGrid.appendChild(card);
  });
  shell.appendChild(portalsGrid);

  // Espaço do registro em vídeo
  shell.appendChild(el('div', 'divider-rule', '✦'));

  const videoSlot = el('section', 'video-slot');
  const videoText = el('div');
  videoText.append(
    el('p', 'eyebrow', data.video.eyebrow),
    el('h2', 'archive-title', data.video.title),
    el('p', 'archive-excerpt', data.video.description)
  );

  if (data.video.quote) {
    videoText.appendChild(createQuoteBlock(data.video.quote, 'epigraph-inline'));
  }

  const videoMedia = el('div');
  if (data.video.embedUrl) {
    const frame = document.createElement('iframe');
    frame.src = data.video.embedUrl;
    frame.title = data.video.title;
    frame.style.width = '100%';
    frame.style.aspectRatio = '16 / 9';
    frame.style.border = '1px solid var(--border-strong)';
    frame.allowFullscreen = true;
    videoMedia.appendChild(frame);
  } else {
    const placeholder = el('div', 'video-placeholder-frame');
    placeholder.append(
      el('span', 'video-status-tag', data.video.status),
      el(
        'p',
        'archive-excerpt',
        'Espaço reservado para o registro falado. Assim que gravado, basta preencher embedUrl em siteContent.js.'
      )
    );
    videoMedia.appendChild(placeholder);
  }

  videoSlot.append(videoText, videoMedia);
  shell.appendChild(videoSlot);

  container.appendChild(shell);
}

/**
 * VIEW 2 — O ENSAIO (Mercado vs. Ritual)
 */
export function renderEnsaio(container, { navigate, signal }) {
  const data = siteContent.ensaio;
  const shell = el('article', 'view-shell');
  const layout = el('div', 'essay-layout');

  const header = el('header', 'essay-header');
  header.append(
    el('p', 'eyebrow', data.eyebrow),
    el('h1', 'page-title', data.title),
    el('p', 'lead-text', data.subtitle)
  );

  const metaRow = el('div', 'essay-meta');
  data.meta.forEach((item, index) => {
    if (index > 0) metaRow.appendChild(el('span', '', '·'));
    metaRow.appendChild(el('span', '', item));
  });
  header.appendChild(metaRow);
  layout.appendChild(header);

  data.sections.forEach((sec) => {
    const sectionEl = el('section', 'essay-section');
    sectionEl.appendChild(el('h2', '', sec.heading));

    if (sec.quote) {
      sectionEl.appendChild(createQuoteBlock(sec.quote, 'epigraph-inline'));
    }

    if (sec.premise) {
      sectionEl.appendChild(el('blockquote', 'essay-premise', sec.premise));
    }

    if (Array.isArray(sec.paragraphs)) {
      sec.paragraphs.forEach((pText) => {
        sectionEl.appendChild(el('p', '', pText));
      });
    }

    if (Array.isArray(sec.bullets)) {
      const ul = el('ul', 'essay-list');
      sec.bullets.forEach((item) => {
        const li = el('li');
        const strong = el('strong', '', `${item.label}: `);
        li.append(strong, document.createTextNode(item.text));
        ul.appendChild(li);
      });
      sectionEl.appendChild(ul);
    }

    if (Array.isArray(sec.dualityTable)) {
      const table = el('table', 'duality-table');
      const thead = el('thead');
      const headRow = el('tr');
      headRow.append(
        el('th', '', 'Eixo'),
        el('th', '', 'Mercado / Serviço'),
        el('th', '', 'Arte / Ritual')
      );
      thead.appendChild(headRow);
      table.appendChild(thead);

      const tbody = el('tbody');
      sec.dualityTable.forEach((row) => {
        const tr = el('tr');
        tr.append(
          el('td', '', row.dimension),
          el('td', '', row.market),
          el('td', '', row.ritual)
        );
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      sectionEl.appendChild(table);
    }

    layout.appendChild(sectionEl);
  });

  // Fecho levando ao Arquivo ou ao Pacto
  layout.appendChild(el('div', 'divider-rule', '✦'));

  const closingActions = el('div', 'threshold-actions');
  const toArchive = el('a', 'btn-ghost', 'Ver o Arquivo Vivo');
  toArchive.href = '#arquivo';
  toArchive.addEventListener(
    'click',
    (e) => {
      e.preventDefault();
      navigate('arquivo');
    },
    { signal }
  );

  const toPact = el('a', 'btn-primary', 'Seguir para o Pacto');
  toPact.href = '#pacto';
  toPact.addEventListener(
    'click',
    (e) => {
      e.preventDefault();
      navigate('pacto');
    },
    { signal }
  );

  closingActions.append(toPact, toArchive);
  layout.appendChild(closingActions);

  shell.appendChild(layout);
  container.appendChild(shell);
}

/**
 * VIEW 3 — ARQUIVO VIVO (Cadernos, Matrizes e Pele)
 */
export function renderArquivo(container, { modal, signal }) {
  const data = siteContent.arquivo;
  const shell = el('section', 'view-shell');

  shell.append(
    el('p', 'eyebrow', data.eyebrow),
    el('h1', 'page-title', data.title),
    el('p', 'lead-text', data.lead)
  );

  if (data.epigraph) {
    shell.appendChild(createQuoteBlock(data.epigraph));
  }

  const filterBar = el('div', 'filter-bar');
  const grid = el('div', 'archive-grid');
  let activeCategory = 'todos';

  const paintEntries = () => {
    grid.innerHTML = '';
    const filtered =
      activeCategory === 'todos'
        ? data.entries
        : data.entries.filter((item) => item.category === activeCategory);

    filtered.forEach((entry) => {
      const card = el('article', 'archive-card');
      const visual = el('div', 'archive-visual');

      if (entry.image) {
        const img = document.createElement('img');
        img.src = entry.image;
        img.alt = entry.title;
        img.loading = 'lazy';
        visual.appendChild(img);
      } else {
        visual.appendChild(
          el('div', 'archive-visual-placeholder', `${entry.categoryLabel} · Prancha aguardando curadoria`)
        );
      }

      const body = el('div', 'archive-body');
      const meta = el('div', 'archive-meta');
      meta.append(el('span', '', entry.categoryLabel), el('span', '', entry.year));

      const inspectBtn = el('button', 'archive-inspect-btn', 'Ler notas de processo →');
      inspectBtn.type = 'button';
      inspectBtn.addEventListener('click', () => modal.open(entry), { signal });

      body.append(
        meta,
        el('h2', 'archive-title', entry.title),
        el('p', 'archive-excerpt', entry.excerpt),
        inspectBtn
      );

      card.append(visual, body);
      grid.appendChild(card);
    });
  };

  data.categories.forEach((cat) => {
    const btn = el('button', 'filter-btn', cat.label);
    btn.type = 'button';
    if (cat.id === activeCategory) btn.classList.add('is-active');

    btn.addEventListener(
      'click',
      () => {
        activeCategory = cat.id;
        filterBar.querySelectorAll('.filter-btn').forEach((node) => {
          node.classList.toggle('is-active', node === btn);
        });
        paintEntries();
      },
      { signal }
    );

    filterBar.appendChild(btn);
  });

  paintEntries();
  shell.append(filterBar, grid);
  container.appendChild(shell);
}

/**
 * VIEW 4 — PESQUISA & BIBLIOTECA (Repertório e Reflexão)
 */
export function renderPesquisa(container, { signal }) {
  const data = siteContent.pesquisa;
  const shell = el('section', 'view-shell');

  shell.append(
    el('p', 'eyebrow', data.eyebrow),
    el('h1', 'page-title', data.title),
    el('p', 'lead-text', data.lead)
  );

  // Eixos de reflexão
  const axesGrid = el('div', 'research-axes');
  data.axes.forEach((axis) => {
    const card = el('article', 'axis-card');
    card.append(el('h3', '', axis.title), el('p', '', axis.description));
    axesGrid.appendChild(card);
  });
  shell.appendChild(axesGrid);

  shell.appendChild(el('div', 'divider-rule', '✦'));

  const libraryHead = el('div');
  libraryHead.append(
    el('p', 'eyebrow', 'Biblioteca Viva'),
    el('h2', 'archive-title', 'Leituras e Interlocutores da Urgência')
  );
  shell.appendChild(libraryHead);

  const filterBar = el('div', 'filter-bar');
  const libraryGrid = el('div', 'library-list');
  let activeGroup = 'todos';

  const paintLibrary = () => {
    libraryGrid.innerHTML = '';
    const filtered =
      activeGroup === 'todos'
        ? data.library
        : data.library.filter((book) => book.group === activeGroup);

    filtered.forEach((book) => {
      const card = el('article', 'book-entry');
      card.append(
        el('span', 'book-tag', book.groupLabel),
        el('h3', 'book-title', book.title),
        el('p', 'book-author', book.author),
        el('p', 'book-note', book.note)
      );

      if (book.url && book.url.trim()) {
        const link = el('a', 'book-link', `${book.linkLabel || 'Acessar obra'} ↗`);
        link.href = book.url.trim();
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        card.appendChild(link);
      }

      libraryGrid.appendChild(card);
    });
  };

  data.filters.forEach((filter) => {
    const btn = el('button', 'filter-btn', filter.label);
    btn.type = 'button';
    if (filter.id === activeGroup) btn.classList.add('is-active');

    btn.addEventListener(
      'click',
      () => {
        activeGroup = filter.id;
        filterBar.querySelectorAll('.filter-btn').forEach((node) => {
          node.classList.toggle('is-active', node === btn);
        });
        paintLibrary();
      },
      { signal }
    );

    filterBar.appendChild(btn);
  });

  paintLibrary();
  shell.append(filterBar, libraryGrid);
  container.appendChild(shell);
}

/**
 * VIEW 5 — O PACTO (Filtro Honesto de Contato)
 */
export function renderPacto(container, { signal }) {
  const data = siteContent.pacto;
  const shell = el('section', 'view-shell');

  shell.append(
    el('p', 'eyebrow', data.eyebrow),
    el('h1', 'page-title', data.title),
    el('p', 'lead-text', data.lead)
  );

  if (data.epigraph) {
    shell.appendChild(createQuoteBlock(data.epigraph));
  }

  shell.appendChild(el('div', 'divider-rule', '✦'));

  const grid = el('div', 'pact-grid');

  // Esquerda: termos claros de filtro
  const termsBox = el('aside', 'pact-terms');
  termsBox.appendChild(el('h2', '', data.termsTitle));
  const list = el('ul', 'essay-list');
  data.terms.forEach((term) => {
    list.appendChild(el('li', '', term));
  });
  termsBox.appendChild(list);

  // Direita: carta estruturada (gera texto pronto para copiar ou abrir por e-mail)
  const form = el('form', 'pact-form');

  const createField = (id, labelText, inputEl) => {
    const wrap = el('div', 'field-group');
    const label = el('label', '', labelText);
    label.setAttribute('for', id);
    inputEl.id = id;
    inputEl.name = id;
    wrap.append(label, inputEl);
    return wrap;
  };

  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.required = true;
  nameInput.placeholder = 'Como você se chama?';

  const intentSelect = document.createElement('select');
  [
    ['ritual', 'Inscrição na pele (projeto autoral / ritual)'],
    ['interlocucao', 'Interlocução artística, escrita ou pesquisa'],
  ].forEach(([val, text]) => {
    const opt = document.createElement('option');
    opt.value = val;
    opt.textContent = text;
    intentSelect.appendChild(opt);
  });

  const bodyAreaInput = document.createElement('input');
  bodyAreaInput.type = 'text';
  bodyAreaInput.placeholder = 'Ex.: antebraço, costas, ou "não se aplica"';

  const urgencyTextarea = document.createElement('textarea');
  urgencyTextarea.required = true;
  urgencyTextarea.placeholder =
    'Conte sem pressa: que inquietação, travessia ou imagem motiva este contato agora?';

  const submitBtn = el('button', 'btn-primary', 'Preparar Mensagem');
  submitBtn.type = 'submit';

  const outputBox = el('div', 'pact-output');
  outputBox.hidden = true;

  form.append(
    createField('pact-name', 'Nome', nameInput),
    createField('pact-intent', 'Natureza do encontro', intentSelect),
    createField('pact-body', 'Região do corpo / escala (se for pele)', bodyAreaInput),
    createField('pact-urgency', 'Por que isso precisa existir agora?', urgencyTextarea),
    submitBtn,
    outputBox
  );

  form.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();
      const intentLabel =
        intentSelect.value === 'ritual'
          ? 'Inscrição na pele (Ritual)'
          : 'Interlocução / Pesquisa';

      const composed = [
        `ArtOfBlackPlague — ${intentLabel}`,
        `Nome: ${nameInput.value.trim()}`,
        bodyAreaInput.value.trim() ? `Região / Escala: ${bodyAreaInput.value.trim()}` : null,
        '',
        'Motivação / Travessia:',
        urgencyTextarea.value.trim(),
      ]
        .filter((line) => line !== null)
        .join('\n');

      outputBox.innerHTML = '';
      outputBox.hidden = false;

      const label = el('p', 'eyebrow', 'Carta pronta para envio');
      label.style.marginBottom = '0.5rem';

      const pre = el('pre', '', composed);
      const actionsRow = el('div', 'threshold-actions');
      actionsRow.style.marginTop = '1rem';

      const copyBtn = el('button', 'btn-primary', 'Copiar texto');
      copyBtn.type = 'button';

      const feedback = el('span', 'status-feedback');

      copyBtn.addEventListener(
        'click',
        async () => {
          try {
            await navigator.clipboard.writeText(composed);
            feedback.textContent = 'Copiado para a área de transferência.';
          } catch {
            feedback.textContent = 'Selecione o texto acima para copiar manualmente.';
          }
        },
        { signal }
      );

      actionsRow.appendChild(copyBtn);

      if (data.contactEmail) {
        const mailLink = el('a', 'btn-ghost', 'Abrir no e-mail');
        const subject = encodeURIComponent(`ArtOfBlackPlague · ${intentLabel}`);
        const body = encodeURIComponent(composed);
        mailLink.href = `mailto:${data.contactEmail}?subject=${subject}&body=${body}`;
        actionsRow.appendChild(mailLink);
      }

      outputBox.append(label, pre, actionsRow, feedback);
    },
    { signal }
  );

  grid.append(termsBox, form);
  shell.appendChild(grid);
  container.appendChild(shell);
}
