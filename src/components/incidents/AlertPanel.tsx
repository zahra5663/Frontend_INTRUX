"use client";

import { useIncidentStore } from "@/store/useIncidentStore";
import { IncidentCard } from "./IncidentCard";

/**
 * Live alert sidebar — new incident cards slide in automatically whenever
 * useRealtimeIncidents() pushes a new row into the store. No polling.
 */
export function AlertPanel() {
  const activeAlerts = useIncidentStore((s) => s.activeAlerts);
  const dismissAlert = useIncidentStore((s) => s.dismissAlert);

  return (
    <aside className="fade-in-up flex w-full flex-col gap-3 lg:w-80">
      <h2 className="font-mono text-xs uppercase tracking-wide text-ink-dim">
        Live alerts
      </h2>

      {activeAlerts.length === 0 && (
        <p className="rounded-lg border border-dashed border-hairline p-4 text-xs text-ink-dim">
          Nothing to report. You&apos;ll see it here the moment something happens.
        </p>
      )}

      <div className="flex flex-col gap-2">
        {activeAlerts.map((incident, i) => (
          <div
            key={incident.id}
            className="slide-in transition-transform hover:-translate-y-0.5"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <IncidentCard incident={incident} onDismiss={dismissAlert} />
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes slidein {
          from {
            opacity: 0;
            transform: translateX(12px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .slide-in {
          animation: slidein 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
      `}</style>
    </aside>
  );
}