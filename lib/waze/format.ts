const decimalFormatter = new Intl.NumberFormat("pt-BR", {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
});

const percentFormatter = new Intl.NumberFormat("pt-BR", {
  maximumFractionDigits: 0,
});

const timeFormatter = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  day: "2-digit",
  month: "short",
});

export function formatSpeed(kmh: number | null): string {
  if (kmh === null || !Number.isFinite(kmh)) return "n/d";
  return `${decimalFormatter.format(kmh)} km/h`;
}

export function formatDistance(meters: number): string {
  if (!Number.isFinite(meters) || meters <= 0) return "n/d";
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${decimalFormatter.format(meters / 1000)} km`;
}

export function formatDuration(seconds: number | null): string {
  if (seconds === null || !Number.isFinite(seconds) || seconds < 0) {
    return "n/d";
  }
  if (seconds < 60) return `${Math.round(seconds)} s`;

  const minutes = Math.floor(seconds / 60);
  const rest = Math.round(seconds % 60);

  return rest > 0 ? `${minutes} min ${rest} s` : `${minutes} min`;
}

export function formatPercent(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "n/d";
  return `${percentFormatter.format(Math.max(0, value))}%`;
}

export function formatTime(timestamp: number): string {
  if (!Number.isFinite(timestamp)) return "n/d";
  return timeFormatter.format(new Date(timestamp));
}

export function formatDate(timestamp: number): string {
  if (!Number.isFinite(timestamp)) return "n/d";
  return dateFormatter.format(new Date(timestamp));
}
