import type { MappedIrregularity } from "@/lib/waze/types";

export function getWazeUrl(item: MappedIrregularity): string {
  const first = item.coordinates[0];
  const last = item.coordinates[item.coordinates.length - 1];

  if (!first || !last) {
    const query = encodeURIComponent(`${item.street}, ${item.city}`);
    return `https://www.waze.com/pt-BR/search?q=${query}`;
  }

  const from = `ll.${first.lat}%2C${first.lng}`;
  const to = `${last.lat}%2C${last.lng}`;

  return `https://www.waze.com/pt-BR/live-map/directions?navigate=yes&zoom=17&ll=${to}&from=${from}`;
}
