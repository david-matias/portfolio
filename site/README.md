# Vitrine Web do Portfólio (`site/` — Astro)

Aplicação web estática, bilíngue (**PT-BR** e **EN**) e com tema dual (**Escuro / Claro**), construída em **Astro 5 + MDX** para apresentar os estudos de caso e demonstrações em Power BI do portfólio de **José David Matias Sousa**.

## Comandos Locais

```powershell
cd site
npm install
npm run dev      # Servidor local em http://localhost:4321
npm run build    # Gera a versão estática otimizada em ./dist
npm run preview  # Testa a build de produção localmente
```

## Como Adicionar ou Atualizar um Projeto

Cada estudo de caso em destaque possui duas versões em `src/content/projects/`:
- Português: `src/content/projects/pt-br/<slug>.mdx`
- Inglês: `src/content/projects/en/<slug>.mdx`

Quando finalizar o dashboard no **Power BI**:
1. Grave um clipe curto (5–10s) `.webm` otimizado e salve em `public/videos/previews/<slug>.webm` (veja instruções em `public/videos/README.md`).
2. Publique o vídeo completo (1m30s–3m) como **Não Listado no YouTube** (ou Cloudflare R2).
3. Anexe o `.pbix` na aba **GitHub Releases** do repositório técnico do projeto.
4. Atualize o frontmatter do `.mdx`:
   ```yaml
   status: completed
   previewVideo: "/videos/previews/brazil-trade-intelligence.webm"
   walkthroughEmbedUrl: "https://www.youtube-nocookie.com/embed/SEU_ID"
   pbixReleaseUrl: "https://github.com/david-matias/brazil-trade-intelligence/releases/latest"
   ```
   O componente `PowerBIShowcase.astro` trocará automaticamente o preview estrutural pelo player de vídeo com abas (*Preview Interativo* / *Walkthrough Completo*).

## Deploy Gratuito (Cloudflare Pages ou Vercel)

- **Repositório conectado:** repositório central do portfólio no GitHub
- **Root directory:** `site`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node.js version:** `20` ou `22+`
