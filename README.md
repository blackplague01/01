# 07 — Site Autoral (`ArtOfBlackPlague`)

Território editorial, arquivo vivo e filtro honesto de interlocução de **ArtOfBlackPlague**. Construído em HTML, CSS e Vanilla JS (ES6 Modules) — sem frameworks pesados nem build obrigatório, pronto para crescer no seu ritmo e publicar em qualquer host estático (Cloudflare Pages, Netlify, GitHub Pages).

## Como visualizar localmente

Clique duas vezes em `abrir_site.bat` ou rode na pasta do projeto:

```powershell
python -m http.server 4173
```

Depois abra `http://localhost:4173` no navegador.

## Como evoluir o site no dia a dia

Quase toda evolução futura acontece em um único arquivo: **[src/data/siteContent.js](src/data/siteContent.js)**.

- **Editar textos do Limiar ou do Ensaio:** altere `limiar` e `ensaio.sections`.
- **Publicar o registro em vídeo:** preencha `limiar.video.embedUrl` com a URL de embed (YouTube/Vimeo) — o bloco reservado vira player automaticamente.
- **Adicionar gravuras, páginas de caderno ou peles (com consentimento):**
  1. Salve a imagem em `assets/arquivo/`.
  2. Adicione ou edite uma entrada em `arquivo.entries` apontando `image: './assets/arquivo/sua-imagem.jpg'`.
- **Expandir a Biblioteca de Pesquisa:** acrescente livros, cartas ou ensaios em `pesquisa.library`.
- **Ativar envio direto por e-mail no Pacto:** preencha `pacto.contactEmail`.

## Temas de leitura

- **Breu & Osso** (padrão): paleta sombria editorial (`#0c0d13`, `#c9a227`, osso).
- **Papel & Tinta**: leitura clara em tom de papel de gravura e nanquim, alternável no topo e salva no navegador.
