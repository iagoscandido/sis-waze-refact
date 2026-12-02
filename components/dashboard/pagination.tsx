import Link from "next/link";
import { cx } from "@/lib/cx";
import { buildHref, type SortKey } from "@/lib/waze/query";

const itemClassName =
  "inline-flex h-8 items-center justify-center rounded-md border text-[12px] font-medium transition-colors";

type PaginationProps = {
  city: string;
  sort: SortKey;
  page: number;
  totalPages: number;
  start: number;
  end: number;
  total: number;
};

function getPageItems(page: number, totalPages: number): Array<number | "gap"> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set([1, totalPages, page - 1, page, page + 1]);

  if (page <= 4) {
    for (let value = 2; value <= 5; value += 1) pages.add(value);
  }

  if (page >= totalPages - 3) {
    for (let value = totalPages - 4; value < totalPages; value += 1) {
      pages.add(value);
    }
  }

  const sorted = [...pages]
    .filter((value) => value >= 1 && value <= totalPages)
    .sort((a, b) => a - b);
  const items: Array<number | "gap"> = [];

  sorted.forEach((value, index) => {
    if (index > 0 && value - sorted[index - 1] > 1) items.push("gap");
    items.push(value);
  });

  return items;
}

function PageStep({
  href,
  label,
  disabled,
}: {
  href: string;
  label: string;
  disabled: boolean;
}) {
  if (disabled) {
    return (
      <span
        aria-disabled="true"
        className={cx(itemClassName, "border-rule bg-surface px-2.5 text-muted/50")}
      >
        {label}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className={cx(
        itemClassName,
        "border-rule bg-surface px-2.5 text-ink hover:border-accent hover:text-accent",
      )}
    >
      {label}
    </Link>
  );
}

export function Pagination({
  city,
  sort,
  page,
  totalPages,
  start,
  end,
  total,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const isFirst = page === 1;
  const isLast = page === totalPages;
  const pageItems = getPageItems(page, totalPages);

  return (
    <div className="mt-6 flex flex-col gap-4 border-t border-rule pt-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[12px] text-muted">
        Mostrando{" "}
        <span className="font-mono text-ink tnum">{start}</span> a{" "}
        <span className="font-mono text-ink tnum">{end}</span> de{" "}
        <span className="font-mono text-ink tnum">{total}</span>{" "}
        {total === 1 ? "trecho" : "trechos"}
      </p>

      <nav
        aria-label="Paginação"
        className="flex flex-wrap items-center gap-1.5 sm:hidden"
      >
        <PageStep
          href={buildHref(city, sort, page - 1)}
          label="Anterior"
          disabled={isFirst}
        />
        <span className="px-1 text-[12px] text-muted">
          Página <span className="font-mono text-ink tnum">{page}</span> de{" "}
          <span className="font-mono text-ink tnum">{totalPages}</span>
        </span>
        <PageStep
          href={buildHref(city, sort, page + 1)}
          label="Próxima"
          disabled={isLast}
        />
      </nav>

      <nav
        aria-label="Paginação"
        className="hidden flex-wrap items-center gap-1.5 sm:flex"
      >
        <PageStep
          href={buildHref(city, sort, page - 1)}
          label="Anterior"
          disabled={isFirst}
        />

        {pageItems.map((item, index) =>
          item === "gap" ? (
            <span
              key={`gap-${index}`}
              aria-hidden="true"
              className="px-1 text-[12px] text-muted"
            >
              …
            </span>
          ) : item === page ? (
            <span
              key={item}
              aria-current="page"
              className={cx(
                itemClassName,
                "min-w-8 border-ink bg-ink px-1.5 font-mono text-paper tnum",
              )}
            >
              {item}
            </span>
          ) : (
            <Link
              key={item}
              href={buildHref(city, sort, item)}
              aria-label={`Página ${item} de ${totalPages}`}
              className={cx(
                itemClassName,
                "min-w-8 border-rule bg-surface px-1.5 font-mono text-muted hover:border-ink hover:text-ink tnum",
              )}
            >
              {item}
            </Link>
          ),
        )}

        <PageStep
          href={buildHref(city, sort, page + 1)}
          label="Próxima"
          disabled={isLast}
        />
      </nav>
    </div>
  );
}
