import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: ReactNode;
  accent?: boolean;
}

function StatCard({ label, value, accent }: StatCardProps) {
  return (
    <div className="gradient-ring flex-1 rounded-2xl border border-hairline bg-surface-raised p-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim">
        {label}
      </p>
      <p
        className={`mt-2 text-4xl font-bold tabular-nums tracking-tight ${
          accent ? "gradient-text" : "text-ink"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

interface StatsRowProps {
  cameraOnline: boolean;
  activeAlertCount: number;
  lastIncidentLabel: string;
}

export function StatsRow({
  cameraOnline,
  activeAlertCount,
  lastIncidentLabel,
}: StatsRowProps) {
  return (
    <div className="fade-in-up grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard
        label="System status"
        value={cameraOnline ? "Watching" : "Offline"}
        accent={cameraOnline}
      />
      <StatCard
        label="Active alerts"
        value={activeAlertCount}
        accent={activeAlertCount > 0}
      />
      <StatCard label="Last incident" value={lastIncidentLabel} />
    </div>
  );
}