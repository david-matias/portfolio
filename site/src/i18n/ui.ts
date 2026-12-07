export const languages = {
  'pt-br': 'PT-BR',
  en: 'EN',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'pt-br';

export const ui = {
  'pt-br': {
    'nav.projects': 'Projetos Prioritários',
    'nav.pillars': 'Especialidades',
    'nav.roadmap': 'Catálogo & Roadmap',
    'nav.methodology': 'Rigor Técnico',
    'nav.github': 'GitHub',
    'nav.linkedin': 'LinkedIn',
    'theme.toggle': 'Alternar tema claro/escuro',

    'hero.eyebrow': 'Portfólio de Engenharia & Analytics de Dados',
    'hero.title': 'Produtos de dados reproduzíveis para decisões industriais, econômicas e operacionais.',
    'hero.subtitle':
      'Experiência em BI e analytics industrial combinada com prática autoral em SQL avançado, modelagem dimensional (Star Schema / Data Warehouse), pipelines de dados e modelos preditivos — utilizando exclusivamente bases públicas auditáveis.',
    'hero.cta.primary': 'Explorar Projetos Prioritários',
    'hero.cta.secondary': 'Ver Repositórios no GitHub',
    'hero.metric1.label': 'Foco Principal',
    'hero.metric1.value': 'SQL, DW & Pipelines',
    'hero.metric2.label': 'Visualização Executiva',
    'hero.metric2.value': 'Power BI & Storytelling',
    'hero.metric3.label': 'Padrão de Engenharia',
    'hero.metric3.value': 'Docker, CI & Testes',

    'pillars.eyebrow': 'Posicionamento Técnico',
    'pillars.title': 'Três eixos complementares de especialização',
    'pillars.subtitle':
      'Menos notebooks descartáveis, mais arquitetura fim a fim: da coleta bruta rastreável ao modelo dimensional otimizado e dashboard executivo.',
    'pillar1.title': 'Analytics Engineering',
    'pillar1.desc':
      'Modelagem dimensional (Star Schema), definição rigorosa de granularidade, SQL avançado (CTEs, Window Functions), tuning com EXPLAIN ANALYZE e transformações testadas com dbt Core.',
    'pillar2.title': 'Data Engineering',
    'pillar2.desc':
      'Ingestão idempotente via APIs e arquivos governamentais volumosos, arquitetura Medallion (Bronze/Silver/Gold), orquestração com Apache Airflow, Docker Compose e CI com GitHub Actions.',
    'pillar3.title': 'Business Analytics & Data Science',
    'pillar3.desc':
      'Indicadores industriais, comércio exterior, setor elétrico/eólico e econometria aplicada, com avaliação honesta de baselines, limitações metodológicas e impacto de negócio.',

    'projects.eyebrow': 'Trilha Mínima Prioritária',
    'projects.title': 'Estudos de Caso em Destaque',
    'projects.subtitle':
      'Três projetos profundos priorizados pela densidade real de problemas de negócio, qualidade de dados e performance em SQL/Data Warehouse.',
    'projects.card.cta': 'Abrir Estudo de Caso',
    'projects.card.repo': 'Repositório',
    'status.completed': 'Concluído',
    'status.in-progress': 'Em Desenvolvimento (MVP)',
    'status.planned': 'Próximo da Trilha',

    'roadmap.eyebrow': 'Visão de Médio Prazo',
    'roadmap.title': 'Backlog Técnico & Matriz de Competências',
    'roadmap.subtitle':
      'Projetos complementares mapeados para evolução contínua em grandes volumes, econometria, APIs de Machine Learning e arquitetura Lakehouse.',
    'roadmap.col.project': 'Projeto',
    'roadmap.col.domain': 'Domínio & Fonte Pública',
    'roadmap.col.stack': 'Foco Técnico',
    'roadmap.col.matrix': 'Intensidade (1–5)',

    'rigor.eyebrow': 'Compromisso de Qualidade',
    'rigor.title': 'Como cada projeto deste portfólio é construído',
    'rigor.item1.title': '100% SQL Autoral & Auditável',
    'rigor.item1.desc':
      'Consultas analíticas, índices e análises de planos de execução (EXPLAIN ANALYZE) escritos manualmente, com reconciliação explícita contra a camada bruta.',
    'rigor.item2.title': 'Ressalvas Metodológicas Explícitas',
    'rigor.item2.desc':
      'Correlação não é vendida como causalidade; outliers em compras públicas ou variações de valor unitário agregado são contextualizados tecnicamente.',
    'rigor.item3.title': 'Dados Públicos & Reprodutibilidade',
    'rigor.item3.desc':
      'Uso exclusivo de fontes abertas oficiais (MDIC, ANEEL, ONS, INMET, Compras.gov, IBGE, BCB, ANAC) com setup reproduzível via Docker Compose.',

    'case.back': '← Voltar para a vitrine',
    'case.repo': 'Ver Código no GitHub',
    'case.pbix': 'Baixar Arquivo .pbix',
    'case.datasource': 'Fonte Oficial dos Dados',
    'case.powerbi.title': 'Demonstração do Dashboard (Power BI)',
    'case.powerbi.walkthrough': 'Assistir Walkthrough Completo',
    'case.powerbi.preview': 'Preview Interativo',
    'case.powerbi.placeholder.title': 'Vídeo demonstrativo do Power BI em preparação',
    'case.powerbi.placeholder.desc':
      'Este estudo de caso está na etapa de engenharia de dados e consultas SQL. Assim que a camada Gold no PostgreSQL estiver validada, o vídeo navegando pelos filtros e visuais do Power BI será publicado neste player.',
    'case.questions.title': 'Perguntas de Negócio',
    'case.deliverables.title': 'Entregáveis Técnicos',
    'case.caveat.title': 'Cuidado Analítico & Limitações Metodológicas',
    'case.skills.title': 'Intensidade de Competências no Projeto',

    'footer.role': 'BI, Analytics Engineering & Data Engineering',
    'footer.note':
      'Construído com Astro. Todos os projetos utilizam exclusivamente dados públicos abertos ou sintéticos independentes.',
  },
  en: {
    'nav.projects': 'Flagship Projects',
    'nav.pillars': 'Specializations',
    'nav.roadmap': 'Catalog & Roadmap',
    'nav.methodology': 'Engineering Rigor',
    'nav.github': 'GitHub',
    'nav.linkedin': 'LinkedIn',
    'theme.toggle': 'Toggle light/dark theme',

    'hero.eyebrow': 'Data & Analytics Engineering Portfolio',
    'hero.title': 'Reproducible data products for industrial, economic, and operational decisions.',
    'hero.subtitle':
      'Professional background in BI and industrial analytics combined with hands-on SQL mastery, dimensional modeling (Star Schema / Data Warehouse), data pipelines, and predictive modeling — built exclusively on auditable public datasets.',
    'hero.cta.primary': 'Explore Flagship Projects',
    'hero.cta.secondary': 'View GitHub Profile',
    'hero.metric1.label': 'Core Focus',
    'hero.metric1.value': 'SQL, DW & Pipelines',
    'hero.metric2.label': 'Executive BI',
    'hero.metric2.value': 'Power BI & Storytelling',
    'hero.metric3.label': 'Engineering Standard',
    'hero.metric3.value': 'Docker, CI & Testing',

    'pillars.eyebrow': 'Technical Positioning',
    'pillars.title': 'Three complementary specialization pillars',
    'pillars.subtitle':
      'Fewer throwaway notebooks, more end-to-end architecture: from traceable raw ingestion to tuned dimensional models and executive dashboards.',
    'pillar1.title': 'Analytics Engineering',
    'pillar1.desc':
      'Dimensional modeling (Star Schema), strict grain definition, advanced PostgreSQL (CTEs, Window Functions), EXPLAIN ANALYZE query tuning, and tested dbt Core transformations.',
    'pillar2.title': 'Data Engineering',
    'pillar2.desc':
      'Idempotent ingestion from REST APIs and large public microdata files, Medallion architecture (Bronze/Silver/Gold), Apache Airflow orchestration, Docker Compose, and GitHub Actions CI.',
    'pillar3.title': 'Business Analytics & Data Science',
    'pillar3.desc':
      'Industrial KPIs, international trade, wind energy & power sector analytics, and applied econometrics with honest baselines, methodological caveats, and business framing.',

    'projects.eyebrow': 'Priority Track',
    'projects.title': 'Flagship Case Studies',
    'projects.subtitle':
      'Three deep-dive data products prioritized for real-world data messiness, dimensional modeling complexity, and SQL/DW performance.',
    'projects.card.cta': 'Read Case Study',
    'projects.card.repo': 'Repository',
    'status.completed': 'Completed',
    'status.in-progress': 'In Development (MVP)',
    'status.planned': 'Up Next in Track',

    'roadmap.eyebrow': 'Medium-Term Vision',
    'roadmap.title': 'Technical Backlog & Competency Matrix',
    'roadmap.subtitle':
      'Complementary projects mapped for progressive mastery across high-volume partitioning, econometrics, ML inference APIs, and Lakehouse architecture.',
    'roadmap.col.project': 'Project',
    'roadmap.col.domain': 'Domain & Public Source',
    'roadmap.col.stack': 'Technical Focus',
    'roadmap.col.matrix': 'Intensity (1–5)',

    'rigor.eyebrow': 'Quality Standard',
    'rigor.title': 'How every project in this portfolio is engineered',
    'rigor.item1.title': '100% Hand-Crafted & Auditable SQL',
    'rigor.item1.desc':
      'Analytical queries, indexing strategies, and EXPLAIN ANALYZE execution plans are authored and verified by hand, with strict reconciliation against raw staging tables.',
    'rigor.item2.title': 'Explicit Methodological Caveats',
    'rigor.item2.desc':
      'Correlation is never oversold as causality; procurement price outliers and aggregated trade unit values are framed with proper domain caveats.',
    'rigor.item3.title': 'Open Public Data & Reproducibility',
    'rigor.item3.desc':
      'Built strictly on public open data (Comex Stat, ANEEL, ONS, INMET, Compras.gov, IBGE, BCB, ANAC) with one-command Docker Compose setup.',

    'case.back': '← Back to showcase',
    'case.repo': 'View Source on GitHub',
    'case.pbix': 'Download .pbix File',
    'case.datasource': 'Official Data Source',
    'case.powerbi.title': 'Executive Dashboard Demo (Power BI)',
    'case.powerbi.walkthrough': 'Watch Full Walkthrough',
    'case.powerbi.preview': 'Interactive Loop Preview',
    'case.powerbi.placeholder.title': 'Power BI video walkthrough in preparation',
    'case.powerbi.placeholder.desc':
      'This case study is currently in the data engineering and SQL modeling stage. Once the PostgreSQL Gold layer is validated, the recorded Power BI walkthrough demonstrating filters and executive visuals will be embedded right here.',
    'case.questions.title': 'Key Business Questions',
    'case.deliverables.title': 'Technical Deliverables',
    'case.caveat.title': 'Analytical Rigor & Methodological Caveats',
    'case.skills.title': 'Project Competency Intensity',

    'footer.role': 'BI, Analytics Engineering & Data Engineering',
    'footer.note':
      'Built with Astro. All projects exclusively use open public datasets or independently generated synthetic data.',
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, firstSegment] = url.pathname.split('/');
  if (firstSegment === 'en') return 'en';
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function getLocalizedPath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'pt-br') {
    return clean;
  }
  return clean === '/' ? '/en/' : `/en${clean}`;
}

export function getAlternateLangUrl(url: URL, targetLang: Lang): string {
  const rawPath = url.pathname.replace(/^\/en(\/|$)/, '/');
  return getLocalizedPath(rawPath, targetLang);
}
