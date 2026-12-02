import type { MappedIrregularity, SeverityLevel } from "@/lib/waze/types";

export const ALL_CITIES = "Todas";
export const DEFAULT_CITY = "Rio de Janeiro";
export const PAGE_SIZE = 15;

export const SORT_OPTIONS = [
  { value: "percentage", label: "Impacto" },
  { value: "alphabetic", label: "Rua" },
  { value: "length", label: "Extensão" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["value"];

const DEFAULT_SORT: SortKey = "percentage";

function first(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export function normalizeSort(
  value: string | string[] | undefined,
): SortKey {
  const raw = first(value);
  const match = SORT_OPTIONS.find((option) => option.value === raw);
  return match?.value ?? DEFAULT_SORT;
}

export function normalizeCity(
  value: string | string[] | undefined,
  cities: string[],
): string {
  const raw = first(value);

  if (!raw) {
    return cities.includes(DEFAULT_CITY) ? DEFAULT_CITY : ALL_CITIES;
  }

  if (raw === ALL_CITIES || raw === "all") return ALL_CITIES;

  const normalized = raw.toLocaleLowerCase("pt-BR");
  const match = cities.find(
    (city) => city.toLocaleLowerCase("pt-BR") === normalized,
  );

  return match ?? (cities.includes(DEFAULT_CITY) ? DEFAULT_CITY : ALL_CITIES);
}

export function buildHref(
  city: string,
  sort: SortKey,
  page = 1,
): string {
  const params = new URLSearchParams();

  if (city !== DEFAULT_CITY) params.set("city", city);
  if (sort !== DEFAULT_SORT) params.set("sort", sort);
  if (page > 1) params.set("page", String(page));

  const query = params.toString();
  return query ? `/?${query}` : "/";
}

export type PaginatedItems<T> = {
  items: T[];
  page: number;
  totalPages: number;
  start: number;
  end: number;
  total: number;
};

export function paginateItems<T>(
  items: T[],
  value: string | string[] | undefined,
  pageSize = PAGE_SIZE,
): PaginatedItems<T> {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const parsed = Number.parseInt(first(value) ?? "", 10);
  const page = Number.isFinite(parsed)
    ? Math.min(Math.max(parsed, 1), totalPages)
    : 1;
  const startIndex = (page - 1) * pageSize;

  return {
    items: items.slice(startIndex, startIndex + pageSize),
    page,
    totalPages,
    start: total === 0 ? 0 : startIndex + 1,
    end: Math.min(startIndex + pageSize, total),
    total,
  };
}

export function sortItems(
  items: MappedIrregularity[],
  sort: SortKey,
): MappedIrregularity[] {
  const sorted = [...items];

  switch (sort) {
    case "alphabetic":
      sorted.sort((a, b) =>
        a.street.localeCompare(b.street, "pt-BR", { sensitivity: "base" }),
      );
      break;
    case "length":
      sorted.sort((a, b) => b.lengthMeters - a.lengthMeters);
      break;
    case "percentage":
      sorted.sort((a, b) => {
        if (a.speedLossPercent === null && b.speedLossPercent === null) {
          return b.severity - a.severity;
        }

        if (a.speedLossPercent === null) return 1;
        if (b.speedLossPercent === null) return -1;

        return (
          b.speedLossPercent - a.speedLossPercent || b.severity - a.severity
        );
      });
      break;
  }

  return sorted;
}

export function getCityCounts(
  items: MappedIrregularity[],
): Array<[city: string, count: number]> {
  const counts = new Map<string, number>();

  for (const item of items) {
    counts.set(item.city, (counts.get(item.city) ?? 0) + 1);
  }

  return [...counts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"),
  );
}

export function getSeverityCounts(
  items: MappedIrregularity[],
): Array<{ level: SeverityLevel; count: number }> {
  const counts = new Map<SeverityLevel, number>();

  for (const item of items) {
    counts.set(item.severity, (counts.get(item.severity) ?? 0) + 1);
  }

  const levels: SeverityLevel[] = [5, 4, 3, 2, 1, 0];

  return levels
    .map((level) => ({ level, count: counts.get(level) ?? 0 }))
    .filter((entry) => entry.count > 0);
}

export function getWorstDelay(items: MappedIrregularity[]): number | null {
  let worst: number | null = null;

  for (const item of items) {
    if (item.delaySeconds === null) continue;
    worst =
      worst === null ? item.delaySeconds : Math.max(worst, item.delaySeconds);
  }

  return worst;
}
