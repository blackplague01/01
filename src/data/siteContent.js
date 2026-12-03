/**
 * CONTEÚDO AUTORAL — ArtOfBlackPlague
 * --------------------------------------------------------------------------
 * Todo o texto, arquivo de processo, biblioteca e dados de contato vivem
 * neste módulo. Para evoluir o site ao longo do tempo, basta editar ou
 * acrescentar entradas aqui — sem precisar mexer na estrutura do código.
 */

export const siteContent = {
  brand: 'ArtOfBlackPlague',

  limiar: {
    eyebrow: 'Território Autoral · Gravura, Escrita e Pele',
    title: 'Por que isso precisa existir?',
    titleParts: {
      top: 'POR QUE ISSO',
      emphasis: 'PRECISA',
      tail: 'EXISTIR?',
    },
    lead:
      'Quando a execução técnica pode ser simulada em segundos por ferramentas e fórmulas prontas, o verdadeiro gargalo deixa de ser o "como fazer" e volta a ser a urgência.',
    manifesto:
      'Este espaço nasce fora da pressa algorítmica. É um arquivo vivo de investigação gráfica, reflexão sobre o ofício e demarcação clara entre a tatuagem como serviço de vitrine e a tatuagem como mecanismo de ritual e permanência na carne.',
    plateIndex: 'PRANCHA 00 · LIMIAR',
    plateFigure: 'FIG. I — FUNDAMENTAÇÃO',
    plateCaption:
      'Nem toda tatuagem é arte. O que importa aqui é o ponto exato onde a tinta deixa de ser ornamento e vira cicatriz simbólica.',
    portals: [
      {
        number: '01 · ENSAIO',
        title: 'Urgência, Mercado e Ritual',
        description:
          'A espinha dorsal deste território: a recusa à imagem lisa, o atrito com a matéria e o lugar do rito na tatuagem.',
        route: 'ensaio',
        cta: 'Ler o ensaio',
      },
      {
        number: '02 · ARQUIVO VIVO',
        title: 'Cadernos, Matrizes e Pele',
        description:
          'Estudos de sombra, gravura, fragmentos de processo e inscrições escolhidas — a origem antes da vitrine.',
        route: 'arquivo',
        cta: 'Explorar o arquivo',
      },
      {
        number: '03 · PESQUISA',
        title: 'Repertório & Reflexão',
        description:
          'Leituras, cartas, ensaios teóricos e notas sobre biografia, atrito criativo e escuta interna.',
        route: 'pesquisa',
        cta: 'Abrir a biblioteca',
      },
    ],
    video: {
      eyebrow: 'Prólogo em Voz Alta',
      title: 'Registro em Vídeo — Em preparação',
      status: 'Previsto para o próximo ciclo',
      description:
        'Um registro honesto e sem pressa para articular em voz alta o deslocamento de horizonte, o cansaço do mercado de fórmulas rápidas e a escolha por um ritmo onde cada trabalho carregue necessidade real.',
      quote: {
        text: 'Desde a infância, tenho sido fiel aos monstros. Fui salvo e absolvido por eles, porque os monstros, acredito, são os santos padroeiros da nossa abençoada imperfeição.',
        author: 'Guillermo del Toro',
      },
      /**
       * Quando o vídeo estiver pronto (YouTube/Vimeo/arquivo local),
       * preencha embedUrl (ex: 'https://www.youtube.com/embed/SEU_ID')
       * e o bloco trocará automaticamente o espaço reservado pelo player.
       */
      embedUrl: '',
    },
  },

  ensaio: {
    eyebrow: 'Ensaio Central · Texto Vivo',
    title: 'Urgência Artística, Tatuagem e o Lugar do Ritual',
    subtitle:
      'Notas sobre a necessidade na criação contemporânea, a separação honesta entre mercado e poética e o peso da irreversibilidade na pele.',
    meta: ['ArtOfBlackPlague', 'Ensaio em evolução', 'Leitura sem pressa'],
    sections: [
      {
        heading: '1. O Valor da Urgência na Era da Facilidade Técnica',
        quote: {
          text: 'Estou apenas tentando arrancar imagens do meu sistema nervoso com a maior precisão possível.',
          author: 'Francis Bacon (em conversa com David Sylvester)',
        },
        paragraphs: [
          'Quando a execução técnica pode ser simulada em segundos por ferramentas digitais e fórmulas prontas, o gargalo da criação deixa de ser "como fazer" e passa a ser "por que isso precisa existir?".',
        ],
        bullets: [
          {
            label: 'Antídoto à anestesia estética',
            text: 'Cultivar a urgência permite distinguir o que nasce de uma inquietação real daquilo que é apenas ruído bem embalado, estética "lisa" (sem atrito) ou repetição de tendência.',
          },
          {
            label: 'Escolha e recusa',
            text: 'Criar com urgência não é fazer tudo o que a ferramenta permite, mas recusar os atalhos fáceis para insistir no caminho que carrega tensão, densidade e sentido.',
          },
          {
            label: 'Peso no ato criativo',
            text: 'Deslocar o foco da receita rápida para a escuta interna, o repertório e o atrito com a matéria devolve gravidade ao gesto.',
          },
        ],
      },
      {
        heading: '2. Biografia, Território e Referência',
        quote: {
          text: 'Se me dessem um giz de cera e um papel, eu não desenhava um trem ou uma casa. Eu desenhava monstros, bestas e demônios.',
          author: 'Clive Barker',
        },
        paragraphs: [
          'A urgência não flutua no abstrato: ela se ancora em carne, memória, consumo obsessivo e interlocução verdadeira.',
          'No meu trabalho, esse lastro aparece na convergência entre o horror, o imaginário medieval, o peso sombrio das minhas pinturas e gravuras e a cultura do horror pop. Grande parte dessas criações — figuras, criaturas e arquétipos do terror — não nasceu de uma demanda ou encomenda externa, mas de desenhos prontos impulsionados pela minha própria necessidade de representá-los.',
        ],
        bullets: [
          {
            label: 'Conteúdo biográfico como lastro',
            text: 'Não precisa ser confissão literal: ele se manifesta nas obsessões recorrentes, no território atravessado, nas horas dedicadas ao repertório sombrio e na relação física do corpo com o ofício e o tempo lento.',
          },
          {
            label: 'Inversão da demanda',
            text: 'Quando um imaginário é construído por insistência própria antes de qualquer pedido, a tatuagem deixa de ser execução de lugares-comuns: quem chega não encomenda uma tendência genérica, mas reconhece e escolhe habitar esse universo.',
          },
          {
            label: 'Referência como diálogo vivo',
            text: 'Em vez de cópia de estilo ou superfície, a referência é afinidade de inquietação — investigar qual problema existencial ou formal outro criador enfrentou e deixar que isso atravesse o próprio filtro pessoal.',
          },
          {
            label: 'Fricção entre repertórios',
            text: 'A assinatura nasce do encontro entre mundos distintos: o rigor da gravura, o peso do dark, o medieval, o cinema de horror, a pesquisa histórica e o gesto.',
          },
        ],
      },
      {
        heading: '3. A Tatuagem: Entre o Mercado e o Ritual',
        premise: 'Uma premissa fundamental para limpar o terreno: nem toda tatuagem é arte.',
        paragraphs: [
          'A tatuagem já nasce estruturada como mercado, serviço e ofício técnico — seja na tradição histórica dos catálogos de flash e códigos coletivos, seja no realismo contemporâneo focado na fidelidade fotográfica e na demonstração de virtuosismo sob encomenda. Cobrar urgência existencial de toda tatuagem comercial é um equívoco.',
          'Reconhecer isso limpa o ar e permite apontar com exatidão onde habita a arte e a urgência na pele:',
        ],
        bullets: [
          {
            label: 'O peso da pele e da irreversibilidade',
            text: 'O encontro entre dois corpos e a inscrição definitiva que exige justificativa para permanecer na carne e envelhecer junto com quem a carrega.',
          },
          {
            label: 'Origem na investigação do criador',
            text: 'Quando o desenho não nasce reativamente de um pedido de catálogo, mas dos cadernos, das matrizes, do estudo da luz e da sombra e das obsessões gráficas do artista.',
          },
          {
            label: 'Mecanismo de ritual',
            text: 'Quando a urgência poética do criador encontra uma travessia biográfica real de quem recebe a marca — um luto, um corte de ciclo, um limiar. A tatuagem deixa de ser ornamento ou consumo visual para operar como rito e cicatriz simbólica.',
          },
        ],
        dualityTable: [
          {
            dimension: 'Origem',
            market: 'Demanda externa, tendência ou catálogo.',
            ritual: 'Necessidade poética do criador e/ou rito biográfico.',
          },
          {
            dimension: 'Relação com a imagem',
            market: 'Acabamento agradável, vitrine, repetição.',
            ritual: 'Tensão formal, peso do traço, risco e atmosfera.',
          },
          {
            dimension: 'Função',
            market: 'Ornamento, consumo estético ou validação técnica.',
            ritual: 'Inscrição simbólica, travessia e permanência.',
          },
        ],
      },
      {
        heading: '4. O Deslocamento e o Território Próprio',
        paragraphs: [
          'Pensar profundidade, linguagem e intenção dentro de um meio guiado por fórmulas rápidas e vitrine de algoritmo produz isolamento e fadiga. Nomear esse descompasso encerra a tentativa inútil de convencer o mercado inteiro.',
          'Reduzir o ritmo comercial abre margem para escolher apenas projetos que carreguem verdade e urgência. Este site existe exatamente como espaço onde o pensamento respira — um filtro honesto para atrair interlocutores que buscam escuta, sentido e pacto real na pele.',
        ],
      },
    ],
  },

  arquivo: {
    eyebrow: 'Arquivo Vivo · Processo Antes da Vitrine',
    title: 'Cadernos, Matrizes e Pele',
    lead:
      'Este arquivo não funciona como feed cronológico nem catálogo de encomenda rápida. Cada entrada registra uma investigação: o problema formal, a matéria e o motivo de existir.',
    categories: [
      { id: 'todos', label: 'Tudo' },
      { id: 'matrizes', label: 'Gravura & Matrizes' },
      { id: 'cadernos', label: 'Cadernos & Estudos' },
      { id: 'pele', label: 'Inscrições na Pele' },
    ],
    /**
     * COMO ADICIONAR PEÇAS REAIS:
     * 1. Copie a imagem (com consentimento, se for pele) para ./assets/arquivo/
     * 2. Preencha o campo `image: './assets/arquivo/nome-do-arquivo.jpg'`
     * 3. Edite título, ano, categoria e notas de processo abaixo.
     */
    entries: [
      {
        id: 'estudo-sombra-01',
        category: 'matrizes',
        categoryLabel: 'Gravura & Matrizes',
        year: 'Caderno I · Em curadoria',
        title: 'Atrito, Hachúra e Silêncio de Fundo',
        excerpt:
          'Investigação sobre contraste seco, peso do preto absoluto e a tensão entre figura e vazio herdada da gravura.',
        image: '',
        notes: [
          'Espaço reservado para incorporar pranchas de estudo, testes de textura e matrizes de alto contraste.',
          'O interesse aqui não é o acabamento polido, mas o vestígio físico da ferramenta sobre o suporte — a cicatriz antes de chegar à pele.',
        ],
      },
      {
        id: 'caderno-anatomia-02',
        category: 'cadernos',
        categoryLabel: 'Cadernos & Estudos',
        year: 'Caderno II · Em curadoria',
        title: 'Obsessões Gráficas e Deformação',
        excerpt:
          'Páginas de rascunho onde o erro, o borrado e a repetição revelam estruturas que não cabem no traço doméstico.',
        image: '',
        notes: [
          'Espaço reservado para digitalizações de cadernos, anotações à margem e estudos inacabados.',
          'Mostrar o inacabado quebra a ilusão de que a imagem surge pronta; o desenho nasce do embate com a hesitação.',
        ],
      },
      {
        id: 'pele-limiar-03',
        category: 'pele',
        categoryLabel: 'Inscrições na Pele',
        year: 'Série Ritual · Em curadoria',
        title: 'Inscrições com Lastro e Permanência',
        excerpt:
          'Seleção enxuta de trabalhos na pele realizados em diálogo direto com o arquivo autoral — sempre acompanhados do contexto que lhes deu origem.',
        image: '',
        notes: [
          'Publicadas estritamente com consentimento de quem carrega a marca.',
          'Cada peça entrará aqui com notas breves sobre a construção visual, a anatomia do local e o tempo de maturação do encontro.',
        ],
      },
      {
        id: 'fragmentos-processo-04',
        category: 'cadernos',
        categoryLabel: 'Cadernos & Estudos',
        year: 'Notas · Em aberto',
        title: 'Diário de Atrito e Recusas',
        excerpt:
          'Pequenos registros sobre o que foi descartado, projetos que não deveriam existir e descobertas feitas longe da pressa.',
        image: '',
        notes: [
          'A recusa molda uma poética tanto quanto a produção. Este caderno abrigará reflexões breves surgidas durante a pesquisa e o ofício.',
        ],
      },
    ],
  },

  pesquisa: {
    eyebrow: 'Pesquisa, Repertório e Reflexão',
    title: 'Fontes da Urgência',
    lead:
      'Um mapa vivo das leituras, cartas e ensaios que sustentam o pensamento sobre o ato criativo, a negatividade do belo e a escuta no processo.',
    axes: [
      {
        title: 'Necessidade Interior',
        description:
          'Investigar o ponto em que a imagem deixa de responder a uma moda externa e passa a obedecer a uma tensão inegociável.',
      },
      {
        title: 'Atrito contra o "Liso"',
        description:
          'Pensar o gesto, a sombra e a fricção material como resistência à estética asséptica, descartável e sem negatividade.',
      },
      {
        title: 'Pesquisa & Olhar Reflexivo',
        description:
          'Refletir sobre o aprendizado do ofício não como transmissão de receitas prontas, mas como construção lenta de repertório e escuta.',
      },
    ],
    filters: [
      { id: 'todos', label: 'Toda a Biblioteca' },
      { id: 'processo', label: 'Biografias, Cartas & Processo' },
      { id: 'teoria', label: 'Ensaios & Teoria' },
    ],
    library: [
      {
        group: 'processo',
        groupLabel: 'Cartas & Processo',
        title: 'Cartas a um Jovem Poeta',
        author: 'Rainer Maria Rilke',
        note: 'A escrita e a arte como necessidade vital inegociável — o critério último da pergunta "eu morreria se fosse proibido de criar?".',
        url: '',
      },
      {
        group: 'processo',
        groupLabel: 'Cartas & Processo',
        title: 'Cartas a Theo',
        author: 'Vincent van Gogh',
        note: 'O ofício como investigação obstinada e sobrevivência espiritual diante do atrito contínuo com a matéria e o mundo.',
        url: '',
      },
      {
        group: 'processo',
        groupLabel: 'Diário & Processo',
        title: 'O Diário de Frida Kahlo',
        author: 'Frida Kahlo',
        note: 'Caderno íntimo de escrita e desenho dos últimos anos — o corpo, a memória e a dor transfigurados em imagem crua, sem gratuidade.',
        url: '',
      },
      {
        group: 'processo',
        groupLabel: 'Biografia & Processo',
        title: 'Frida: A Biografia',
        author: 'Hayden Herrera',
        note: 'O percurso biográfico e o contexto histórico por trás das obsessões formais e da sobrevivência artística de Frida Kahlo.',
        url: '',
      },
      {
        group: 'processo',
        groupLabel: 'Entrevistas & Processo',
        title: 'Entrevistas com Francis Bacon',
        author: 'David Sylvester',
        note: 'O embate físico com a tela, o acaso controlado, o risco permanente e a recusa visceral da ilustração fácil.',
        url: '',
      },
      {
        group: 'processo',
        groupLabel: 'Poética & Processo',
        title: 'Esculpir o Tempo',
        author: 'Andrei Tarkovski',
        note: 'A obra como necessidade moral e espiritual, e o registro denso do tempo vivido contra a pressa do consumo.',
        url: '',
      },
      {
        group: 'processo',
        groupLabel: 'Ofício & Processo',
        title: 'Sobre a Escrita',
        author: 'Stephen King',
        note: 'Disciplina, rotina e compulsão cotidiana de ofício — a urgência sustentada no trabalho diário.',
        url: '',
      },
      {
        group: 'teoria',
        groupLabel: 'Ensaio & Teoria',
        title: 'O Ato de Criação',
        author: 'Gilles Deleuze',
        note: 'Criar como resposta a uma necessidade profunda e ato de resistência — nunca mera comunicação, informação ou entretenimento.',
        url: '',
      },
      {
        group: 'teoria',
        groupLabel: 'Ensaio & Teoria',
        title: 'Do Espiritual na Arte',
        author: 'Wassily Kandinsky',
        note: 'O conceito de necessidade interior colocado rigorosamente acima de modas, escolas e estilos passageiros.',
        url: '',
      },
      {
        group: 'teoria',
        groupLabel: 'Ensaio & Teoria',
        title: 'A Obra de Arte na Era de Sua Reprodutibilidade Técnica',
        author: 'Walter Benjamin',
        note: 'A perda da aura diante da reprodução em massa e da saturação contínua de imagens.',
        url: '',
      },
      {
        group: 'teoria',
        groupLabel: 'Ensaio & Teoria',
        title: 'A Sociedade do Cansaço',
        author: 'Byung-Chul Han',
        note: 'Crítica à sociedade do desempenho, à autoexploração contínua, ao excesso de positividade e à perda do tempo contemplativo.',
        url: '',
      },
      {
        group: 'teoria',
        groupLabel: 'Ensaio & Teoria',
        title: 'Salvação do Belo',
        author: 'Byung-Chul Han',
        note: 'Crítica à estética "lisa" — polida, asséptica e sem atrito — em defesa da negatividade, da ferida e da demora no belo.',
        url: '',
      },
      {
        group: 'teoria',
        groupLabel: 'Ensaio & Teoria',
        title: 'Criatividade e Processos de Criação',
        author: 'Fayga Ostrower',
        note: 'A transformação rigorosa da vivência, da sensibilidade e da tensão interna em forma material concreta.',
        url: '',
      },
    ],
  },

  pacto: {
    eyebrow: 'O Pacto · Filtro Honesto',
    title: 'Como Chegar Até Aqui',
    lead:
      'Este espaço não opera com orçamento instantâneo de catálogo. A agenda na pele é deliberadamente reduzida para que cada encontro tenha escuta, desenho próprio e justificativa real.',
    contactEmail: '', // Preencha com seu e-mail quando quiser ativar o botão "Abrir no e-mail"
    termsTitle: 'Antes de escrever',
    terms: [
      'Não trabalho com réplicas de tatuagens prontas, tendências passageiras ou encomendas de catálogo comercial.',
      'Os projetos nascem da convergência entre a minha investigação gráfica e uma travessia ou inquietação verdadeira de quem procura a marca.',
      'Também estou aberto a interlocuções honestas sobre arte, gravura, escrita, pesquisa e processo criativo.',
      'Respondo sem pressa — com o mesmo tempo que o trabalho exige.',
    ],
  },
};
