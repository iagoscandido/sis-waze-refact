import Link from "next/link";
import { cx } from "@/lib/cx";
import {
  ALL_CITIES,
  buildHref,
  SORT_OPTIONS,
  type SortKey,
} from "@/lib/waze/query";

type FiltersProps = {
  cities: Array<[city: string, count: number]>;
  city: string;
  sort: SortKey;
  total: number;
};

export function Filters({ cities, city, sort, total }: FiltersProps) {
  const cityOptions: Array<[label: string, count: number]> = [
    [ALL_CITIES, total],
    ...cities,
  ];

  if (city !== ALL_CITIES) {
    const activeIndex = cityOptions.findIndex(([label]) => label === city);

    if (activeIndex > 1) {
      const [active] = cityOptions.splice(activeIndex, 1);
      cityOptions.splice(1, 0, active);
    }
  }

  return (
    <div className="filter-bar sticky top-0 z-20 -mx-4 mt-6 border-y border-rule bg-paper px-4 py-3 sm:-mx-6 sm:px-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <nav
          aria-label="Filtrar por cidade"
          className="city-filter -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {cityOptions.map(([label, count]) => {
            const active = city === label;

            return (
              <Link
                key={label}
                href={buildHref(label, sort)}
                aria-current={active ? "true" : undefined}
                aria-label={`${label}: ${count} ${count === 1 ? "trecho" : "trechos"}`}
                className={cx(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[12px] font-medium transition-colors",
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-transparent text-muted hover:border-rule hover:bg-surface hover:text-ink",
                )}
              >
                {label}
                <span
                  className={cx(
                    "font-mono text-[11px] tnum",
                    active ? "text-paper/70" : "text-muted",
                  )}
                >
                  {count}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            Ordenar
          </span>
          <nav
            aria-label="Ordenar trechos"
            className="flex rounded-md border border-rule bg-surface p-0.5"
          >
            {SORT_OPTIONS.map((option) => {
              const active = sort === option.value;

              return (
                <Link
                  key={option.value}
                  href={buildHref(city, option.value)}
                  aria-current={active ? "true" : undefined}
                  className={cx(
                    "rounded px-2 py-1 text-[12px] font-medium transition-colors",
                    active
                      ? "bg-ink text-paper"
                      : "text-muted hover:text-ink",
                  )}
                >
                  {option.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
