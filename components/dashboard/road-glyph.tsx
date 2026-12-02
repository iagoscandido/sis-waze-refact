import type { SeverityLevel } from "@/lib/waze/types";

type RoadGlyphProps = {
  coordinates: { lat: number; lng: number }[];
  severity: SeverityLevel;
  delayMs?: number | null;
  className?: string;
};

const WIDTH = 56;
const HEIGHT = 32;
const PADDING = 4;

function project(
  coordinates: { lat: number; lng: number }[],
): Array<{ x: number; y: number }> {
  if (coordinates.length === 0) return [];

  const lngs = coordinates.map((point) => point.lng);
  const lats = coordinates.map((point) => point.lat);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const spanLng = maxLng - minLng;
  const spanLat = maxLat - minLat;
  const innerWidth = WIDTH - PADDING * 2;
  const innerHeight = HEIGHT - PADDING * 2;
  const scale = Math.min(
    spanLng > 0 ? innerWidth / spanLng : Number.POSITIVE_INFINITY,
    spanLat > 0 ? innerHeight / spanLat : Number.POSITIVE_INFINITY,
  );
  const safeScale = Number.isFinite(scale) ? scale : 1;
  const offsetX = PADDING + (innerWidth - spanLng * safeScale) / 2;
  const offsetY = PADDING + (innerHeight - spanLat * safeScale) / 2;

  return coordinates.map((point) => ({
    x: offsetX + (point.lng - minLng) * safeScale,
    y: offsetY + (point.lat - minLat) * safeScale,
  }));
}

export function RoadGlyph({
  coordinates,
  severity,
  delayMs = 0,
  className,
}: RoadGlyphProps) {
  const points = project(coordinates);
  const animated = delayMs !== null;

  if (points.length === 0) {
    return (
      <div
        className={`h-8 w-14 rounded-md bg-rule/40 ${className ?? ""}`}
        aria-hidden="true"
      />
    );
  }

  const first = points[0];
  const last = points[points.length - 1];
  const path = points
    .map((point, index) => {
      const command = index === 0 ? "M" : "L";
      return `${command}${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
    })
    .join(" ");

  const isPoint = points.every(
    (point) => point.x === first.x && point.y === first.y,
  );

  const centerX = WIDTH / 2;
  const centerY = HEIGHT / 2;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={`road-glyph h-8 w-14 shrink-0 ${className ?? ""}`}
      data-severity={severity}
      aria-hidden="true"
      focusable="false"
    >
      {isPoint ? (
        <circle
          cx={centerX}
          cy={centerY}
          r="3"
          fill="currentColor"
          opacity="0.85"
        />
      ) : (
        <>
          <path
            d={path}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={path}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            className={animated ? "road-glyph-line" : undefined}
            style={animated ? { animationDelay: `${delayMs}ms` } : undefined}
          />
          <circle
            cx={first.x}
            cy={first.y}
            r="2"
            fill="var(--surface)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx={last.x} cy={last.y} r="2" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
