import { getCauseDetail, getCauseLabel } from "@/lib/waze/labels";
import type {
  MappedIrregularity,
  SeverityLevel,
  Trend,
  WazeIrregularity,
  WazeJam,
} from "@/lib/waze/types";

function toNumber(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function toPositiveNumber(value: unknown): number | null {
  const number = toNumber(value);
  return number > 0 ? number : null;
}

function toNonNegativeNumber(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    return null;
  }

  return value;
}

function toTrend(value: unknown): Trend {
  if (value === -1 || value === 0 || value === 1) return value;
  return 0;
}

function toSeverity(value: unknown): SeverityLevel {
  const parsed = Math.round(toNumber(value));
  if (parsed < 0) return 0;
  if (parsed > 5) return 5;
  return parsed as SeverityLevel;
}

function getSpeedLoss(current: number, historic: number): number | null {
  if (historic <= 0) return null;

  return Math.min(100, Math.max(0, (1 - current / historic) * 100));
}

function getHistoricSpeed(
  speedKmh: number | null,
  lengthMeters: number,
  delaySeconds: number | null,
): number | null {
  if (!speedKmh || lengthMeters <= 0 || delaySeconds === null) return null;

  const currentTime = lengthMeters / (speedKmh / 3.6);
  const normalTime = currentTime - delaySeconds;

  if (normalTime <= 0) return null;

  return (lengthMeters / normalTime) * 3.6;
}

export function mapIrregularity(
  irregularity: WazeIrregularity,
): MappedIrregularity {
  const speed = toNonNegativeNumber(irregularity.speed);
  const historicSpeed = toPositiveNumber(irregularity.regularSpeed);
  const causeType = irregularity.causeAlert?.type ?? irregularity.causeType;
  const causeSubtype =
    irregularity.causeAlert?.subtype ?? irregularity.causeAlert?.subType;

  return {
    id: String(irregularity.id),
    city: irregularity.city?.trim() || "Cidade não informada",
    street: irregularity.street?.trim() || "Trecho sem nome",
    trend: toTrend(irregularity.trend),
    coordinates: (irregularity.line ?? []).map((point) => ({
      lat: point.y,
      lng: point.x,
    })),
    lengthMeters: toNumber(irregularity.length),
    speedKmh: speed,
    historicSpeedKmh: historicSpeed,
    currentTimeSeconds: toPositiveNumber(irregularity.seconds),
    delaySeconds:
      typeof irregularity.delaySeconds === "number" &&
      irregularity.delaySeconds >= 0
        ? irregularity.delaySeconds
        : null,
    speedLossPercent:
      speed !== null && historicSpeed !== null
        ? getSpeedLoss(speed, historicSpeed)
        : null,
    severity: toSeverity(irregularity.severity),
    jamLevel: toNumber(irregularity.jamLevel),
    causeType,
    causeSubtype,
    causeLabel: getCauseLabel(causeType),
    causeDetail: getCauseDetail(causeSubtype),
    driversCount:
      typeof irregularity.driversCount === "number"
        ? irregularity.driversCount
        : undefined,
    alertCount:
      typeof irregularity.alertCount === "number"
        ? irregularity.alertCount
        : undefined,
  };
}

export function mapJam(jam: WazeJam): MappedIrregularity {
  const speedMetersPerSecond = toNonNegativeNumber(jam.speed);
  const speedFromMetersPerSecond =
    speedMetersPerSecond === null ? null : speedMetersPerSecond * 3.6;
  const speedKmh = toNonNegativeNumber(jam.speedKMH) ?? speedFromMetersPerSecond;
  const lengthMeters = toNumber(jam.length);
  const delaySeconds =
    typeof jam.delay === "number" && jam.delay >= 0 ? jam.delay : null;
  const historicSpeed = getHistoricSpeed(
    speedKmh,
    lengthMeters,
    delaySeconds,
  );
  const speedLoss =
    speedKmh !== null && historicSpeed !== null
      ? getSpeedLoss(speedKmh, historicSpeed)
      : null;

  return {
    id: String(jam.id ?? jam.uuid ?? `${jam.city}-${jam.street}-${jam.endNode}`),
    city: jam.city?.trim() || "Cidade não informada",
    street: jam.street?.trim() || jam.endNode?.trim() || "Trecho sem nome",
    trend: null,
    coordinates: (jam.line ?? []).map((point) => ({
      lat: point.y,
      lng: point.x,
    })),
    lengthMeters,
    speedKmh,
    historicSpeedKmh: historicSpeed,
    currentTimeSeconds:
      speedKmh && lengthMeters
        ? lengthMeters / (speedKmh / 3.6)
        : null,
    delaySeconds,
    speedLossPercent: speedLoss,
    severity: toSeverity(jam.level),
    jamLevel: toNumber(jam.level),
  };
}
