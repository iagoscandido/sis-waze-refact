export type Trend = -1 | 0 | 1;

export type SeverityLevel = 0 | 1 | 2 | 3 | 4 | 5;

export type WazeLinePoint = {
  x: number;
  y: number;
};

export type WazeAlert = {
  uuid?: string;
  type?: string;
  subtype?: string;
  subType?: string;
  street?: string;
  city?: string;
};

export type WazeJam = {
  id?: number | string;
  uuid?: number | string;
  city?: string;
  street?: string;
  endNode?: string;
  line?: WazeLinePoint[];
  speed?: number;
  speedKMH?: number;
  length?: number;
  delay?: number;
  level?: number;
  pubMillis?: number;
};

export type WazeIrregularity = {
  id: number | string;
  city?: string;
  street?: string;
  trend?: number;
  line?: WazeLinePoint[];
  length?: number;
  causeType?: string;
  causeAlert?: WazeAlert;
  severity?: number;
  jamLevel?: number;
  speed?: number;
  regularSpeed?: number;
  seconds?: number;
  delaySeconds?: number;
  driversCount?: number;
  alertCount?: number;
};

export type WazeIrregularitiesResponse = {
  startTime?: string;
  endTime?: string;
  endTimeMillis?: number | string;
  irregularities?: WazeIrregularity[];
  jams?: WazeJam[];
};

export type MappedIrregularity = {
  id: string;
  city: string;
  street: string;
  trend: Trend | null;
  coordinates: { lat: number; lng: number }[];
  lengthMeters: number;
  speedKmh: number | null;
  historicSpeedKmh: number | null;
  currentTimeSeconds: number | null;
  delaySeconds: number | null;
  speedLossPercent: number | null;
  severity: SeverityLevel;
  jamLevel: number;
  causeType?: string;
  causeSubtype?: string;
  causeLabel?: string;
  causeDetail?: string;
  driversCount?: number;
  alertCount?: number;
};

export type FeedResult =
  | {
      ok: true;
      items: MappedIrregularity[];
      updatedAt: number;
    }
  | {
      ok: false;
      message: string;
    };
