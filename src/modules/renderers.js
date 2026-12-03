import { siteContent } from '../data/siteContent.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

/**
 * Helper seguro para criar elementos DOM sem HTML injection.
 */
function el(tag, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, val]) => node.setAttribute(key, String(val)));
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
 * Cantoneira geométrica/alquímica em SVG fino (1px) para a Prancha 00.
 */
function createPlateCorner(positionClass) {
  const svg = svgEl('svg', {
    viewBox: '0 0 28 28',
    class: `plate-corner ${positionClass}`,
    'aria-hidden': 'true',
  });

  svg.append(
    svgEl('path', {
      d: 'M1 27 V1 H27',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '0.9',
    }),
    svgEl('path', {
      d: 'M1 14 A13 13 0 0 0 14 1',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '0.75',
      opacity: '0.75',
    }),
    svgEl('circle', {
      cx: '5.5',
      cy: '5.5',
      r: '1.2',
      fill: 'currentColor',
    })
  );

  return svg;
}

/**
 * Astrolábio / selo armilar de água-forte em SVG puro.
 * Inspirado em pranchas de gravura renascentista e tratados arquivais.
 */
function createAstrolabeEmblem() {
  const svg = svgEl('svg', {
    viewBox: '0 0 240 240',
    'aria-hidden': 'true',
  });

  // Anel externo com rotação imperceptivelmente lenta
  const outerGroup = svgEl('g', { class: 'astrolabe-outer' });
  outerGroup.append(
    svgEl('circle', { cx: 120, cy: 120, r: 106, fill: 'none', stroke: 'currentColor', 'stroke-width': '0.7', opacity: '0.55' }),
    svgEl('circle', { cx: 120, cy: 120, r: 98, fill: 'none', stroke: 'currentColor', 'stroke-width': '0.9', opacity: '0.85' }),
    svgEl('circle', { cx: 120, cy: 120, r: 92, fill: 'none', stroke: 'currentColor', 'stroke-width': '0.5', 'stroke-dasharray': '2 4', opacity: '0.65' })
  );

  // Marcações de grau no anel externo
  for (let i = 0; i < 36; i += 1) {
    const angle = (i * 10 * Math.PI) / 180;
    const isMajor = i % 3 === 0;
    const r1 = isMajor ? 92 : 95;
    const r2 = 98;
    outerGroup.append(
      svgEl('line', {
        x1: (120 + Math.cos(angle) * r1).toFixed(2),
        y1: (120 + Math.sin(angle) * r1).toFixed(2),
        x2: (120 + Math.cos(angle) * r2).toFixed(2),
        y2: (120 + Math.sin(angle) * r2).toFixed(2),
        stroke: 'currentColor',
        'stroke-width': isMajor ? '0.9' : '0.5',
        opacity: isMajor ? '0.85' : '0.45',
      })
    );
  }

  // Esfera armilar central (meridianos, paralelos e anéis cruzados)
  const coreGroup = svgEl('g');
  [
    ['circle', { cx: 120, cy: 120, r: 78, fill: 'none', stroke: 'currentColor', 'stroke-width': '0.8', opacity: '0.75' }],
    ['circle', { cx: 120, cy: 120, r: 52, fill: 'none', stroke: 'currentColor', 'stroke-width': '0.65', opacity: '0.65' }],
    ['circle', { cx: 120, cy: 120, r: 28, fill: 'none', stroke: 'currentColor', 'stroke-width': '0.85', opacity: '0.85' }],
    ['ellipse', { cx: 120, cy: 120, rx: 78, ry: 34, fill: 'none', stroke: 'currentColor', 'stroke-width': '0.65', opacity: '0.6' }],
    ['ellipse', { cx: 120, cy: 120, rx: 34, ry: 78, fill: 'none', stroke: 'currentColor', 'stroke-width': '0.65', opacity: '0.6' }],
    ['ellipse', { cx: 120, cy: 120, rx: 78, ry: 56, fill: 'none', stroke: 'currentColor', 'stroke-width': '0.5', opacity: '0.42' }],
    ['ellipse', { cx: 120, cy: 120, rx: 56, ry: 78, fill: 'none', stroke: 'currentColor', 'stroke-width': '0.5', opacity: '0.42' }],
    ['line', { x1: 120, y1: 16, x2: 120, y2: 224, stroke: 'currentColor', 'stroke-width': '0.55', opacity: '0.5' }],
    ['line', { x1: 16, y1: 120, x2: 224, y2: 120, stroke: 'currentColor', 'stroke-width': '0.55', opacity: '0.5' }],
    ['line', { x1: 48, y1: 48, x2: 192, y2: 192, stroke: 'currentColor', 'stroke-width': '0.45', opacity: '0.35' }],
    ['line', { x1: 192, y1: 48, x2: 48, y2: 192, stroke: 'currentColor', 'stroke-width': '0.45', opacity: '0.35' }],
    // Estrela de oito pontas no núcleo
    [
      'polygon',
      {
        points: '120,90 125,115 150,120 125,125 120,150 115,125 90,120 115,115',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '0.95',
      },
    ],
    [
      'polygon',
      {
        points: '120,104 123,117 136,120 123,123 120,136 117,123 104,120 117,117',
        fill: 'currentColor',
        opacity: '0.28',
      },
    ],
    ['circle', { cx: 120, cy: 120, r: 3.2, fill: 'currentColor' }],
  ].forEach(([tag, attrs]) => {
    coreGroup.appendChild(svgEl(tag, attrs));
  });

  // Quatro pontos cardeais com selos circulares pequenos
  [
    [120, 32],
    [208, 120],
    [120, 208],
    [32, 120],
  ].forEach(([cx, cy]) => {
    coreGroup.append(
      svgEl('circle', { cx, cy, r: 8, fill: 'var(--bg-plate)', stroke: 'currentColor', 'stroke-width': '0.75' }),
      svgEl('circle', { cx, cy, r: 2, fill: 'currentColor' })
    );
  });

  svg.append(outerGroup, coreGroup);
  return svg;
}

