"use client";

import { useCameraStream } from "@/hooks/useCameraStream";

interface MjpegPlayerProps {
  streamUrl: string | null;
  cameraName: string;
}

/**
 * MJPEG needs no special player — a plain <img> whose src points at the
 * MediaMTX relay renders the live stream directly. See architecture doc,
 * section 6 ("Live video") for why this bypasses FastAPI entirely.
 */
export function MjpegPlayer({ streamUrl, cameraName }: MjpegPlayerProps) {
  const { state, streamKey, handleLoad, handleError } = useCameraStream(streamUrl);

  if (!streamUrl) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-lg border border-hairline bg-surface text-sm text-ink-dim">
        No stream configured yet
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-hairline bg-void">
      {state !== "live" && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-void/80 font-mono text-xs text-ink-dim">
          {state === "reconnecting" ? "Reconnecting…" : "Connecting…"}
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={streamKey}
        src={streamUrl}
        alt={`Live feed — ${cameraName}`}
        className="h-full w-full object-cover"
        onLoad={handleLoad}
        onError={handleError}
      />
    </div>
  );
}
