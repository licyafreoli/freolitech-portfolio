# Licya Oliveira — portfólio

Página única com uma floresta em 3D, em seis idiomas, publicada no GitHub Pages.

## Mexer no site

```
npm install      # só na primeira vez
npm run dev      # gera e abre em http://localhost:5391
```

Edite sempre dentro de `src/` e rode `npm run dev` (ou `npm run build`) de novo. Os arquivos da raiz
(`index.html`, `pt/`, `es/`, `de/`, `fr/`, `it/`, `b/`, `assets/`, `sw.js`, `sitemap.xml`, `404.html`) são gerados: qualquer mudança
feita direto neles se perde. Eles vão junto no commit, porque o GitHub Pages publica a raiz.

| Quero mudar… | Arquivo |
| --- | --- |
| textos da página, em qualquer idioma | `src/i18n.js` |
| projetos, links, cores, textos pt/en dos projetos | `src/content.js` |
| ordem e estrutura da página | `src/index.html` |
| visual | `src/styles.css` |
| floresta 3D | `src/world.js` |
| bichos (veados, coruja, coelho, cisnes, peixes) | `src/creatures.js` |
| água, reflexos e ondas | `src/water.js` |
| pedras, troncos e musgo | `src/woods.js` |
| escultura por código (músculo → malha com esqueleto) | `src/sculpt.js` |
| imagens | originais em `src/art/`, depois `python tools/images.py` |
| imagem de compartilhamento e primeiro quadro | `tools/capture.mjs`, depois `tools/posters.py` |
| endereço do site (domínio próprio) | linha `SITE` em `build.mjs` |
| registro de visitas | linha `VISITS` em `build.mjs` |

## Idioma

No endereço principal, o idioma vem do navegador de quem abre (inglês quando não é nenhum dos seis). Quem escolhe
um idioma no menu fica com ele nas próximas visitas. Links diretos como `/pt/` ou `/de/` abrem sempre naquele idioma.

## Registro de visitas

Usa o Umami Cloud (plano grátis, sem cookies): mostra horário, país, cidade aproximada e aparelho de cada visita,
nunca o nome da pessoa. Para ligar: criar a conta em umami.is, adicionar o site, copiar o *Website ID*, colar em
`VISITS` no `build.mjs` e rodar `npm run build`. Vazio, nada é carregado e o aviso do rodapé não aparece.

Para saber quem recebeu qual link, acrescente uma marca ao endereço: `…/freolitech-portfolio/?utm_source=nome-do-cliente`.

## Cache

- `b/`: o nome do arquivo muda quando o conteúdo muda, então fica guardado no aparelho sem envelhecer.
- `assets/`: aparece na hora e se atualiza em segundo plano.
- páginas: sempre buscam a versão nova primeiro; sem internet, abre a última guardada.

O build mantém também a geração anterior de `b/`, para quem estiver com a página aberta durante uma atualização.

Fontes: Instrument Serif, Inter, Jost e Montserrat (SIL Open Font License).
