import type { CameraStatus } from "@/types/camera";
import { STATUS_LABEL, STATUS_COLOR_VAR } from "@/lib/utils/formatters";

export function StatusBadge({ status }: { status: CameraStatus }) {
  const isLive = status === "online" || status === "confirmed_intrusion";

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1 text-xs font-mono tracking-wide text-ink-dim">
      <span className="relative flex h-2 w-2">
        {isLive && (
          <span
            className="sonar-ping absolute inline-flex h-2 w-2 rounded-full"
            style={{ backgroundColor: STATUS_COLOR_VAR[status] }}
          />
        )}
        <span
          className="relative inline-flex h-2 w-2 rounded-full"
          style={{ backgroundColor: STATUS_COLOR_VAR[status] }}
        />
      </span>
      {STATUS_LABEL[status]}
    </span>
  );
}
