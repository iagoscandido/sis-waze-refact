import { ArrowUpRightIcon, MapPinIcon } from "@/components/icons";
import { RoadGlyph } from "@/components/dashboard/road-glyph";
import { SeverityPill } from "@/components/dashboard/severity-pill";
import { TrendLabel } from "@/components/dashboard/trend-label";
import {
  formatDistance,
  formatDuration,
  formatPercent,
  formatSpeed,
} from "@/lib/waze/format";
import { getWazeUrl } from "@/lib/waze/map-url";
import type { MappedIrregularity } from "@/lib/waze/types";

type IrregularityRowProps = {
  item: MappedIrregularity;
  index: number;
};

export function IrregularityRow({ item, index }: IrregularityRowProps) {
  const wazeUrl = getWazeUrl(item);
  const cause = [item.causeLabel, item.causeDetail]
    .filter((value, position, list) => value && list.indexOf(value) === position)
    .join(" · ");

  return (
    <li className="traffic-row">
      <div className="cell-glyph">
        <RoadGlyph
          coordinates={item.coordinates}
          severity={item.severity}
          delayMs={index < 8 ? index * 45 : null}
        />
      </div>

      <div className="cell-street min-w-0">
        <h3 className="text-[15px] font-semibold leading-6 tracking-[-0.01em] text-ink">
          {item.street}
        </h3>
        <p className="mt-0.5 text-[13px] leading-5 text-muted">
          {item.city}
          {cause ? ` · ${cause}` : ""}
        </p>
      </div>

      <div className="cell-situation flex flex-wrap items-center gap-x-3 gap-y-1">
        <SeverityPill severity={item.severity} />
        {item.trend === null ? null : <TrendLabel trend={item.trend} />}
      </div>

      <div className="traffic-metrics">
        <div className="cell-speed">
          <p className="font-mono text-[13px] font-medium leading-5 tnum">
            {formatSpeed(item.speedKmh)}{" "}
            <span className="font-sans text-[11px] font-normal text-muted">
              {item.speedKmh === null
                ? "sem medição"
                : item.speedKmh === 0
                  ? "parado"
                  : "agora"}
            </span>
          </p>
          <p className="font-mono text-[12px] leading-5 text-muted tnum">
            {item.historicSpeedKmh === null
              ? "sem referência"
              : `${formatSpeed(item.historicSpeedKmh)} normal`}
          </p>
        </div>

        <div className="cell-delay">
          <p className="font-mono text-[13px] font-medium leading-5 tnum">
            {formatDuration(item.delaySeconds)}
          </p>
          <p className="text-[11px] leading-5 text-muted">
            {item.speedLossPercent === null
              ? item.speedKmh === null
                ? "sem medição"
                : "sem referência"
              : `${formatPercent(item.speedLossPercent)} abaixo do normal`}
          </p>
        </div>

        <div className="cell-length">
          <p className="font-mono text-[13px] font-medium leading-5 tnum">
            {formatDistance(item.lengthMeters)}
          </p>
          <p className="text-[11px] leading-5 text-muted">extensão</p>
        </div>
      </div>

      <div className="cell-link">
        <a
          href={wazeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver ${item.street}, ${item.city}, no Waze, abre em nova aba`}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-rule bg-surface px-2.5 text-[12px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <MapPinIcon className="h-3.5 w-3.5" />
          Waze
          <ArrowUpRightIcon className="h-3 w-3 text-muted" />
        </a>
      </div>
    </li>
  );
}
