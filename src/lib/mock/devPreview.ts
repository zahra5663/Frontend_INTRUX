import type { Camera } from "@/types/camera";
import type { Profile } from "@/types/profile";

/**
 * DEV-ONLY preview data. Lets FE Dev 2 see the dashboard UI before the
 * real Supabase project + backend exist. Gated behind
 * NEXT_PUBLIC_SKIP_AUTH so it can never accidentally ship to production —
 * delete this whole file once the real backend is wired up.
 */
export const isDevPreview = process.env.NEXT_PUBLIC_SKIP_AUTH === "true";

export const mockProfile: Profile = {
  id: "mock-user-id",
  full_name: "Zahra (Preview)",
  role: "owner",
  fcm_token: null,
  property_label: "Main Residence",
};

export const mockCamera: Camera = {
  id: "mock-camera-id",
  name: "Front Gate",
  rtsp_url: "rtsp://placeholder",
  location_label: "Front Gate",
  status: "online",
  zone_polygon: null,
  owner_id: "mock-user-id",
  last_seen_at: new Date().toISOString(),
};