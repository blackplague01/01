# ArtOfBlackPlague — Urgência, Matéria e Ritual

Território editorial, arquivo vivo e filtro honesto de interlocução de **ArtOfBlackPlague**.

* **Site publicado (GitHub Pages):** [https://blackplague01.github.io/01/](https://blackplague01.github.io/01/)
* **Ativação / status do deploy:** *Settings → Pages → Build and deployment* (`Deploy from a branch` · branch `main` · pasta `/ (root)`).

---

## Estrutura do território

1. **Limiar (`#limiar`)** — abertura, declaração de território e espaço do registro em vídeo.
2. **O Ensaio (`#ensaio`)** — *Urgência Artística, Tatuagem e o Lugar do Ritual* (com a distinção *Mercado / Serviço vs. Arte / Ritual*).
3. **Arquivo Vivo (`#arquivo`)** — cadernos, gravuras, matrizes e inscrições selecionadas na pele.
4. **Pesquisa (`#pesquisa`)** — eixos de reflexão e biblioteca comentada da urgência.
5. **O Pacto (`#pacto`)** — filtro honesto de contato e interlocução.

## Como evoluir o site

Quase toda atualização futura acontece em um único arquivo: **[src/data/siteContent.js](src/data/siteContent.js)**.

* **Publicar o vídeo:** preencha `limiar.video.embedUrl` com a URL de incorporação (YouTube/Vimeo).
* **Adicionar obras no Arquivo Vivo:** salve a imagem em `assets/arquivo/` e aponte `image: './assets/arquivo/arquivo.jpg'` em `arquivo.entries`.
* **Adicionar links na Biblioteca:** preencha o campo `url` em cada obra de `pesquisa.library`.
* **Ativar botão de e-mail em O Pacto:** preencha `pacto.contactEmail`.

## Desenvolvimento local

Por usar ES6 Modules nativos (sem build nem frameworks), rode qualquer servidor estático na raiz do projeto — por exemplo:

```bash
python -m http.server 4173
```
