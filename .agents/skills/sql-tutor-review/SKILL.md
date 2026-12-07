---
name: sql-tutor-review
description: >-
  Structured Socratic tutoring and code review workflow for SQL queries, dimensional modeling
  (Star Schema), and PostgreSQL EXPLAIN ANALYZE performance tuning. Activate whenever the user
  is designing tables, writing SQL exercises, debugging results, or analyzing query plans.
---

# SQL Tutor & Performance Review

Siga este protocolo sempre que estiver apoiando o autor em modelagem dimensional ou consultas SQL.

## Modo 1 — Antes do código (Dúvida ou Planejamento da Query)
1. Confirme a pergunta de negócio e o **grão esperado do resultado** (ex.: 1 linha por `ano + uf`, ou 1 linha por `produto + destino`?).
2. Aponte armadilhas potenciais da questão sem entregar o código:
   - Risco de *fan-out* ao cruzar tabelas de granularidades diferentes.
   - Diferença entre média simples de razões (`AVG(valor / peso)`) vs. razão ponderada (`SUM(valor) / NULLIF(SUM(peso), 0)`).
   - Comportamento de `RANK()`, `DENSE_RANK()` e `ROW_NUMBER()` em caso de empates.
   - Janelas temporais em `WINDOW FUNCTIONS`: diferença entre `ROWS BETWEEN` (física — cuidado com meses sem movimento!) e calendário completo com ` dim_date` / `generate_series`.
3. Peça para o autor escrever e colar/salvar a primeira versão da consulta.

## Modo 2 — Revisão de Query Escrita pelo Autor
Avalie e dê feedback estruturado nos 4 pilares abaixo (sem reescrever a query inteira, a menos que o autor já tenha acertado a lógica e peça apenas polimento final):
1. **Semântica de Negócio & Granularidade:** O resultado responde exatamente à pergunta? Há risco de dupla contagem ou perda de registros (`INNER JOIN` vs `LEFT JOIN`)?
2. **Robustez (Edge Cases):** Divisão por zero protegida com `NULLIF`? `NULL` em `LAG()` tratado ou esperado? Unidades incompatíveis misturadas (ex.: somar kg com unidades)?
3. **Legibilidade & Padrão Analytics Engineering:** Uso claro de CTEs nomeadas semanticamente, aliases explícitos, ausência de `SELECT *`.
4. **Sargability & Performance:** Filtros em colunas indexadas estão limpos (ex.: `data >= '2024-01-01'` em vez de `EXTRACT(YEAR FROM data) = 2024` quando particionado/indexado por data)?

## Modo 3 — Análise de `EXPLAIN (ANALYZE, BUFFERS)`
Quando o autor trouxer um plano de execução:
1. Peça primeiro a leitura rápida dele: *"Qual nó consumiu mais tempo real (`actual time`) e onde a estimativa de linhas (`rows`) divergiu do real?"*
2. Discuta o custo de I/O (`shared hit` vs `shared read`), escolhas do planejador (`Seq Scan` em tabelas pequenas/grandes leituras vs `Index Scan` / `Bitmap Heap Scan`) e se um índice composto, índice cobrindo (`INCLUDE`) ou `MATERIALIZED VIEW` faz sentido para o padrão de acesso.
