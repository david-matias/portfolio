# Portfólio de Dados — Plano de desenvolvimento

**Autor:** José David Matias Sousa  
**GitHub:** https://github.com/david-matias  
**LinkedIn:** https://www.linkedin.com/in/jdavidmatias  
**Versão:** 1.0 — 26/11/2026  
**Status:** Planejamento

## 1. Objetivo e posicionamento profissional

Construir evidências públicas de competência técnica em dados, complementando a experiência profissional em BI e analytics industrial. O portfólio deve priorizar prática de SQL, engenharia de dados, modelagem dimensional, Data Warehouse, qualidade de dados, infraestrutura em nuvem e experimentação de modelos preditivos.

Três eixos de especialização:

- **Analytics Engineering:** SQL avançado, modelagem dimensional e Data Warehouse.
- **Data Engineering:** pipelines, orquestração, qualidade de dados e infraestrutura.
- **Business Analytics e Data Science:** aplicações industriais, econômicas, logísticas e preditivas.

O objetivo não é acumular notebooks ou tecnologias, mas entregar produtos de dados reproduzíveis, documentados e capazes de responder a problemas de negócio. Três projetos excelentes têm mais valor que dez projetos superficiais.

### Restrições

- Utilizar exclusivamente dados públicos ou sintéticos gerados independentemente.
- Não utilizar dados, códigos, documentos, dashboards ou regras de negócio confidenciais de empregadores atuais ou anteriores, mesmo anonimizados.
- Desenvolver em equipamentos e contas pessoais, respeitando o contrato de trabalho e a propriedade intelectual.
- Escrever as consultas SQL pessoalmente; utilizar IA como tutora, revisora e apoio ao diagnóstico, não como substituta da prática.

## 2. Catálogo de projetos

### 01 — Brazil Trade Intelligence

**Repositório:** `brazil-trade-intelligence`  
**Dificuldade:** intermediária a avançada  
**Prioridade:** máxima para SQL e Data Warehouse.

**Objetivo:** construir uma plataforma de inteligência comercial para analisar importações, exportações e competitividade industrial brasileira.

**Perguntas de negócio:**
- Quais setores industriais possuem maior dependência de importações?
- Quais produtos apresentam maior crescimento nas exportações?
- Como evolui a balança comercial do Ceará?
- Quais mercados oferecem oportunidades de expansão?
- Como variam os valores unitários dos produtos exportados?

