---
name: Fora do Normal
description: Leitura pública dos trechos com trânsito fora do normal na região metropolitana do Rio de Janeiro.
colors:
  warm-paper: "#f4f2ec"
  warm-surface: "#fffdf8"
  ink: "#16181d"
  muted-ink: "#5f6570"
  hairline: "#dcd7cb"
  hairline-strong: "#c9c2b3"
  sea-teal: "#0e5a64"
  sea-teal-ink: "#ffffff"
  sea-teal-soft: "#dceceb"
  live-green: "#23704f"
  critical-red: "#b3261e"
  high-amber: "#b45309"
  medium-ochre: "#8a6100"
  mild-cyan: "#0e7490"
  low-green: "#2f6f4f"
  neutral-gray: "#6b7280"
typography:
  display:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  statistic:
    fontFamily: "Overpass Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  stat:
    fontFamily: "Overpass Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.75
  caption:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  meta:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.12em"
  measurement:
    fontFamily: "Overpass Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "14": "56px"
  "20": "80px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.warm-paper}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.sea-teal}"
    textColor: "{colors.warm-paper}"
    rounded: "{rounded.md}"
  button-outline:
    backgroundColor: "{colors.warm-surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 10px"
    height: "32px"
  chip-filter-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.warm-paper}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  chip-filter-idle:
    backgroundColor: "transparent"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  panel:
    backgroundColor: "{colors.warm-surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System: Fora do Normal

## Overview

**Creative North Star: "The Traffic Ledger"**

O sistema trata o trânsito ao vivo como um registro público: papel quente, tinta, linhas finas e medidas em monoespaçada. A tela é um painel convencional com disciplina editorial, feito para ler de cima para baixo e decidir rápido. Ela recusa o dashboard de pôster e a interface que começa pelo mapa.

A leitura tem uma ordem fixa: primeiro o resumo da situação, depois o filtro por cidade e a ordenação, por fim as linhas. Cada linha é a unidade do produto, não um cartão. A cor saturada pertence à gravidade; o restante da tela fica no papel quente, na tinta e no verde-azulado do acento.

**Key Characteristics:**
- Papel quente e superfície levemente mais clara, sem branco puro e sem cinza azulado.
- Um único acento, o verde-azulado do mar, para links, foco e hover.
- Vermelho, âmbar, ocre, ciano e verde reservados para a gravidade, sempre acompanhados de texto.
- Linhas densas separadas por fios de 1px, com medidas em Overpass Mono e numerais tabulares.
- Uma única sombra, na barra de filtros fixa. O resto é plano.

## Colors

A paleta é quente e contida. O contraste vem da tinta sobre o papel e da escala de gravidade, não de gradientes ou de uma segunda cor de marca.

