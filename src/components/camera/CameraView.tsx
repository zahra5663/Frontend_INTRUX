"use client";

import { useCameraStore } from "@/store/useCameraStore";
import { MjpegPlayer } from "./MjpegPlayer";
import { StatusBadge } from "@/components/ui/StatusBadge";

const MEDIAMTX_BASE_URL = process.env.NEXT_PUBLIC_MEDIAMTX_BASE_URL;

const CORNER_POSITIONS = [
  "top-3 left-3 border-t-2 border-l-2",
  "top-3 right-3 border-t-2 border-r-2",
  "bottom-3 left-3 border-b-2 border-l-2",
  "bottom-3 right-3 border-b-2 border-r-2",
] as const;

/**
 * Single-camera panel — replaces what would be a CameraGrid in a
 * multi-camera build. See architecture doc's scope note.
 */
export function CameraView() {
  const camera = useCameraStore((s) => s.camera);
  const isLoading = useCameraStore((s) => s.isLoading);
  const error = useCameraStore((s) => s.error);

  if (isLoading) {
    return (
      <div className="aspect-video w-full animate-pulse rounded-2xl border border-hairline bg-surface" />
    );
  }

  if (error) {
    return (
      <div className="fade-in-up flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-2xl border border-hairline bg-surface text-sm text-ink-dim">
        <p>Couldn&apos;t load the camera.</p>
        <p className="font-mono text-xs text-status-confirmed">{error}</p>
      </div>
    );
  }

  if (!camera) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-dashed border-hairline text-sm text-ink-dim">
        No camera set up yet.
      </div>
    );
  }

  const streamUrl = `${MEDIAMTX_BASE_URL}/${camera.id}/stream.mjpeg`;
  const isWatching = camera.status === "online" || camera.status === "confirmed_intrusion";

  return (
    <div className="fade-in-up overflow-hidden rounded-2xl border border-hairline bg-surface-raised shadow-[0_20px_60px_-24px_rgba(0,0,0,0.6)]">
      {/* HUD targeting frame with the title/status scrimmed over the top
          of the feed — the hero treatment for the piece of UI a person
          will look at the longest. */}
      <div className="bracket-in relative">
        <MjpegPlayer streamUrl={streamUrl} cameraName={camera.name} />

        {CORNER_POSITIONS.map((pos) => (
          <span
            key={pos}
            className={`pointer-events-none absolute h-7 w-7 ${pos} ${
              isWatching ? "border-watch/80" : "border-ink-dim/40"
            }`}
          />
        ))}

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between bg-gradient-to-b from-void/90 via-void/30 to-transparent p-5">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              {camera.name}
            </h2>
            {camera.location_label && (
              <p className="text-sm text-ink-dim">{camera.location_label}</p>
            )}
          </div>
          <div className="pointer-events-auto">
            <StatusBadge status={camera.status} />
          </div>
        </div>
      </div>
    </div>
  );
}