import { getSeverityLabel } from "@/lib/waze/labels";
import type { SeverityLevel } from "@/lib/waze/types";

export function SeverityPill({ severity }: { severity: SeverityLevel }) {
  return (
    <span
      data-severity={severity}
      className="severity-pill inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold leading-4"
    >
      <span className="severity-dot h-1.5 w-1.5 rounded-full" />
      {getSeverityLabel(severity)}
    </span>
  );
}
