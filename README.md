# Data & Analytics Engineering Portfolio — Hub Central

[![Portfolio Site CI](https://github.com/david-matias/portfolio/actions/workflows/site-ci.yml/badge.svg)](https://github.com/david-matias/portfolio/actions/workflows/site-ci.yml)

Repositório central e vitrine web (**Astro 5**) do portfólio de dados de **José David Matias Sousa**.

- **GitHub:** [github.com/david-matias](https://github.com/david-matias)
- **LinkedIn:** [linkedin.com/in/jdavidmatias](https://www.linkedin.com/in/jdavidmatias)

## Estrutura deste Repositório

- [`site/`](./site/) — Aplicação web bilíngue (`PT-BR` / `EN`) em **Astro + MDX** com tema dual (escuro/claro), estudos de caso executivos e showcase para vídeos demonstrativos de **Power BI**.
- [`docs/PORTFOLIO-ROADMAP.md`](./docs/PORTFOLIO-ROADMAP.md) — Plano de desenvolvimento, catálogo de projetos, matriz de competências e critérios de conclusão.
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Arquitetura multi-repo, organização da vitrine e estratégia de hospedagem gratuita.
- [`projects/`](./projects/) — Diretório local (ignorado pelo Git raiz) onde residem os clones independentes de cada repositório técnico do portfólio.
- [`scripts/clone-projects.ps1`](./scripts/clone-projects.ps1) — Script para clonar/atualizar todos os repositórios dos projetos em uma nova máquina.
- [`AGENTS.md`](./AGENTS.md) & [`.agents/skills/`](./.agents/skills/) — Governança de confidencialidade e **Modo Tutor Socrático de SQL** para o Antigravity.

## Deploy Automático (Cloudflare Pages)

1. No painel da **Cloudflare** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Selecione o repositório `david-matias/portfolio`.
3. Configure os parâmetros de build:
   - **Project name:** `david-matias-portfolio` (ou seu domínio customizado)
   - **Production branch:** `main`
   - **Root directory (advanced):** `site`
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Clique em **Save and Deploy**. A cada `git push` na branch `main`, a vitrine será reconstruída e publicada automaticamente.