/**
 * VIEW 1 — LIMIAR (Home)
 */
export function renderLimiar(container, { navigate, signal }) {
  const data = siteContent.limiar;
  const shell = el('section', 'view-shell');

  const grid = el('div', 'threshold-grid');

  // Coluna esquerda: declaração de território com título de alto contraste
  const introCol = el('div');
  introCol.appendChild(el('p', 'eyebrow', data.eyebrow));

  const titleEl = el('h1', 'hero-title');
  if (data.titleParts) {
    const line1 = el('span', 'hero-title-line', data.titleParts.top);
    const line2 = el('span', 'hero-title-line');
    line2.append(
      el('em', '', data.titleParts.emphasis),
      document.createTextNode(data.titleParts.tail)
    );
    titleEl.append(line1, line2);
  } else {
    titleEl.textContent = data.title;
  }

  introCol.append(
    titleEl,
    el('p', 'lead-text', data.lead),
    el('p', 'threshold-manifesto', data.manifesto)
  );

  const actions = el('div', 'threshold-actions');
  const readEssayBtn = el('a', 'btn-primary');
  readEssayBtn.href = '#ensaio';
  readEssayBtn.append(
    document.createTextNode('Ler o Ensaio Central'),
    el('span', 'btn-arrow', '→')
  );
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

  // Coluna direita: Prancha 00 com cantoneiras e astrolábio de água-forte
  const plateColumn = el('aside');
  const plate = el('div', 'engraving-plate');
  const plateInner = el('div', 'engraving-plate-inner');

  plateInner.append(
    createPlateCorner('plate-corner--tl'),
    createPlateCorner('plate-corner--tr'),
    createPlateCorner('plate-corner--bl'),
    createPlateCorner('plate-corner--br')
  );

  const emblemWrap = el('div', 'plate-emblem');
  emblemWrap.appendChild(createAstrolabeEmblem());

  plateInner.append(
    el('span', 'plate-index', data.plateIndex),
    emblemWrap,
    el('p', 'plate-figure', data.plateFigure || 'FIG. I — FUNDAMENTAÇÃO')
  );

  plate.appendChild(plateInner);
  plateColumn.append(plate, el('p', 'plate-footnote', data.plateCaption));

  grid.append(introCol, plateColumn);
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
 * VIEW 2 — O ENSAIO (Mercado vs. Ritual · Com sumário sticky e capitular)
 */
export function renderEnsaio(container, { navigate, signal }) {
  const data = siteContent.ensaio;
  const shell = el('article', 'view-shell');
  const layoutGrid = el('div', 'essay-layout-grid');

  // Coluna lateral: Sumário arquival fixo (sticky)
  const tocAside = el('aside', 'essay-toc');
  tocAside.setAttribute('aria-label', 'Sumário do ensaio');
  tocAside.appendChild(el('p', 'essay-toc-label', 'Índice do Fólio'));
  const tocList = el('ol', 'essay-toc-list');
  const tocLinks = [];

  // Coluna principal: Leitura editorial
  const bodyCol = el('div', 'essay-body-col');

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
  bodyCol.appendChild(header);

  const sectionNodes = [];

  data.sections.forEach((sec, index) => {
    const roman = ROMAN_NUMERALS[index] || String(index + 1);
    const secId = `ensaio-sec-${index + 1}`;
    const cleanHeading = sec.heading.replace(/^\d+\.\s*/, '');

    // Item no sumário sticky
    const tocItem = el('li');
    const tocBtn = el('button', 'essay-toc-link');
    tocBtn.type = 'button';
    if (index === 0) tocBtn.classList.add('is-active');
    tocBtn.append(el('span', '', `${roman}.`), el('span', '', cleanHeading));
    tocBtn.addEventListener(
      'click',
      () => {
        const target = document.getElementById(secId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      { signal }
    );
    tocItem.appendChild(tocBtn);
    tocList.appendChild(tocItem);
    tocLinks.push({ id: secId, button: tocBtn });

    // Seção do ensaio
    const sectionEl = el('section', 'essay-section');
    sectionEl.id = secId;
    sectionEl.append(
      el('span', 'essay-section-num', `SEÇÃO ${roman}`),
      el('h2', '', cleanHeading)
    );

    if (sec.quote) {
      sectionEl.appendChild(createQuoteBlock(sec.quote, 'epigraph-inline'));
    }

    if (sec.premise) {
      sectionEl.appendChild(el('blockquote', 'essay-premise', sec.premise));
    }

    if (Array.isArray(sec.paragraphs)) {
      sec.paragraphs.forEach((pText, pIndex) => {
        const pClass = index === 0 && pIndex === 0 ? 'essay-dropcap' : '';
        sectionEl.appendChild(el('p', pClass, pText));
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

    sectionNodes.push(sectionEl);
    bodyCol.appendChild(sectionEl);
  });

  tocAside.appendChild(tocList);

  // Observador de seção ativa no sumário (limpeza garantida via AbortSignal)
  if ('IntersectionObserver' in window && sectionNodes.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (!visible) return;
        tocLinks.forEach(({ id, button }) => {
          button.classList.toggle('is-active', id === visible.target.id);
        });
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.05 }
    );

    sectionNodes.forEach((node) => observer.observe(node));
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  }

  // Fecho levando ao Pacto ou ao Arquivo
  bodyCol.appendChild(el('div', 'divider-rule', '✦'));

  const closingActions = el('div', 'threshold-actions');
  const toPact = el('a', 'btn-primary');
  toPact.href = '#pacto';
  toPact.append(document.createTextNode('Seguir para o Pacto'), el('span', 'btn-arrow', '→'));
  toPact.addEventListener(
    'click',
    (e) => {
      e.preventDefault();
      navigate('pacto');
    },
    { signal }
  );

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

  closingActions.append(toPact, toArchive);
  bodyCol.appendChild(closingActions);

  layoutGrid.append(tocAside, bodyCol);
  shell.appendChild(layoutGrid);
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

    filtered.forEach((entry, idx) => {
      const card = el('article', 'archive-card');
      const visual = el('div', 'archive-visual');

      if (entry.image) {
        const img = document.createElement('img');
        img.src = entry.image;
        img.alt = entry.title;
        img.loading = 'lazy';
        visual.appendChild(img);
      } else {
        const catCode = `CAT. ${String(idx + 1).padStart(2, '0')}`;
        visual.appendChild(
          el('div', 'archive-visual-placeholder', `${catCode} · ${entry.categoryLabel} · Aguardando curadoria`)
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

  const axesGrid = el('div', 'research-axes');
  data.axes.forEach((axis, idx) => {
    const card = el('article', 'axis-card');
    card.append(
      el('span', 'book-tag', `EIXO 0${idx + 1}`),
      el('h3', '', axis.title),
      el('p', '', axis.description)
    );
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

    filtered.forEach((book, idx) => {
      const card = el('article', 'book-entry');
      const refNum = String(idx + 1).padStart(2, '0');
      card.append(
        el('span', 'book-tag', `REF. ${refNum} · ${book.groupLabel}`),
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

  const termsBox = el('aside', 'pact-terms');
  termsBox.appendChild(el('h2', '', data.termsTitle));
  const list = el('ul', 'essay-list');
  data.terms.forEach((term) => {
    list.appendChild(el('li', '', term));
  });
  termsBox.appendChild(list);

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

  const submitBtn = el('button', 'btn-primary');
  submitBtn.type = 'submit';
  submitBtn.append(document.createTextNode('Preparar Mensagem'), el('span', 'btn-arrow', '→'));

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
