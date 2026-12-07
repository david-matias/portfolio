# Arquitetura do Portfólio, Organização Multi-Repo e Estratégia de Deploy

Este documento define a arquitetura técnica do ecossistema de portfólio de **José David Matias Sousa**, cobrindo a organização local de repositórios, o site vitrine central em **Astro** e a estratégia de hospedagem a **custo zero**.

---

## 1. Visão Geral do Ecossistema

O portfólio é dividido em **duas camadas desacopladas**:

1. **Repositório Central / Vitrine Executiva (`portfolio`):** Ponto de entrada para recrutadores, gestores de BI/Dados e lideranças técnicas. Contém o site em **Astro**, estudos de caso resumidos, vídeos demonstrativos dos dashboards em Power BI, diagramas de arquitetura e a governança do workspace no Antigravity.
2. **Repositórios Técnicos Independentes (`projects/<nome-do-projeto>`):** Cada projeto de dados possui seu próprio repositório no GitHub (`github.com/david-matias/<repo>`), com código de ingestão, modelagem SQL/dbt, Docker, testes automatizados e GitHub Actions próprios.

```mermaid
flowchart LR
    subgraph GitHub["GitHub (david-matias)"]
        R0["Repo Central: portfolio<br/>(Site Astro + Docs + Skills)"]
        R1["brazil-trade-intelligence"]
        R2["public-procurement-intelligence"]
        R3["wind-energy-analytics"]
        RN["... demais projetos (04 a 10)"]
    end

    subgraph Hosting["Hospedagem Gratuita (Produção)"]
        CF["Cloudflare Pages<br/>(Site Central Astro + CDN Global)"]
        YT["YouTube Não-Listado / WebM<br/>(Walkthroughs Power BI)"]
        REL["GitHub Releases<br/>(Download opcional do .pbix)"]
        HF["Hugging Face Spaces (Docker)<br/>(APIs FastAPI / ML - Proj. 07)"]
    end

    R0 -->|Deploy automático via Push| CF
    CF -->|Links técnicos & código| R1 & R2 & R3 & RN
    CF -->|Embed limpo / Vídeo fluido| YT
    R1 & R2 & R3 -->|Artefato binário| REL
    RN -->|Container Docker| HF
```

---

## 2. Organização Local do Workspace (Multi-Repo sem conflito de Submódulos)

Para trabalhar em todos os projetos dentro de uma única janela do Antigravity sem misturar históricos Git nem criar submódulos acidentais, a pasta `projects/*` é ignorada no `.gitignore` do repositório raiz:

```text
Portifolio/                                    # [Git Repo Central: portfolio]
├── AGENTS.md                                  # Regras globais (Modo Tutor SQL + Segurança)
├── .agents/
│   └── skills/                                # Automação de scaffolding e revisão SQL
├── docs/
│   ├── ARCHITECTURE.md                        # Este documento
│   └── PORTFOLIO-ROADMAP.md                   # Plano mestre e catálogo dos 10 projetos
├── scripts/
│   └── clone-projects.ps1                     # Script para clonar todos os repos no PC pessoal
├── site/                                      # Aplicação Web em Astro (Vitrine)
│   ├── src/
│   │   ├── content/projects/                  # Case studies em MDX (1 arquivo por projeto)
│   │   ├── components/                        # Cards, VideoPlayer Power BI, Badges de Stack
│   │   └── pages/                             # Home, Projetos, Sobre, Currículo
│   ├── public/videos/previews/                # Loops curtos (.webm de 3-8s, < 3MB)
│   └── astro.config.mjs
└── projects/                                  # [Ignorado pelo Git raiz — Clones independentes]
    ├── brazil-trade-intelligence/             # [Git Repo próprio] Prioridade 1 (MVP)
    ├── public-procurement-intelligence/       # [Git Repo próprio] Prioridade 2
    ├── wind-energy-analytics/                 # [Git Repo próprio] Prioridade 3
    ├── flight-operations-analytics/           # [Git Repo próprio]
    ├── ecommerce-data-warehouse/              # [Git Repo próprio]
    ├── brazil-economic-observatory/           # [Git Repo próprio]
    ├── industrial-predictive-maintenance/     # [Git Repo próprio]
    ├── brazil-labor-market-analytics/         # [Git Repo próprio]
    ├── fuel-price-intelligence/               # [Git Repo próprio]
    └── urban-mobility-lakehouse/              # [Git Repo próprio]
```

### Como funciona a transição entre máquinas (Corporativa ↔ Pessoal):
1. Tudo o que está na raiz (`AGENTS.md`, `.agents/skills/`, `docs/`, `site/`, `scripts/`) sobe para o repositório central `portfolio` no GitHub.
2. Em seu computador pessoal, basta clonar o repositório `portfolio` e rodar `./scripts/clone-projects.ps1`: ele clonará automaticamente cada repositório existente da sua conta `github.com/david-matias` para dentro de `projects/`.
3. Cada subprojeto também recebe seu próprio `AGENTS.md` (via skill `scaffold-data-project`) para preservar o Modo Tutor caso seja aberto isoladamente.

