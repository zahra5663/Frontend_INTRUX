"use client";

import { useEffect, useState } from "react";
import { useCameraStore } from "@/store/useCameraStore";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getCameraDirect, updateCameraDirect } from "@/lib/supabase/cameraDirect";
import { usePermissions } from "@/hooks/usePermissions";

const CAMERA_ID = process.env.NEXT_PUBLIC_CAMERA_ID ?? "";

/**
 * Camera settings — view + edit the single configured camera.
 * NOTE: full CRUD (add/delete) is out of scope for this single-camera
 * build; this is edit-only. See architecture doc, section 6.
 * NOTE: uses *Direct (Supabase) temporarily until FastAPI exists — swap
 * for lib/api/cameras.ts later.
 */
export default function CameraPage() {
  const camera = useCameraStore((s) => s.camera);
  const setCamera = useCameraStore((s) => s.setCamera);
  const { canEdit, role } = usePermissions();

  const [name, setName] = useState("");
  const [locationLabel, setLocationLabel] = useState("");
  const [rtspUrl, setRtspUrl] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Fetch directly on mount so this page works even if you land here
  // without visiting the dashboard first (store might be empty).
  useEffect(() => {
    if (camera) {
      setName(camera.name);
      setLocationLabel(camera.location_label ?? "");
      setRtspUrl(camera.rtsp_url);
      return;
    }
    if (!CAMERA_ID) {
      setError("No camera configured (NEXT_PUBLIC_CAMERA_ID is empty)");
      return;
    }
    getCameraDirect(CAMERA_ID)
      .then((c) => {
        setCamera(c);
        setName(c.name);
        setLocationLabel(c.location_label ?? "");
        setRtspUrl(c.rtsp_url);
      })
      .catch((err) => setError(err.message ?? "Failed to load camera"));
  }, [camera, setCamera]);

  if (!camera && !error) {
    return <p className="text-sm text-ink-dim">Loading camera settings…</p>;
  }

  if (error && !camera) {
    return <p className="text-sm text-status-confirmed">{error}</p>;
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!camera) return;
    setIsSaving(true);
    setError(null);
    try {
      const updated = await updateCameraDirect(camera.id, {
        name,
        location_label: locationLabel,
        rtsp_url: rtspUrl,
      });
      setCamera(updated);
      setSavedAt(Date.now());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="fade-in-up">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">
          Camera
        </h1>
        <p className="text-sm text-ink-dim">
          Settings for your one configured camera.
        </p>
      </div>

      <div className="fade-in-up flex max-w-xl flex-col gap-5 rounded-2xl border border-hairline bg-surface-raised p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-ink">{camera!.name}</h2>
          <StatusBadge status={camera!.status} />
        </div>

        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm text-ink-dim">
            Camera name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={!canEdit}
              className="rounded-md border border-hairline bg-surface px-3 py-2 text-ink outline-none focus:border-watch disabled:opacity-60"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm text-ink-dim">
            Location label
            <input
              value={locationLabel}
              onChange={(e) => setLocationLabel(e.target.value)}
              disabled={!canEdit}
              className="rounded-md border border-hairline bg-surface px-3 py-2 text-ink outline-none focus:border-watch disabled:opacity-60"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm text-ink-dim">
            RTSP stream URL
            <input
              value={rtspUrl}
              onChange={(e) => setRtspUrl(e.target.value)}
              disabled={!canEdit}
              className="rounded-md border border-hairline bg-surface px-3 py-2 font-mono text-xs text-ink outline-none focus:border-watch disabled:opacity-60"
            />
          </label>

          {!canEdit && (
            <p className="text-xs text-ink-dim">
              Your role ({role ?? "viewer"}) can view but not edit camera
              settings.
            </p>
          )}

          {error && <p className="text-xs text-status-confirmed">{error}</p>}
          {savedAt && !error && (
            <p className="text-xs text-status-online">Saved.</p>
          )}

          {canEdit && (
            <button
              type="submit"
              disabled={isSaving}
              className="w-fit rounded-md bg-watch-dim px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-watch disabled:opacity-50"
            >
              {isSaving ? "Saving…" : "Save changes"}
            </button>
          )}
        </form>
      </div>

      <p className="text-xs text-ink-dim">
        Zone drawing (polygon editor) isn&apos;t built here yet — that&apos;s
        FE Dev 1&apos;s scope per the architecture doc.
      </p>
    </div>
  );
}