**Fonte:** [Comex Stat — MDIC, base de dados bruta](https://www.gov.br/mdic/pt-br/assuntos/comercio-exterior/estatisticas/base-de-dados-bruta). Arquivos públicos e tabelas de classificação de produtos.

**Competências:** PostgreSQL, SQL avançado, CTEs, window functions, índices, particionamento, Data Warehouse, modelagem dimensional, dbt e Power BI.

**Entregáveis:** ingestão reproduzível, modelo fato/dimensão, catálogo de consultas SQL, análise de desempenho e dashboard de comércio exterior.

**Cuidado analítico:** valor unitário agregado não equivale necessariamente a preço de mercado; variações de composição, unidades e qualidade podem afetá-lo. Dependência de importações exige dados complementares de produção ou consumo interno.

### 02 — Wind Energy Analytics

**Repositório:** `wind-energy-analytics`  
**Dificuldade:** avançada  
**Prioridade:** destaque para candidaturas no setor eólico, incluindo a Aeris.

**Objetivo:** monitorar e analisar a expansão, capacidade e geração eólica brasileira.

**Perguntas de negócio:**
- Quais estados possuem maior capacidade instalada?
- Como evoluiu a expansão do setor eólico?
- Qual a relação entre condições meteorológicas e geração de energia?
- Quais regiões concentram novos empreendimentos?
- É possível prever a geração de energia?

**Fontes:** [ANEEL — SIGA](https://dadosabertos.aneel.gov.br/dataset/siga-sistema-de-informacoes-de-geracao-da-aneel), [ONS — Dados Abertos](https://dados.ons.org.br/) e [INMET — Dados históricos](https://portal.inmet.gov.br/dadoshistoricos/).

**Competências:** integração de múltiplas fontes, séries temporais, Data Lake, Lakehouse, Microsoft Fabric, pipelines e Machine Learning.

**Entregáveis:** integração de capacidade, geração e meteorologia, dashboard geográfico e temporal, experimento de previsão com baseline e avaliação de erro.

**Limite:** os dados dizem respeito à geração elétrica, não aos processos internos de fabricação de pás. Validar compatibilidade geográfica e temporal entre as fontes.

### 03 — Procurement Intelligence

**Repositório:** `public-procurement-intelligence`  
**Dificuldade:** intermediária a avançada.

**Objetivo:** plataforma de análise de compras públicas, fornecedores, preços e contratos.

**Perguntas de negócio:**
- Quais fornecedores concentram maior volume financeiro?
- Existem diferenças de preço para produtos comparáveis?
- Quais órgãos apresentam maior concentração de fornecedores?
- Como evoluem os preços dos materiais adquiridos?
- Quais contratos possuem valores atípicos?

**Fonte:** [Portal de Dados Abertos de Compras Públicas](https://www.gov.br/compras/pt-br/cidadao/portal-de-dados-abertos/portal-de-dados-abertos).

**Competências:** APIs REST, ingestão incremental, SQL, deduplicação, normalização, qualidade de dados, análise de outliers e Airflow.

**Entregáveis:** pipeline incremental, cadastro de entidades, indicadores de concentração e dispersão de preços, dashboard e testes de qualidade.

**Cuidado:** comparar itens com especificações e unidades equivalentes; valores atípicos não são prova de irregularidade.

### 04 — Flight Operations Analytics

**Repositório:** `flight-operations-analytics`  
**Dificuldade:** intermediária.

**Objetivo:** monitorar a eficiência operacional do transporte aéreo brasileiro.

**Perguntas de negócio:**
- Quais aeroportos apresentam mais atrasos?
- Quais rotas possuem maior índice de cancelamento?
- Existe relação entre horário, sazonalidade e atrasos?
- Quais companhias apresentam maior regularidade operacional?

**Fonte:** [ANAC — Voo Regular Ativo (VRA)](https://www.anac.gov.br/acesso-a-informacao/dados-abertos/areas-de-atuacao/voos-e-operacoes-aereas/voo-regular-ativo-vra).

**Competências:** SQL, window functions, funções de data, CTEs, views materializadas, análise de desempenho e Power BI.

**Entregáveis:** modelo de voos, aeroportos, rotas e companhias; indicadores de atraso e cancelamento; análises temporais; comparação de consultas e dashboard.

### 05 — E-commerce Analytics Platform

**Repositório:** `ecommerce-data-warehouse`  
**Dificuldade:** intermediária.

**Objetivo:** construir um Data Warehouse completo para uma operação de comércio eletrônico com dados públicos brasileiros.

**Perguntas de negócio:**
- Qual o perfil dos clientes recorrentes?
- Quais categorias apresentam maior faturamento?
- Quais vendedores apresentam maiores atrasos?
- Qual a relação entre prazo de entrega e satisfação?
- Como evoluem as vendas por região?

**Fonte:** [Brazilian E-Commerce Public Dataset — Olist](https://www.kaggle.com/olistbr/brazilian-ecommerce).

**Competências:** JOINs complexos, modelagem relacional, Star Schema, análise de cohort, RFM, dbt, testes de dados e Power BI.

**Entregáveis:** modelo dimensional, transformações SQL/dbt, análises de clientes e pedidos, indicadores de entrega e dashboard. Observar a granularidade de pedidos, itens e pagamentos para evitar dupla contagem.

### 06 — Brazil Economic Observatory

**Repositório:** `brazil-economic-observatory`  
**Dificuldade:** intermediária a avançada.

**Objetivo:** monitorar a atividade econômica e industrial brasileira e possíveis fatores explicativos, alinhando o portfólio ao interesse em Economia e econometria.

**Perguntas de negócio:**
- Como os juros se relacionam com a atividade industrial?
- Quais setores industriais apresentam maior crescimento?
- Como o câmbio se relaciona com as exportações?
- Existem indicadores antecedentes de desaceleração econômica?
- É possível prever a atividade industrial dos próximos meses?

**Fontes:** [IBGE — SIDRA](https://sidra.ibge.gov.br/) (incluindo Pesquisa Industrial Mensal), [Banco Central — Dados Abertos](https://dadosabertos.bcb.gov.br/) e Comex Stat.

**Competências:** APIs, econometria, regressão, correlação, séries temporais, Python, SQL e processamento incremental.

**Entregáveis:** base de séries econômicas, dashboard, modelos de previsão, comparação com baseline e relatório de limitações. Não interpretar correlação como causalidade.

### 07 — Industrial Predictive Maintenance

**Repositório:** `industrial-predictive-maintenance`  
**Dificuldade:** avançada.

**Objetivo:** desenvolver um modelo para identificação de condições associadas a falhas de equipamentos industriais.

**Perguntas de negócio:**
- Quais variáveis estão mais associadas às falhas?
- É possível identificar condições anormais de operação?
- Qual modelo apresenta melhor capacidade de detectar falhas?
- Qual o impacto econômico hipotético de falsos positivos e falsos negativos?

**Fonte:** [UCI — AI4I 2020 Predictive Maintenance Dataset](https://archive.ics.uci.edu/dataset/601/ai4i), base pública sintética.

**Competências:** classificação, feature engineering, XGBoost, Random Forest, desbalanceamento, precisão, recall, F1-score, FastAPI e Docker.

**Entregáveis:** notebook de experimentação, pipeline de treinamento, avaliação de modelos, API REST conteinerizada, testes e monitoramento demonstrativo. Declarar a natureza sintética da base; não confundir classificação de falha com previsão antecipada validada em campo.

### 08 — Labor Market Analytics

**Repositório:** `brazil-labor-market-analytics`  
**Dificuldade:** avançada.

**Objetivo:** plataforma de People Analytics para o mercado de trabalho formal brasileiro.

**Perguntas de negócio:**
- Quais setores estão gerando mais empregos?
- Quais regiões apresentam maiores salários de admissão?
- Como evolui o saldo de empregos industriais no Ceará?
- Quais ocupações apresentam maior movimentação de trabalhadores?
- Existe sazonalidade nas admissões e desligamentos?

**Fonte:** [Ministério do Trabalho — Estatísticas do trabalho, RAIS e Novo CAGED](https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/estatisticas-trabalho), microdados públicos não identificados.

**Competências:** grandes arquivos, SQL avançado, particionamento, Data Warehouse, modelagem dimensional e estatística.

**Entregáveis:** ingestão em escala, dimensões de ocupação, atividade econômica, localização e tempo; indicadores de emprego e remuneração; dashboard. Distinguir estoque de vínculos (RAIS) de movimentações (CAGED) e considerar mudanças metodológicas.

### 09 — Fuel Price Intelligence

**Repositório:** `fuel-price-intelligence`  
**Dificuldade:** intermediária.

**Objetivo:** monitorar preços de combustíveis e analisar seus impactos sobre custos de abastecimento.

**Perguntas de negócio:**
- Quais municípios apresentam maiores diferenças de preços?
- Qual a volatilidade dos preços por região?
- Como evolui o preço do diesel?
- Qual o impacto das variações no orçamento de uma frota hipotética?
- É possível identificar preços atípicos?

**Fonte:** [ANP — Série Histórica de Preços de Combustíveis](https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/serie-historica-de-precos-de-combustiveis), levantamentos periódicos em CSV.

**Competências:** ETL incremental, Airflow, PostgreSQL, SQL, estatística descritiva, detecção de anomalias e APIs REST.

**Entregáveis:** pipeline recorrente com controle de arquivos processados, indicadores de preço, simulador de custos de frota fictícia e dashboard.

### 10 — Urban Mobility Lakehouse

**Repositório:** `urban-mobility-lakehouse`  
**Dificuldade:** muito avançada.

**Objetivo:** construir uma plataforma Lakehouse para processar milhões de registros de viagens de táxi em Nova York.

**Perguntas de negócio:**
- Quais regiões concentram maior demanda?
- Quais períodos apresentam maiores valores por viagem?
- Como evolui a demanda ao longo dos anos?
- Qual a distribuição dos tempos e distâncias das viagens?
- É possível prever demanda por região e horário?

**Fonte:** [NYC Taxi & Limousine Commission — Trip Record Data](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page), registros em Parquet.

**Competências:** Spark, PySpark, Parquet, Delta Lake, Microsoft Fabric, arquitetura Medallion, particionamento e otimização de processamento.

**Entregáveis:** Lakehouse Bronze/Silver/Gold, transformações distribuídas, benchmarks de processamento e consultas, dashboard e experimento de previsão.

## 3. Matriz de competências

Escala qualitativa de intensidade de aprendizado: 1 (menor) a 5 (maior). Não constitui medição de proficiência.

| Projeto | SQL | DW | ETL | Cloud | BI | ML |
|---|---:|---:|---:|---:|---:|---:|
| Comércio exterior | 5 | 5 | 4 | 2 | 5 | 2 |
| Energia eólica | 4 | 4 | 5 | 5 | 5 | 5 |
| Compras públicas | 5 | 4 | 5 | 2 | 4 | 3 |
| Transporte aéreo | 5 | 4 | 3 | 2 | 5 | 3 |
| E-commerce | 5 | 5 | 3 | 2 | 5 | 3 |
| Economia | 3 | 3 | 4 | 2 | 4 | 5 |
| Manutenção preditiva | 2 | 2 | 3 | 2 | 3 | 5 |
| Mercado de trabalho | 5 | 5 | 4 | 3 | 5 | 3 |
| Combustíveis | 4 | 3 | 5 | 2 | 4 | 3 |
| Mobilidade urbana | 5 | 4 | 5 | 5 | 4 | 4 |

## 4. Roadmap sugerido

| Período | Projetos | Foco |
|---|---|---|
| Mês 1 | 01 e 05 | PostgreSQL, SQL, modelagem dimensional e DW |
| Mês 2 | 09 e 03 | Airflow, APIs, ingestão incremental, testes e idempotência |
| Mês 3 | 04 e 08 | Índices, particionamento e grandes volumes |
| Mês 4 | 06 e 07 | Econometria, forecasting, ML e APIs de inferência |
| Meses 5 e 6 | 02 e 10 | Fabric, Spark, Lakehouse e Medallion |

Cronograma indicativo, não compromisso de prazo. Desenvolver em tempo parcial, sem iniciar os dez projetos simultaneamente. Reduzir o escopo ou estender o calendário conforme necessário.

**Trilha mínima prioritária:** 01 (comércio exterior), 03 (compras públicas) e 02 (energia eólica).

## 5. Stack tecnológica recomendada

| Camada | Tecnologia |
|---|---|
| Banco de dados | PostgreSQL |
| Consultas | SQL |
| Processamento | Python, Pandas |
| Transformação | dbt Core |
| Orquestração | Apache Airflow |
| Armazenamento colunar | Parquet |
| Processamento distribuído | Apache Spark, PySpark |
| Lakehouse | Delta Lake |
| Cloud | Microsoft Fabric |
| Visualização | Power BI |
| APIs | FastAPI |
| Infraestrutura | Docker Compose |
| Versionamento | Git, GitHub |
| CI/CD | GitHub Actions |
| Testes | Pytest, dbt Tests |
| Qualidade de código | Ruff, SQLFluff |

Priorizar ferramentas locais e gratuitas. Fabric pode exigir licença, capacidade ou avaliação disponível. Não impor todas as tecnologias a cada projeto: justificar a complexidade por requisitos reais.

## 6. Arquitetura de referência

```mermaid
flowchart TD
    A[Fontes públicas: APIs, CSV, JSON, Parquet] --> B[Ingestão e orquestração: Python, Airflow]
    B --> C[Bronze: dados brutos e rastreabilidade]
    C --> D[Silver: tratamento, SQL, dbt e qualidade]
    D --> E[Gold: DW e Data Marts]
    E --> F[Power BI: Analytics]
    E --> G[ML: Predição]
    E --> H[FastAPI: Data Service]
```

**Camada transversal:** Docker, GitHub Actions, testes e documentação.

Esta é uma arquitetura de referência para projetos completos. Nos projetos iniciais, as camadas podem ser implementadas por schemas no PostgreSQL, sem necessidade de infraestrutura distribuída. Adicionar dbt e Airflow quando a primeira implementação estiver compreendida.

## 7. Organização dos repositórios

```text
brazil-trade-intelligence/
├── README.md
├── LICENSE
├── docker-compose.yml
├── .env.example
├── .gitignore
├── pyproject.toml
├── .github/
│   └── workflows/
├── docs/
│   ├── architecture.md
│   ├── business-requirements.md
│   ├── data-dictionary.md
│   └── adr/
├── src/
│   ├── ingestion/
│   ├── validation/
│   └── utils/
├── sql/
│   ├── ddl/
│   ├── queries/
│   └── optimization/
├── dbt/
│   ├── models/
│   └── tests/
├── airflow/
│   └── dags/
├── tests/
├── notebooks/
├── dashboards/
└── data/
    └── README.md
```

Adaptar a estrutura ao escopo. Não versionar arquivos brutos volumosos, segredos ou dados cuja redistribuição não seja autorizada.

### Padrão de README (preferencialmente em inglês)

1. Project overview: problema e público-alvo.
2. Business questions: perguntas de negócio e KPIs.
3. Data sources: origem, licença, período, granularidade e limitações.
4. Architecture: diagrama e fluxo de dados.
5. Data model: tabelas, chaves, relacionamentos e dicionário.
6. Getting started: dependências e comandos reproduzíveis.
7. Data quality and testing: validações e tratamento de falhas.
8. SQL analytics: consultas e justificativas.
9. Results: visualizações, conclusões e limitações.
10. Performance: benchmarks, planos de execução e decisões técnicas quando aplicáveis.
11. Roadmap: melhorias futuras.

Registrar decisões relevantes em ADRs (Architecture Decision Records). Licenciar apenas o código próprio conforme escolha do autor; a licença dos dados é independente.

## 8. Primeiro projeto — MVP Brazil Trade Intelligence

**Escopo:** três anos de dados inicialmente, com expansão posterior.  
**Stack:** PostgreSQL, Python, SQL, Docker, Power BI e GitHub.  
**Prazo indicativo:** 14 dias, com aproximadamente 33 horas de dedicação (25–35h como faixa de planejamento).

| Etapa | Horas | Concluída |
|---|---:|---|
| Configurar PostgreSQL com Docker | 2 | [ ] |
| Baixar dados do Comex Stat | 2 | [ ] |
| Implementar ingestão em Python | 4 | [ ] |
| Construir modelo dimensional | 5 | [ ] |
| Escrever 30 consultas SQL de negócio | 8 | [ ] |
| Analisar índices e planos de execução | 4 | [ ] |
| Construir dashboard Power BI | 5 | [ ] |
| Documentar e publicar no GitHub | 3 | [ ] |
| **Total** | **33** | |

### Trilha prática de SQL

| Nível | Conteúdos |
|---|---|
| 1 | SELECT, WHERE, GROUP BY, HAVING |
| 2 | INNER JOIN, LEFT JOIN, CASE WHEN |
| 3 | Subqueries, CTEs, UNION |
| 4 | LAG, LEAD, RANK, ROW_NUMBER |
| 5 | Médias móveis, acumulados, PARTITION BY |
| 6 | Views e materialized views |
| 7 | Índices, EXPLAIN e EXPLAIN ANALYZE |
| 8 | Particionamento e otimização |

### Sugestão de 30 exercícios de negócio

Esta lista complementa o plano inicial para transformar a meta de 30 consultas em uma atividade concreta. Ajustar nomes de campos conforme o dicionário oficial.

1. Total de exportações por ano.
2. Total de importações por ano.
3. Saldo comercial anual.
4. Exportações por UF.
5. Exportações do Ceará por mês.
6. Ranking de países de destino.
7. Ranking de produtos por valor exportado.
8. Volume exportado por produto e unidade compatível.
9. Valores unitários ponderados por produto.
10. Participação de cada UF nas exportações nacionais.
11. Crescimento anual das exportações por UF.
12. Crescimento anual por produto.
13. Variação mensal da balança comercial.
14. Média móvel de 12 meses.
15. Acumulado no ano.
16. Top 5 produtos por UF com RANK.
17. Top 3 destinos por produto com ROW_NUMBER.
18. Produtos exportados em um ano, mas não no seguinte.
19. Países de destino novos no recorte analisado.
20. Classificação de produtos por faixas de crescimento.
21. Participação dos cinco maiores destinos.
22. Índice de concentração de destinos (HHI).
23. Produtos cuja participação na pauta aumentou.
24. Comparação de exportações e importações por classificação comum.
25. Meses com saldo negativo por UF.
26. Identificação de lacunas temporais na carga.
27. Reconciliação de totais entre staging e modelo analítico.
28. Criar uma view analítica de indicadores mensais.
29. Criar uma materialized view e comparar desempenho.
30. Comparar EXPLAIN ANALYZE antes e depois de um índice pertinente.

Sempre validar denominadores, unidades, granularidade e resultados. Registrar consultas, explicações e planos de execução em `sql/`.

## 9. Critérios de conclusão e qualidade

- [ ] Problema de negócio e escopo definidos.
- [ ] Fontes públicas identificadas e termos de uso verificados.
- [ ] Instalação e execução reproduzíveis por outra pessoa.
- [ ] Modelo de dados e granularidade documentados.
- [ ] Validações de qualidade e tratamento de inconsistências implementados.
- [ ] Consultas SQL escritas e compreendidas pelo autor.
- [ ] Indicadores validados contra a origem.
- [ ] Dashboard, API ou modelo demonstrável, conforme o projeto.
- [ ] Limitações e decisões arquiteturais explícitas.
- [ ] README com resultados reais, imagens e instruções.
- [ ] Nenhum segredo, dado confidencial ou artefato corporativo publicado.

Para projetos preditivos, incluir baseline, validação temporal quando pertinente, métricas de erro e justificativa de viabilidade. Para pipelines recorrentes, incluir controle de reprocessamento, idempotência e testes adequados à escala.

## 10. Confidencialidade e segurança

- Não utilizar registros corporativos de empregadores, mesmo anonimizados.
- Não reutilizar código, consultas, documentos ou modelos proprietários da empresa.
- Não publicar imagens de dashboards corporativos.
- Utilizar contas e equipamentos pessoais.
- Verificar cláusulas de confidencialidade e propriedade intelectual do contrato de trabalho.
- Documentar origem, licenças e condições de redistribuição dos dados públicos.
- Manter credenciais, tokens e `.env` fora do Git; fornecer `.env.example` sem segredos.
- Evitar exposição de dados pessoais mesmo quando presentes em fontes públicas.
- Não apresentar experimentos pessoais como experiência profissional em produção.

O contrato de confidencialidade não foi analisado. Estas regras representam uma estratégia conservadora, não interpretação jurídica do contrato.

## 11. Repositórios em destaque no GitHub

| Repositório | Evidência principal |
|---|---|
| `brazil-trade-intelligence` | SQL avançado e Data Warehouse |
| `wind-energy-analytics` | Analytics no setor energético |
| `public-procurement-intelligence` | Pipelines e engenharia de dados |
| `brazil-economic-observatory` | Econometria e previsão |
| `industrial-predictive-maintenance` | Machine Learning industrial |
| `urban-mobility-lakehouse` | Big Data e Microsoft Fabric |

Fixar os repositórios conforme estiverem concluídos e apresentáveis, não apenas criados. Utilizar READMEs em inglês para desenvolver comunicação técnica e ampliar o alcance internacional.

## 12. Próximas ações

- [ ] Criar o projeto de planejamento do portfólio.
- [ ] Iniciar o repositório `brazil-trade-intelligence`.
- [ ] Definir requisitos, período e indicadores do MVP.
- [ ] Configurar PostgreSQL local com Docker.
- [ ] Implementar o primeiro ciclo de ingestão, modelagem e consultas SQL.
- [ ] Publicar o primeiro projeto completo antes de ampliar a stack.

## 13. Notas de manutenção deste documento

Este documento consolida as sugestões discutidas em 26/11/2026. Foram adicionados critérios de conclusão, entregáveis, ressalvas metodológicas e uma lista concreta de 30 exercícios SQL para facilitar a execução. As fontes e links foram preservados da proposta original; verificar disponibilidade, documentação, licenças e formatos antes de iniciar cada projeto. As estimativas de dificuldade, intensidade de aprendizado e prazos são orientativas. Nenhum dos dez projetos é apresentado como já implementado.
