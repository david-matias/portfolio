import type { Lang } from '../i18n/ui';

export interface RoadmapItem {
  code: string;
  repo: string;
  title: Record<Lang, string>;
  domain: Record<Lang, string>;
  source: string;
  focus: string[];
  scores: {
    sql: number;
    dw: number;
    etl: number;
    cloud: number;
    bi: number;
    ml: number;
  };
}

export const backlogProjects: RoadmapItem[] = [
  {
    code: '05',
    repo: 'ecommerce-data-warehouse',
    title: {
      'pt-br': 'E-commerce Analytics Platform',
      en: 'E-commerce Analytics Platform',
    },
    domain: {
      'pt-br': 'Varejo Digital, Cohort & RFM',
      en: 'Digital Retail, Cohort & RFM',
    },
    source: 'Olist Public Dataset',
    focus: ['Star Schema', 'dbt Core', 'JOINs Complexos', 'Power BI'],
    scores: { sql: 5, dw: 5, etl: 3, cloud: 2, bi: 5, ml: 3 },
  },
  {
    code: '09',
    repo: 'fuel-price-intelligence',
    title: {
      'pt-br': 'Fuel Price Intelligence',
      en: 'Fuel Price Intelligence',
    },
    domain: {
      'pt-br': 'Custos Logísticos & Combustíveis',
      en: 'Logistics Costs & Fuel Prices',
    },
    source: 'ANP (Série Histórica)',
    focus: ['ETL Incremental', 'Airflow', 'PostgreSQL', 'Detecção de Outliers'],
    scores: { sql: 4, dw: 3, etl: 5, cloud: 2, bi: 4, ml: 3 },
  },
  {
    code: '04',
    repo: 'flight-operations-analytics',
    title: {
      'pt-br': 'Flight Operations Analytics',
      en: 'Flight Operations Analytics',
    },
    domain: {
      'pt-br': 'Eficiência Operacional Aérea',
      en: 'Aviation Operational Efficiency',
    },
    source: 'ANAC (VRA)',
    focus: ['Window Functions', 'Materialized Views', 'Tuning SQL', 'Power BI'],
    scores: { sql: 5, dw: 4, etl: 3, cloud: 2, bi: 5, ml: 3 },
  },
  {
    code: '08',
    repo: 'brazil-labor-market-analytics',
    title: {
      'pt-br': 'Labor Market Analytics',
      en: 'Labor Market Analytics',
    },
    domain: {
      'pt-br': 'Mercado de Trabalho Formal & Indústria',
      en: 'Formal Labor Market & Industry',
    },
    source: 'RAIS & Novo CAGED',
    focus: ['Grandes Volumes', 'Particionamento', 'Data Warehouse', 'Estatística'],
    scores: { sql: 5, dw: 5, etl: 4, cloud: 3, bi: 5, ml: 3 },
  },
  {
    code: '06',
    repo: 'brazil-economic-observatory',
    title: {
      'pt-br': 'Brazil Economic Observatory',
      en: 'Brazil Economic Observatory',
    },
    domain: {
      'pt-br': 'Macroeconomia & Atividade Industrial',
      en: 'Macroeconomics & Industrial Activity',
    },
    source: 'IBGE (SIDRA / PIM) & BCB',
    focus: ['Econometria', 'Séries Temporais', 'APIs', 'Python & SQL'],
    scores: { sql: 3, dw: 3, etl: 4, cloud: 2, bi: 4, ml: 5 },
  },
  {
    code: '07',
    repo: 'industrial-predictive-maintenance',
    title: {
      'pt-br': 'Industrial Predictive Maintenance',
      en: 'Industrial Predictive Maintenance',
    },
    domain: {
      'pt-br': 'Confiabilidade & Falhas Industriais',
      en: 'Industrial Reliability & Failure Detection',
    },
    source: 'UCI AI4I 2020 Dataset',
    focus: ['XGBoost', 'Desbalanceamento', 'FastAPI', 'Docker'],
    scores: { sql: 2, dw: 2, etl: 3, cloud: 2, bi: 3, ml: 5 },
  },
  {
    code: '10',
    repo: 'urban-mobility-lakehouse',
    title: {
      'pt-br': 'Urban Mobility Lakehouse',
      en: 'Urban Mobility Lakehouse',
    },
    domain: {
      'pt-br': 'Processamento Distribuído em Escala',
      en: 'Large-Scale Distributed Processing',
    },
    source: 'NYC TLC (Parquet)',
    focus: ['PySpark', 'Delta Lake', 'Medallion', 'Microsoft Fabric'],
    scores: { sql: 5, dw: 4, etl: 5, cloud: 5, bi: 4, ml: 4 },
  },
];
