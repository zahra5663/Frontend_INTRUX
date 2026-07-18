"use client";

import { useEffect, useState } from "react";
import { useIncidentStore } from "@/store/useIncidentStore";
import { useSessionStore } from "@/store/useSessionStore";
import { usePermissions } from "@/hooks/usePermissions";
import { IncidentFilters } from "@/components/incidents/IncidentFilters";
import { getIncidentsDirect, updateIncidentDirect } from "@/lib/supabase/incidentsDirect";
import { formatConfidence, formatTimestamp } from "@/lib/utils/formatters";
import type { Incident, IncidentStatus } from "@/types/incident";

const STATUS_STYLE: Record<IncidentStatus, string> = {
  unreviewed: "text-status-confirmed",
  reviewed: "text-status-candidate",
  false_alarm: "text-ink-dim",
  resolved: "text-status-online",
};

export default function IncidentsPage() {
  const userId = useSessionStore((s) => s.user?.id);
  const incidents = useIncidentStore((s) => s.incidents);
  const setIncidents = useIncidentStore((s) => s.setIncidents);
  const updateIncident = useIncidentStore((s) => s.updateIncident);
  const { canReview } = usePermissions();

  const [filter, setFilter] = useState<IncidentStatus | "all">("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;
    getIncidentsDirect(userId)
      .then(setIncidents)
      .catch((err) => setError(err.message ?? "Failed to load incidents"))
      .finally(() => setIsLoading(false));
  }, [userId, setIncidents]);

  async function handleStatusChange(incident: Incident, status: IncidentStatus) {
    setBusyId(incident.id);
    try {
      const updated = await updateIncidentDirect(incident.id, { status });
      updateIncident(incident.id, updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update");
    } finally {
      setBusyId(null);
    }
  }

  const filtered =
    filter === "all" ? incidents : incidents.filter((i) => i.status === filter);

  return (
    <div className="flex flex-col gap-6">
      <div className="fade-in-up">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">
          Incidents
        </h1>
        <p className="text-sm text-ink-dim">
          Full history, filterable by status.
        </p>
      </div>

      <IncidentFilters value={filter} onChange={setFilter} />

      {isLoading && (
        <p className="text-sm text-ink-dim">Loading incidents…</p>
      )}

      {error && <p className="text-sm text-status-confirmed">{error}</p>}

      {!isLoading && filtered.length === 0 && (
        <p className="rounded-lg border border-dashed border-hairline p-6 text-sm text-ink-dim">
          No incidents match this filter.
        </p>
      )}

      <div className="flex flex-col gap-2">
        {filtered.map((incident) => (
          <div
            key={incident.id}
            className="fade-in-up flex flex-col gap-3 rounded-xl border border-hairline bg-surface-raised p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-sm text-ink">
                {formatTimestamp(incident.detected_at)}
              </p>
              <p className="text-xs text-ink-dim">
                Confidence: {formatConfidence(incident.confidence_score)}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`font-mono text-xs uppercase tracking-wide ${STATUS_STYLE[incident.status]}`}
              >
                {incident.status.replace("_", " ")}
              </span>

              {canReview && incident.status === "unreviewed" && (
                <div className="flex gap-2">
                  <button
                    disabled={busyId === incident.id}
                    onClick={() => handleStatusChange(incident, "reviewed")}
                    className="rounded-md border border-hairline px-2 py-1 text-xs text-ink-dim hover:text-ink disabled:opacity-50"
                  >
                    Review
                  </button>
                  <button
                    disabled={busyId === incident.id}
                    onClick={() => handleStatusChange(incident, "false_alarm")}
                    className="rounded-md border border-hairline px-2 py-1 text-xs text-ink-dim hover:text-ink disabled:opacity-50"
                  >
                    False alarm
                  </button>
                  <button
                    disabled={busyId === incident.id}
                    onClick={() => handleStatusChange(incident, "resolved")}
                    className="rounded-md border border-hairline px-2 py-1 text-xs text-ink-dim hover:text-ink disabled:opacity-50"
                  >
                    Resolve
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-ink-dim">
        Evidence viewer (clip + snapshot) isn&apos;t built here yet —
        that&apos;s FE Dev 3&apos;s scope per the architecture doc.
      </p>
    </div>
  );
}