---

## 3. Arquitetura da Vitrine Web (`site/` — Astro)

### Por que Astro?
- **Zero JS desnecessário por padrão:** Carregamento instantâneo (nota 100 no Lighthouse), ideal para recrutadores abrindo links pelo LinkedIn ou celular.
- **Content Collections (`MDX`):** Cada projeto concluído vira apenas um arquivo `.mdx` estruturado com metadados tipados (stack, competências, links GitHub, vídeo do Power BI, métricas de destaque), sem precisar reescrever HTML.
- **Suporte nativo a diagramas e código:** Destaque de sintaxe para trechos das suas melhores queries SQL e comparação de performance (`EXPLAIN ANALYZE`).

### Estratégia para os Vídeos de Power BI (Alta Qualidade + Site Leve)
Vídeos gravados de tela costumam ficar grandes (30 MB a 150 MB) e **não devem ser commitados brutos no Git** se passarem de poucos megabytes. Usaremos uma estratégia em 2 níveis na página de cada projeto:

1. **Preview instantâneo (Card / Topo do Case Study):**
   - Clipe curto de **5 a 10 segundos** em formato `.webm` (sem áudio, 720p/1080p comprimido com FFmpeg para **1,5 MB – 3 MB**), exibido em `<video autoplay loop muted playsinline>` mostrando a interatividade dos filtros do Power BI assim que o recrutador abre a página.
2. **Walkthrough Completo (1m30s a 3m):**
   - Vídeo completo (com ou sem narração explicando o problema de negócio e os insights) publicado como **Não Listado no YouTube** (ou hospedado no **Cloudflare R2** gratuito) e embutido de forma limpa na página do projeto e linkado no `README.md` do repositório técnico.
3. **Arquivo `.pbix` para avaliação técnica profunda:**
   - Anexado na aba **GitHub Releases** (ex.: `v1.0.0`) do repositório do projeto — mantém o `git clone` leve e oferece botão direto de *"Download .pbix"* no site Astro.

---

## 4. Estratégia de Deploy e Hospedagem (Custo R$ 0,00)

| Componente | Serviço Recomendado | Plano Gratuito / Limites | Como funciona o Deploy |
| :--- | :--- | :--- | :--- |
| **Site Central (`site/` Astro)** | **Cloudflare Pages** *(ou Vercel)* | Banda ilimitada, SSL automático, builds automáticos | Conectado ao repo `portfolio` no GitHub (`Root directory: site`, comando `npm run build`, saída `dist`). Cada `git push` atualiza o site em ~40s. |
| **Domínio** | Subdomínio `.pages.dev` *(ou domínio próprio futuro `.dev` / `.com.br`)* | `*.pages.dev` é 100% gratuito | Configurado automaticamente na Cloudflare Pages. |
| **Bancos & ETL (Projetos 01–10)** | **Docker Compose Local + GitHub Actions (CI)** | 2.000 min/mês grátis no GitHub Actions (ilimitado para repos públicos!) | Recrutadores validam qualidade via badge *CI Passing* (`pytest`, `ruff`, `sqlfluff`) e reproduzem com 1 comando (`docker compose up`). |
| **Vídeos Longos Power BI** | **YouTube (Não Listado)** ou **Cloudflare R2** | Gratuito (R2 tem 10 GB grátis sem taxa de banda) | Embed direto no MDX do Astro. |
| **APIs de Machine Learning (Proj. 07)** | **Hugging Face Spaces (SDK Docker)** | Gratuito (2 vCPUs, 16 GB RAM) | Sobe o `Dockerfile` da API FastAPI com documentação Swagger interativa (`/docs`) acessível por URL pública. |

---

## 5. Fluxo de Trabalho Padrão por Projeto

Para cada novo projeto (começando pelo **01 — `brazil-trade-intelligence`**):

1. **Planejamento & Sabatina (`/grill-me` ou `/plan`):** Definir escopo do MVP, período dos dados, granularidade da Fato e Dimensões antes de escrever código.
2. **Scaffolding Inicial:** Usar a skill `scaffold-data-project` para gerar a estrutura padronizada dentro de `projects/<repo>` e conectar ao repositório remoto no GitHub.
3. **Infra & Ingestão (Com apoio total do Antigravity):** Subir PostgreSQL via Docker Compose e implementar script Python reproduzível de coleta/carga na camada Bronze/Staging.
4. **Modelagem & Trilha SQL (Autoria 100% sua + Antigravity em Modo Tutor):** Escrever DDL dimensional, validações, as consultas de negócio e otimizações com `EXPLAIN ANALYZE`.
5. **Visualização Power BI:** Conectar o Power BI Desktop ao PostgreSQL local (camada Gold), construir o dashboard, gravar o preview `.webm` + walkthrough e gerar prints.
6. **Publicação Dupla:**
   - No repo do projeto: `README.md` em inglês completo + Release `v1.0.0` com o `.pbix`.
   - No repo central (`site/`): adicionar um novo arquivo `.mdx` publicando o estudo de caso na vitrine Astro.