**Primária**
- **Sea Teal** (#0e5a64): links, anel de foco, hover de botões, ponto do wordmark e fundos suaves. Nunca indica gravidade.

**Neutros**
- **Warm Paper** (#f4f2ec): fundo da página e da barra fixa.
- **Warm Surface** (#fffdf8): painéis, controles, chips em hover e células de apoio.
- **Ink** (#16181d): texto principal, botão primário e chip ativo.
- **Muted Ink** (#5f6570): texto secundário, rótulos e contagens inativas.
- **Hairline** (#dcd7cb): divisórias, bordas de chips e contornos.
- **Hairline Strong** (#c9c2b3): sublinhados e limites que precisam de mais presença.

**Gravidade**
- **Critical Red** (#b3261e): nível 5, Parado.
- **High Amber** (#b45309): nível 4, Intenso.
- **Medium Ochre** (#8a6100): nível 3, Moderado.
- **Mild Cyan** (#0e7490): nível 2, Leve.
- **Low Green** (#2f6f4f): nível 1, Livre, reservado para estados que ainda usem a escala completa.
- **Neutral Gray** (#6b7280): nível 0, Sem trânsito.
- **Live Green** (#23704f): ponto de "dados públicos" no cabeçalho e tendência de melhora.

**The Severity Monopoly Rule.** Cor saturada só comunica gravidade ou tendência. O acento é verde-azulado e não disputa com vermelho, âmbar e verde na lista.

**The Warm Paper Rule.** Não existe branco puro nem cinza azulado. O ponto mais claro da interface é a superfície #fffdf8.

## Typography

**Display e corpo:** Overpass, servida localmente em WOFF2.
**Medidas e rótulos técnicos:** Overpass Mono, também local.

**Caráter:** Overpass é uma grotesca humanista, levemente condensada, firme em tamanhos pequenos. Overpass Mono entra só onde o número precisa ser comparado, o que dá à leitura de trânsito um ar de registro, não de planilha.

**Hierarquia**
- **Display** (700, 3rem, 1.05, -0.035em): título da página no desktop.
- **Headline** (700, 2.25rem, 1.05, -0.035em): título da página no mobile.
- **Statistic** (600, 2.25rem, 1.1, -0.04em, monoespaçada): total de trechos no resumo.
- **Stat** (500, 1.5rem, 1.3, monoespaçada): pior atraso e horário no resumo.
- **Title** (600, 1.0625rem, 1.4, -0.01em): título da lista, nome da rua e títulos de estado.
- **Body** (400, 0.9375rem, 1.75): parágrafo de abertura, cidade, causa e textos de apoio.
- **Caption** (400, 0.875rem, 1.6): textos auxiliares e link do estado vazio.
- **Meta** (400, 0.75rem, 1.5): data do resumo, contagens e ordem da lista.
- **Label** (600, 0.6875rem, 1.4, 0.12em, caixa alta): rótulos de resumo, cabeçalho da tabela e "Ordenar".
- **Measurement** (500, 0.8125rem, 1.5, monoespaçada, numerais tabulares): velocidade, atraso, percentual, extensão e contagens.

**The Measurement Rule.** Todo número que pode ser comparado usa Overpass Mono com numerais tabulares. Texto corrido usa Overpass.

**The Two-Face Rule.** Só existem duas famílias. Não introduza uma terceira face para títulos, números ou navegação.

## Layout

O contêiner tem no máximo 1152px, com 16px de respiro lateral no mobile e 24px a partir de 640px. A página reserva 80px no rodapé e usa uma coluna única em todas as larguras.

A ordem é: cabeçalho de 64px, abertura com título e parágrafo, resumo, barra de filtros fixa, lista e rodapé. O resumo usa duas colunas no mobile, com o total ocupando a linha inteira, e três colunas com divisórias a partir de 640px. A barra de filtros fica em `position: sticky` no topo, com bordas horizontais e 12px de padding vertical. No mobile, os chips de cidade rolam na horizontal e a ordenação fica na linha de baixo; a partir de 1024px, os chips quebram em várias linhas e a ordenação vai para a direita.

A linha de trânsito tem duas composições. No desktop, são sete colunas: glifo de 56px, rua em 1.5fr, situação em 1.1fr, velocidade em 1fr, atraso de 104px, extensão de 88px e link de 88px, com 16px de espaço e 20px de padding vertical. No mobile, são três colunas: glifo de 56px, rua e ação, e uma faixa de métricas em três colunas. A ação do Waze fica ao lado da situação, acima das métricas, para continuar visível na primeira dobra.

**The Row First Rule.** A lista é feita de linhas separadas por fios. Cartões por linha, cartões aninhados e grades de cartões não pertencem a esta tela.

## Elevation & Depth

O sistema é plano por padrão. A profundidade vem da diferença entre papel e superfície, dos fios de 1px e da hierarquia tipográfica. A única sombra pertence à barra de filtros fixa, que precisa se separar do conteúdo ao rolar.

**Shadow Vocabulary**
- **Filter bar** (`box-shadow: 0 12px 24px -20px rgb(22 24 29 / 45%)`): usada apenas na barra de filtros fixa.

**The One Elevation Rule.** Só a barra de filtros projeta sombra. Linhas, painéis e chips ficam planos.

## Shapes

O raio é pequeno e funcional: 6px em botões, chips e controles; 12px em painéis de estado; pílula completa em gravidade e pontos. As bordas têm 1px. O foco visível usa um anel de 2px em Sea Teal, com 3px de afastamento.

O glifo de via é o único desenho: um SVG de 56x32, traço de 2px com pontas arredondadas, uma camada translúcida de 6px e extremos marcados por círculos. Ele mostra a forma do trecho, não o mapa da cidade.

## Components

**Botões**
- Primário: fundo Ink, texto Warm Paper, 6px de raio, 36px de altura e 14px de padding lateral. Hover em Sea Teal. Foco com anel de 2px.
- Secundário de contorno: fundo Warm Surface, texto Ink, borda Hairline, 6px de raio, 32px de altura e 10px de padding lateral. Hover com borda e texto em Sea Teal.

**Chips de cidade**
- Fundo transparente, texto Muted Ink, 6px de raio, 6px por 10px de padding. Hover com superfície, borda e tinta.
- Ativo: fundo Ink, texto Warm Paper. A contagem usa Overpass Mono de 11px.
- No mobile, o chip ativo é movido para a segunda posição para continuar visível sem rolagem.

**Ordenação**
- Segmented control com borda Hairline, fundo Warm Surface, 2px de padding e 6px de raio. O item ativo usa Ink e Warm Paper; os inativos usam Muted Ink e hover em Ink.

**Painéis**
- Fundo Warm Surface, borda Hairline, 12px de raio e 24px a 32px de padding. Usados em erro, vazio e 404. Sem sombra.

**Pílula de gravidade**
- Raio completo, ponto de 6px e rótulo de 11px. Fundo com 11% da cor de gravidade, borda com 30% e texto com 78% misturado à tinta. A cor nunca aparece sozinha: o rótulo "Parado", "Intenso", "Moderado", "Leve" ou "Livre" sempre acompanha.

**Linha de trânsito**
- É o componente assinatura. Mostra glifo, rua, cidade e causa, gravidade, tendência, velocidade atual contra a histórica, atraso com percentual, extensão e link para o Waze.
- Métricas ausentes aparecem como "n/d", "sem medição" ou "sem referência". Velocidade zero é uma medição conhecida e aparece como "0 km/h parado".
- A lista exclui os níveis 0 e 1. "Fora do normal" começa no nível 2.
- Apenas os oito primeiros glifos desenham a linha ao carregar. O resto entra estático.

**Resumo**
- Rótulo em caixa alta de 11px, valor em Overpass Mono. O total usa 2.25rem; atraso e horário usam 1.5rem. A distribuição de gravidade usa pontos coloridos com o rótulo ao lado.

**Navegação**
- Cabeçalho de 64px com o wordmark "fora do normal.", ponto em Sea Teal, link para o Waze e o indicador "dados públicos" com ponto Live Green. O rodapé repete a atribuição ao Waze, a cadência de dois minutos e o crédito a Iago da Silva Candido, com links para GitHub, LinkedIn e email.

## Do's and Don'ts

### Do:
- Use papel quente, superfície quente, tinta e fios de 1px como base.
- Mantenha a cor de gravidade acompanhada de texto e de um ponto ou pílula.
- Use Overpass Mono e numerais tabulares em toda medida comparável.
- Mostre dados ausentes como "n/d", "sem medição" ou "sem referência". Nunca invente um número.
- Preserve a linha como unidade e a barra de filtros fixa com a única sombra do sistema.
- Mantenha o glifo de via como o único desenho e limite a animação aos primeiros oito itens.

### Don't:
- Não use branco puro, cinza azulado ou uma segunda cor de acento.
- Não use gradientes, vidro ou sombras em linhas e painéis.
- Não transforme cada trecho em cartão, nem aninhe cartões.
- Não comece a tela pelo mapa. O mapa é uma saída por linha, não a interface.
- Não use cor sozinha para gravidade ou tendência.
- Não anime a lista inteira, nem troque a ordem de leitura entre resumo, filtros e linhas.
