# Fora do Normal

Leitura pública dos trechos com trânsito fora do normal na região metropolitana do Rio de Janeiro, a partir do feed do Waze.

## Como rodar

```bash
pnpm install
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Variáveis de ambiente

Crie um `.env` na raiz com o feed de irregularidades do Waze:

```bash
IRREGULARITIES=https://...
```

O feed é lido no servidor em `lib/waze/data.ts`. A resposta fica em cache por dois minutos e é revalidada com a tag `waze-irregularities`. Quando o feed não traz `irregularities`, a leitura usa `jams`: o `level` vira gravidade e os níveis 0 e 1 ficam fora da lista.

## Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
```

## Estrutura

- `app/page.tsx`: entrada da página com `Suspense` e esqueleto de carregamento.
- `components/dashboard`: resumo, filtros por cidade, ordenação, lista e estados de erro e vazio.
- `lib/waze`: leitura do feed, normalização dos dados, formatação e links para o Waze.
- `app/globals.css`: tema claro único, tipografia e estilos de severidade.
- `assets/fonts`: Overpass e Overpass Mono servidas localmente.
