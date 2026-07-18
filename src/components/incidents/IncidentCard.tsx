import type { Incident } from "@/types/incident";
import { formatConfidence, formatTimestamp } from "@/lib/utils/formatters";

interface IncidentCardProps {
  incident: Incident;
  onDismiss: (id: string) => void;
}

export function IncidentCard({ incident, onDismiss }: IncidentCardProps) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-status-confirmed/30 bg-surface-raised p-3 shadow-[0_0_24px_-8px_var(--color-status-confirmed)]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wide text-status-confirmed">
          Intrusion confirmed
        </span>
        <button
          onClick={() => onDismiss(incident.id)}
          className="text-xs text-ink-dim hover:text-ink"
          aria-label="Dismiss alert"
        >
          Dismiss
        </button>
      </div>
      <p className="text-sm text-ink">{formatTimestamp(incident.detected_at)}</p>
      <p className="text-xs text-ink-dim">
        Confidence: {formatConfidence(incident.confidence_score)}
      </p>
    </div>
  );
}
