import { IrregularityRow } from "@/components/dashboard/irregularity-row";
import { Pagination } from "@/components/dashboard/pagination";
import {
  SORT_OPTIONS,
  type PaginatedItems,
  type SortKey,
} from "@/lib/waze/query";
import type { MappedIrregularity } from "@/lib/waze/types";

type IrregularityListProps = {
  pagination: PaginatedItems<MappedIrregularity>;
  city: string;
  sort: SortKey;
};

export function IrregularityList({
  pagination,
  city,
  sort,
}: IrregularityListProps) {
  const sortLabel =
    SORT_OPTIONS.find((option) => option.value === sort)?.label ?? "Impacto";

  return (
    <section aria-labelledby="lista-titulo" className="mt-8">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2
          id="lista-titulo"
          className="text-[17px] font-semibold tracking-[-0.01em]"
        >
          Trechos fora do normal
        </h2>
        <p className="text-[12px] text-muted">Ordem: {sortLabel.toLowerCase()}</p>
      </div>

      <div className="mt-3 hidden grid-cols-[3.5rem_minmax(0,1.5fr)_minmax(0,1.1fr)_minmax(0,1fr)_6.5rem_5.5rem_5.5rem] gap-4 border-b border-rule pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted md:grid">
        <span aria-hidden="true" />
        <span>Rua</span>
        <span>Situação</span>
        <span>Velocidade</span>
        <span>Atraso</span>
        <span>Extensão</span>
        <span className="text-right">Mapa</span>
      </div>

      <ul role="list" className="divide-y divide-rule">
        {pagination.items.map((item, index) => (
          <IrregularityRow key={item.id} item={item} index={index} />
        ))}
      </ul>

      <Pagination
        city={city}
        sort={sort}
        page={pagination.page}
        totalPages={pagination.totalPages}
        start={pagination.start}
        end={pagination.end}
        total={pagination.total}
      />
    </section>
  );
}
