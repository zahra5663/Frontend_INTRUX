"use client";

import { useEffect } from "react";
import { CameraView } from "@/components/camera/CameraView";
import { AlertPanel } from "@/components/incidents/AlertPanel";
import { StatsRow } from "@/components/ui/StatsRow";
import { useCameraStore } from "@/store/useCameraStore";
import { useIncidentStore } from "@/store/useIncidentStore";
import { getCameraDirect } from "@/lib/supabase/cameraDirect";
import { isDevPreview, mockCamera } from "@/lib/mock/devPreview";
import { formatTimestamp } from "@/lib/utils/formatters";

// Day 2 note: swap this for the real camera id once it's known (env var,
// or fetched from a "my camera" endpoint if the backend adds one).
const CAMERA_ID = process.env.NEXT_PUBLIC_CAMERA_ID ?? "";

export default function DashboardPage() {
  const camera = useCameraStore((s) => s.camera);
  const setCamera = useCameraStore((s) => s.setCamera);
  const setError = useCameraStore((s) => s.setError);
  const activeAlerts = useIncidentStore((s) => s.activeAlerts);
  const incidents = useIncidentStore((s) => s.incidents);

  useEffect(() => {
    // DEV PREVIEW: show mock camera data so the layout is visible before
    // the real backend/API exists. Remove once real endpoints are live.
    if (isDevPreview) {
      setCamera(mockCamera);
      return;
    }

    if (!CAMERA_ID) {
      setError("No camera configured (NEXT_PUBLIC_CAMERA_ID is empty)");
      return;
    }
    getCameraDirect(CAMERA_ID)
      .then(setCamera)
      .catch((err) => setError(err.message ?? "Failed to load camera"));
  }, [setCamera, setError]);

  const lastIncident = incidents[0];
  const isCameraOnline = camera?.status === "online" || camera?.status === "confirmed_intrusion";

  return (
    <div className="flex flex-col gap-8">
      <div className="fade-in-up">
        <h1 className="text-3xl font-bold tracking-tight text-ink">
          Your <span className="gradient-text">property</span>, watched
        </h1>
        <p className="mt-1 text-sm text-ink-dim">
          Quietly monitored, around the clock.
        </p>
      </div>

      <StatsRow
        cameraOnline={isCameraOnline}
        activeAlertCount={activeAlerts.length}
        lastIncidentLabel={
          lastIncident ? formatTimestamp(lastIncident.detected_at) : "None yet"
        }
      />

      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="flex-1">
          <CameraView />
        </div>
        <AlertPanel />
      </div>
    </div>
  );
}