import {
  TrendDownIcon,
  TrendFlatIcon,
  TrendUpIcon,
} from "@/components/icons";
import { getTrendLabel } from "@/lib/waze/labels";
import type { Trend } from "@/lib/waze/types";

const TREND_VISUALS = {
  [-1]: {
    Icon: TrendUpIcon,
    className: "text-live",
  },
  0: {
    Icon: TrendFlatIcon,
    className: "text-muted",
  },
  1: {
    Icon: TrendDownIcon,
    className: "text-critical",
  },
} satisfies Record<Trend, { Icon: typeof TrendUpIcon; className: string }>;

export function TrendLabel({ trend }: { trend: Trend }) {
  const { Icon, className } = TREND_VISUALS[trend];

  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] font-medium leading-4 ${className}`}
    >
      <Icon className="h-3.5 w-3.5" />
      {getTrendLabel(trend)}
    </span>
  );
}
