# Vídeos Demonstrativos do Power BI (`public/videos/`)

Para manter o repositório Git leve e o site em Astro ultrarrápido:

1. **Previews curtos (`public/videos/previews/<slug>.webm`):**
   - Clipes silenciosos de **5 a 10 segundos** mostrando interação com filtros e visuais do Power BI.
   - Tamanho alvo: **1,5 MB a 3 MB**.
   - Comando sugerido com `ffmpeg` para converter uma gravação `.mp4` em `.webm` otimizado:
     ```bash
     ffmpeg -i gravacao-powerbi.mp4 -ss 00:00:02 -t 00:00:08 -an -vf "scale=1280:-2,fps=24" -c:v libvpx-vp9 -crf 34 -b:v 0 public/videos/previews/brazil-trade-intelligence.webm
     ```
   - Depois, preencha no frontmatter do `.mdx` do projeto:
     ```yaml
     previewVideo: "/videos/previews/brazil-trade-intelligence.webm"
     ```

2. **Walkthrough completo (1m30s a 3m):**
   - Suba o vídeo completo como **Não Listado no YouTube** (ou bucket público no **Cloudflare R2**) e informe a URL de embed no frontmatter do `.mdx`:
     ```yaml
     walkthroughEmbedUrl: "https://www.youtube-nocookie.com/embed/SEU_VIDEO_ID"
     ```

3. **Arquivo `.pbix` para download:**
   - Publique o `.pbix` na aba **GitHub Releases** do repositório técnico do projeto e adicione o link em `pbixReleaseUrl` no `.mdx`.
