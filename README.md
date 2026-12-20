# Portfólio do Wallace

Novo portfólio em Next.js (App Router), TypeScript e Tailwind, com geração
estática. Projeto separado, ainda não publicado. O site atual continua no ar
sem nenhuma alteração.

## Como rodar

```bash
npm install
npm run dev     # desenvolvimento, http://localhost:3000
npm run build   # build de produção, página gerada estaticamente
npm run start   # servir o build
```

## Como editar o conteúdo

Todo o texto fica em arquivos de dados, sem precisar mexer nos componentes:

- `src/data/site.ts`: nome, cargo, frase do hero, disponibilidade, contatos e links.
- `src/data/cases.ts`: as três dores, os cases (antes, o que eu fiz, depois,
  stack, link de estudo de caso) e os projetos extras. Onde ainda não há
  métrica real, o campo `resultado` está como `[INSERIR RESULTADO]` e não
  aparece na página. Troque pelo número real quando tiver.
- `src/data/trajetoria.ts`: trajetória profissional e os 3 passos de como
  eu trabalho.
- `src/data/stack.ts`: tecnologias agrupadas por frente. O campo `icone`
  aponta para um ícone do pacote `simple-icons` (exemplo: `siReact`) ou para
  um símbolo próprio definido em `src/components/Stack.tsx`.

## Estrutura

- `src/app/layout.tsx`: SEO, Open Graph, Twitter card, JSON-LD de Person,
  fontes Archivo e IBM Plex Mono, `lang="pt-BR"`.
- `src/app/page.tsx`: ordem das seções.
- `src/app/globals.css`: paleta, painel pontilhado da foto, anéis do card de
  contato, foco visível e `prefers-reduced-motion`.
- `src/components/`: Header e Hero, Dores e Cases (abas acessíveis com setas),
  Simulação do fechamento de caixa, Como eu trabalho, Trajetória, Projetos
  extras, Stack com filtro e Contato.
- `public/images/wallace.webp`: foto do hero. `public/images/og.webp`:
  imagem de compartilhamento 1200x630. `public/curriculo-wallace-pereira.pdf`:
  currículo baixável.

## Antes de publicar

1. Preencher os `[INSERIR RESULTADO]` em `src/data/cases.ts` ou deixar como
   está, eles não aparecem na página.
2. Trocar os links de estudo de caso (`estudoDeCaso`) pelas URLs públicas
   quando existirem. Hoje apontam para a âncora do próprio case.
3. Confirmar o domínio final em `site.url` (`src/data/site.ts`), usado no
   canonical e nas prévias de link.

## Deploy de avaliação

- Vercel: https://wallacepereira-portfolio.vercel.app (projeto ligado a este
  repositório, deploy automático a cada push na branch main)
- GitHub: https://github.com/Wallace-Pereira1/wallacepereira-portfolio

## Arquivos binários

Foto, currículo, favicon e imagem de compartilhamento ficam guardados em
base64 em `assets-base64/`, porque o primeiro upload do repositório foi
feito por um caminho que só aceita arquivos de texto. O script
`scripts/restore-assets.mjs` restaura os binários automaticamente antes
de `npm run dev` e `npm run build`, sem sobrescrever arquivo existente.
Ao trocar foto ou currículo, atualize também o `.b64` correspondente.
