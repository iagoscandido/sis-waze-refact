# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Público geral da região metropolitana do Rio de Janeiro que quer entender, em poucos segundos, se há trânsito fora do normal agora. A consulta acontece no celular, muitas vezes pouco antes de sair, ou no desktop enquanto a pessoa acompanha a cidade.

## Product Purpose

Mostrar as irregularidades de trânsito do feed do Waze de forma legível para quem não conhece os códigos internos: onde está o problema, quão grave ele é, qual o impacto em tempo e o que causou a lentidão. Sucesso é a pessoa conseguir decidir se evita um trecho ou sai em outro horário sem precisar interpretar dados brutos.

## Positioning

O produto não é o mapa do Waze. Ele reduz o feed de parceiros a uma leitura de impacto: cada trecho anômalo vira uma linha comparável, com velocidade atual contra velocidade histórica, atraso estimado e causa provável. O que um concorrente não copia é a combinação de dados ao vivo do Waze com uma hierarquia editorial feita para decisão rápida, não para navegação.

## Operating Context

- Consulta rápida, frequentemente no celular e em uma única tela.
- Dados vêm de feeds do Waze configurados em variáveis de ambiente do servidor.
- A situação muda ao longo do dia; a página trabalha com cache curto e revalidação por tempo.
- O feed de rotas monitoradas está fora do ar (HTTP 404) e foi retirado do escopo desta versão.

## Capabilities and Constraints

- Listar irregularidades atuais e permitir filtrar por cidade do feed.
- Ordenar por impacto (percentual de perda), rua (A-Z) e extensão.
- Exibir atualização, total de ocorrências, velocidade atual, velocidade histórica, atraso, extensão, severidade, tendência e causa.
- Abrir o trecho no mapa do Waze.
- Sem autenticação e sem áreas privadas.
- Dados brutos nunca são expostos ao cliente; o servidor busca e reduz o payload.
- O produto precisa funcionar quando o feed falha, mostrando um estado de erro claro em vez de tela vazia.

## Brand Commitments

- Atribuição explícita ao Waze como fonte dos dados.
- Idioma e tom em português do Brasil, diretos e sem jargão técnico.

## Evidence on Hand

- Feed do Waze ativo em `IRREGULARITIES` no `.env`; a captura mais recente trouxe `alerts` e `jams`, sem `irregularities`.
- O feed atual tem dezenas de `jams` em cerca de 14 cidades. A maioria dos trechos nível 5 vem com `speedKMH: 0` e `delay: -1`, então a tela trata velocidade zero como medição conhecida e atraso ausente como "sem referência".
- Estrutura real do feed inclui `irregularities`, `alerts`, `jams`, com velocidade, velocidade regular, segundos, atraso, severidade, tendência, extensão e coordenadas.
- Feed de rotas em `ROUTES` retorna 404; não há dados reais de rotas para exibir.
- Não há depoimentos, clientes, preços ou métricas de uso. Nada disso deve ser inventado.

## Product Principles

1. A decisão vem antes do dado: gravidade e impacto aparecem antes dos detalhes.
2. Traduzir o feed, nunca despejá-lo: códigos internos viram nomes comuns em português.
3. A tela precisa ser lida em pé, no celular, em menos de dez segundos.
4. Falha do feed é um estado do produto, não um detalhe técnico.
5. A fonte é do Waze; a curadoria e a leitura são do produto.

## Accessibility & Inclusion

- Contraste de texto e indicadores conforme WCAG AA.
- Navegação por teclado e foco visível em filtros, ordenação e links.
- Informação de gravidade e tendência nunca depende apenas de cor; sempre acompanha texto ou ícone.
