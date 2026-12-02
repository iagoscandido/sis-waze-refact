import {
  formatDate,
  formatDuration,
  formatTime,
} from "@/lib/waze/format";
import { getSeverityLabel } from "@/lib/waze/labels";
import {
  ALL_CITIES,
  getSeverityCounts,
  getWorstDelay,
} from "@/lib/waze/query";
import type { MappedIrregularity } from "@/lib/waze/types";

type SummaryProps = {
  items: MappedIrregularity[];
  city: string;
  updatedAt: number;
};

export function Summary({ items, city, updatedAt }: SummaryProps) {
  const total = items.length;
  const worstDelay = getWorstDelay(items);
  const severityCounts = getSeverityCounts(items);

  return (
    <section aria-label="Resumo da situação" className="mt-8 border-y border-rule">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 py-4 sm:grid-cols-[1.4fr_1fr_1fr] sm:gap-0 sm:divide-x sm:divide-rule sm:py-5">
        <div className="col-span-2 sm:col-span-1 sm:pr-6">
          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            Trechos fora do normal
          </dt>
          <dd className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-4xl font-semibold tracking-[-0.04em] tnum">
              {total}
            </span>
            <span className="text-[13px] leading-5 text-muted">
              {city === ALL_CITIES ? "em toda a região" : `em ${city}`}
            </span>
          </dd>
        </div>

        <div className="sm:px-6">
          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            Pior atraso
          </dt>
          <dd className="mt-1 font-mono text-2xl font-medium tracking-[-0.02em] tnum">
            {formatDuration(worstDelay)}
          </dd>
        </div>

        <div className="sm:pl-6">
          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            Atualizado
          </dt>
          <dd className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-medium tracking-[-0.02em] tnum">
              {formatTime(updatedAt)}
            </span>
            <span className="text-[12px] text-muted">
              {formatDate(updatedAt)}
            </span>
          </dd>
        </div>
      </dl>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-rule py-3 text-[12px]">
        <span className="font-semibold uppercase tracking-[0.12em] text-muted">
          Gravidade
        </span>
        {severityCounts.length === 0 ? (
          <span className="text-muted">Sem ocorrências na seleção</span>
        ) : (
          severityCounts.map(({ level, count }) => (
            <span
              key={level}
              data-severity={level}
              className="inline-flex items-center gap-1.5"
            >
              <span className="severity-dot h-2 w-2 rounded-full" />
              <span className="font-medium text-ink">
                {getSeverityLabel(level)}
              </span>
              <span className="font-mono text-[11px] text-muted tnum">
                {count}
              </span>
            </span>
          ))
        )}
      </div>
    </section>
  );
}
