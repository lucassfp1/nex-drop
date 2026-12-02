@AGENTS.md

# NexDrop — site institucional

Site da NexDrop, agência de criação de sites para prestadores de serviço
(advocacia, odontologia, contabilidade, personal trainers, arquitetura, etc.).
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

## Design (reformulação em andamento)

Direção: profissional, claro e confiável. Nada de visual "feito por IA".

- Tema claro como base. Tokens em `:root` no `globals.css`; nunca escrever cor
  solta (hex ou rgba) fora dos tokens. Ponto de partida, ajustável:
  fundo `#F6F4EF`, superfície `#FFFFFF`, texto `#15171A`, texto secundário
  `#565B63`, borda `rgba(21,23,26,0.12)`, destaque `#1F4FD8`,
  faixa escura `#0E1013`.
- Uma única cor de destaque. Contraste mínimo de 4,5:1 em texto normal
  (WCAG AA); conferir antes de entregar.
- Tipografia: títulos em fonte serifada editorial (via `next/font/google`),
  corpo em Geist Sans. Títulos com espaçamento normal (no máximo -0.02em) e
  `line-height` entre 1.1 e 1.2. Nada de títulos gigantes e apertados.
- Cantos arredondados, botão de WhatsApp visível na primeira seção, botão fixo
  de WhatsApp no mobile, animações discretas de entrada.
- **Manter o cabeçalho atual** (barra flutuante escura, cantos arredondados,
  logo `NEXDROP.`, navegação centralizada, botão branco "Solicitar projeto"
  à direita). Ele fica escuro de propósito, como contraste sobre o fundo
  claro. Ajustar apenas o necessário: fundo sólido em vez de translúcido,
  sem `backdrop-filter`, cores de texto e foco com contraste adequado.
  O menu mobile e o rodapé seguem a mesma faixa escura.
- **Proibido:** vidro com blur, brilhos radiais, mockups inclinados em 3D,
  barra de navegador falsa, grade de linhas no fundo, faixa rolante de nichos,
  rótulos minúsculos em fonte mono e maiúsculas, numeração 01–05 repetida,
  ícones de emoji.
- Respeitar `prefers-reduced-motion`. Testar em mobile estreito, tablet e
  desktop largo.

## Conteúdo

- Nunca inventar depoimentos, métricas, clientes, certificações ou resultados.
- Não afirmar o que o site não consegue provar ("sem pacotes genéricos",
  "não revendemos template" e semelhantes).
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
