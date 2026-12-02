import { EmptyState } from "@/components/dashboard/empty-state";
import { FeedError } from "@/components/dashboard/feed-error";
import { Filters } from "@/components/dashboard/filters";
import { IrregularityList } from "@/components/dashboard/irregularity-list";
import { Summary } from "@/components/dashboard/summary";
import { getIrregularities } from "@/lib/waze/data";
import {
  ALL_CITIES,
  getCityCounts,
  normalizeCity,
  normalizeSort,
  paginateItems,
  sortItems,
} from "@/lib/waze/query";

type DashboardProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function Dashboard({ searchParams }: DashboardProps) {
  const params = await searchParams;
  const result = await getIrregularities();

  if (!result.ok) {
    return <FeedError message={result.message} />;
  }

  const cityCounts = getCityCounts(result.items);
  const cities = cityCounts.map(([city]) => city);
  const city = normalizeCity(params.city, cities);
  const sort = normalizeSort(params.sort);
  const filtered =
    city === ALL_CITIES
      ? result.items
      : result.items.filter((item) => item.city === city);
  const items = sortItems(filtered, sort);
  const pagination = paginateItems(items, params.page);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
      <section className="pt-10 sm:pt-14">
        <h1 className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-ink sm:text-5xl">
          Trânsito fora do normal, agora.
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted sm:text-base">
          Os trechos com velocidade abaixo do esperado na região metropolitana
          do Rio de Janeiro. Os dados vêm do Waze e são atualizados a cada dois
          minutos.
        </p>
      </section>

      <Summary items={items} city={city} updatedAt={result.updatedAt} />

      <Filters
        cities={cityCounts}
        city={city}
        sort={sort}
        total={result.items.length}
      />

      {items.length > 0 ? (
        <IrregularityList pagination={pagination} city={city} sort={sort} />
      ) : (
        <EmptyState city={city} sort={sort} />
      )}
    </div>
  );
}
