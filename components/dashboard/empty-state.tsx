import Link from "next/link";
import { ALL_CITIES, buildHref, type SortKey } from "@/lib/waze/query";

type EmptyStateProps = {
  city: string;
  sort: SortKey;
};

export function EmptyState({ city, sort }: EmptyStateProps) {
  return (
    <div className="mt-10 rounded-xl border border-rule bg-surface px-6 py-10 text-center sm:px-10">
      <p className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
        Nenhum trecho fora do normal
        {city === ALL_CITIES ? "" : ` em ${city}`} agora.
      </p>
      <p className="mx-auto mt-2 max-w-md text-[14px] leading-6 text-muted">
        A situação muda ao longo do dia. Os dados são atualizados a cada dois
        minutos.
      </p>
      {city !== ALL_CITIES ? (
        <Link
          href={buildHref(ALL_CITIES, sort)}
          className="mt-5 inline-flex h-9 items-center rounded-md border border-rule bg-paper px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          Ver todas as cidades
        </Link>
      ) : null}
    </div>
  );
}
