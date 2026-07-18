"use client";

import { useEffect, useRef, useState } from "react";

type StreamState = "connecting" | "live" | "reconnecting" | "error";

/**
 * Wraps a single camera's MJPEG stream URL with exponential backoff retry
 * (1s -> 2s -> 4s -> ... -> capped at 30s), matching architecture doc
 * section 7. The <img> tag itself renders the stream; this hook just
 * tracks connection health and forces a re-mount (via `streamKey`) to retry.
 */
export function useCameraStream(streamUrl: string | null) {
  const [state, setState] = useState<StreamState>("connecting");
  const [streamKey, setStreamKey] = useState(0);
  const retryDelayRef = useRef(1000);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    retryDelayRef.current = 1000;
    setState("connecting");
    setStreamKey((k) => k + 1);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [streamUrl]);

  function handleLoad() {
    retryDelayRef.current = 1000;
    setState("live");
  }

  function handleError() {
    setState("reconnecting");
    const delay = retryDelayRef.current;
    timeoutRef.current = setTimeout(() => {
      retryDelayRef.current = Math.min(delay * 2, 30000);
      setStreamKey((k) => k + 1);
    }, delay);
  }

  return { state, streamKey, handleLoad, handleError };
}
