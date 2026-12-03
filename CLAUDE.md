@AGENTS.md

# NexDrop — site institucional

Site da NexDrop, agência de criação de sites para prestadores de serviço
(arquitetura e interiores, energia solar, móveis planejados, construção de
piscinas e manutenção industrial).
Objetivo do site: levar o visitante a chamar no WhatsApp.

## Stack e comandos

- Next.js (App Router), TypeScript, Tailwind v4. A versão do Next tem mudanças
  em relação ao que você conhece: leia o guia em `node_modules/next/dist/docs/`
  antes de usar APIs novas (regra do AGENTS.md).
- `npm run dev`, `npm run lint`, `npm run build`.
- Antes de dizer que terminou: rodar `npm run lint` e `npm run build` e
  informar o resultado real.

## Dados do negócio

- Número do WhatsApp, e-mail e Instagram vivem **somente** em `lib/site.ts`.
  Nunca escrever esses dados em outro arquivo.
- Prazo de entrega comunicado ao cliente: de 1 a 3 dias.
- Não prometer posição no Google. Não publicar preços.

## Design

Direção: profissional, sóbrio e confiável. Nada de visual "feito por IA".

- **Site inteiro claro e monocromático.** Fundo off-white; texto em preto e
  tons de cinza. Sem faixa escura (cabeçalho, menu mobile e rodapé também são
  claros) e **sem nenhuma cor de destaque** (nada de azul ou outra cor).
- Tokens em `:root` no `globals.css`; nunca escrever cor solta (hex ou rgba)
  fora dos tokens. Valores:
  fundo `#F6F4EF`, superfície (cards) `#FBFAF7`, texto `#15171A`, texto
  secundário forte `#3A3E44`, texto secundário `#5F646B`, borda
  `rgba(21,23,26,0.14)`, borda forte `rgba(21,23,26,0.28)`.
  O token `--accent` existe e aponta para o preto (`--ink`), para que uma cor
  futura seja trocada em um só lugar. Não criar outro grupo de cores.
- Hierarquia sem cor: peso e tamanho da fonte, contraste e bordas finas.
  Botão primário = preto sólido com texto off-white. Botão secundário =
  contorno fino com texto preto. Links = preto ou cinza escuro com
  sublinhado. Foco visível = contorno preto de 2px com afastamento.
- Contraste mínimo de 4,5:1 em texto normal (WCAG AA); conferir e informar
  os valores antes de entregar.
- Tipografia: títulos em Source Serif 4, corpo em Geist Sans. Títulos com
  espaçamento normal (no máximo -0.02em) e `line-height` entre 1.1 e 1.2.
- Cantos arredondados, botão de WhatsApp visível na primeira seção, botão fixo
  de WhatsApp no mobile, animações discretas de entrada.
- **Cabeçalho:** barra flutuante com cantos arredondados, logo (ver "Marca"),
  navegação centralizada e botão "Solicitar projeto" à direita. Fundo sólido
  igual ao do site, borda fina, sem `backdrop-filter`. O estado `is-scrolled`
  continua funcionando, com fundo opaco para o conteúdo não passar por baixo.
- **Proibido:** cor de destaque, faixa escura, vidro com blur, brilhos
  radiais, mockups inclinados em 3D, barra de navegador falsa, grade de linhas
  no fundo, faixa rolante de nichos, rótulos minúsculos em fonte mono e
  maiúsculas, numeração decorativa, ícones de emoji.
- Respeitar `prefers-reduced-motion`. Testar em mobile estreito, tablet e
  desktop largo.
- Tudo que carrega a identidade visual (`themeColor` do layout, `icon.png`, `apple-icon.png`,
  imagens `opengraph-image` e `twitter-image`) segue a mesma paleta.

## Marca

- A logo vive em `public/brand/nexdrop-logo.png` e é usada só pelo
  `components/logo.tsx` (a imagem de compartilhamento lê o mesmo arquivo).
- Nunca recriar a logo com texto e nunca esticar: a altura vem do CSS e a
  largura acompanha a proporção.
- Os ícones (`app/icon.png` e `app/apple-icon.png`) são o "N" recortado da
  própria logo, preto sobre off-white.

## Conteúdo

- Nunca inventar depoimentos, métricas, clientes, certificações ou resultados.
- Não afirmar o que o site não consegue provar.
- Portfólio: enquanto não houver demonstrações, mostrar o aviso "Portfólio em
  preparação". Manter o tipo `Project` e a rota `/projetos/[slug]` prontos
  para receber projetos novos. Sem projetos, `/projetos` fica com `noindex` e
  fora do sitemap.
- Português do Brasil, texto direto e concreto.

## Como trabalhar

- Estou aprendendo: explique em poucas linhas o porquê de cada mudança
  importante. Não entregue só código.
- Mudanças grandes: apresente um plano curto e espere minha aprovação.
- Um passo por vez, com um commit por passo. Não faça push nem deploy sem eu
  pedir.
- Não alterar o bloco do `AGENTS.md` (o `next dev` o recria).
- Não usar MazyOS nem skills ou estrutura vindas dele neste projeto.
