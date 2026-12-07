---
name: scaffold-data-project
description: >-
  Initializes the standardized directory structure, configs (Docker Compose, pyproject.toml,
  linters, GitHub Actions CI, .gitignore, .env.example), ADR template, and local SQL Tutor
  AGENTS.md for a new data portfolio repository inside projects/<repo-name>. Use when starting
  one of the cataloged data projects.
---

# Scaffold Data Project

Use esta skill sempre que o usuário decidir iniciar a implementação técnica de um dos projetos de dados em `projects/<repo-name>`.

## Procedimento

1. **Confirmar parâmetros básicos** (se ainda não definidos na conversa):
   - Nome do repositório em `projects/<repo-name>` (ex.: `brazil-trade-intelligence`).
   - Stack específica do MVP daquele projeto (ex.: apenas `PostgreSQL + Python` no MVP inicial, sem criar pastas vazias de Airflow/Spark antes da hora).
   - Nome e e-mail pessoal do GitHub para configurar `git config --local` (nunca usar credenciais corporativas).

2. **Inicializar Git isolado dentro de `projects/<repo-name>`** (caso ainda não seja um clone):
   - Executar `git init -b main` dentro de `projects/<repo-name>`.
   - Configurar `git config --local user.name` e `git config --local user.email` conforme informado pelo autor.

3. **Gerar apenas a árvore necessária para a fase atual do projeto**:
   ```text
   projects/<repo-name>/
   ├── AGENTS.md                 # Cópia enxuta da regra de Modo Tutor SQL + Confidencialidade
   ├── README.md                 # Template em inglês seguindo as 11 seções do roadmap
   ├── LICENSE                   # MIT License (apenas para o código autoral)
   ├── .gitignore                # Ignorando data/raw, data/processed, .env, *.pbix pesados, .venv
   ├── .env.example              # Variáveis de banco sem segredos reais
   ├── docker-compose.yml        # PostgreSQL com healthcheck e volume nomeado
   ├── pyproject.toml            # Python + ruff + pytest + sqlfluff configurados para dialect postgres
   ├── .github/workflows/ci.yml  # Linting Python (ruff), SQL (sqlfluff) e testes (pytest)
   ├── docs/
   │   ├── architecture.md
   │   ├── business-requirements.md
   │   ├── data-dictionary.md
   │   └── adr/
   │       └── 0001-initial-architecture.md
   ├── src/
   │   ├── ingestion/
   │   ├── validation/
   │   └── utils/
   ├── sql/
   │   ├── ddl/                  # Vazio ou apenas comentários guia (autor escreve a modelagem!)
   │   ├── queries/              # Vazio (autor escreve as consultas!)
   │   └── optimization/         # Para registrar EXPLAIN ANALYZE antes/depois
   ├── tests/
   ├── dashboards/
   │   └── screenshots/
   └── data/
       └── README.md             # Instruções de origem, licença e reprodução dos dados brutos
   ```

4. **Respeitar estritamente o Modo Tutor**:
   - **NÃO** pré-preencher `sql/ddl/*.sql` com o Star Schema pronto nem `sql/queries/*.sql` com respostas das perguntas de negócio.

5. **Validação**:
   - Verificar `git status` dentro de `projects/<repo-name>` garantindo que o `.git` pertence ao subprojeto e que a raiz `Portifolio` continua ignorando `projects/*`.
