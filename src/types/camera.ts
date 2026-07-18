export type CameraStatus =
  | "online"
  | "offline"
  | "intrusion_candidate"
  | "confirmed_intrusion";

export interface ZonePoint {
  x: number;
  y: number;
}

export interface Camera {
  id: string;
  name: string;
  rtsp_url: string;
  location_label: string | null;
  status: CameraStatus;
  zone_polygon: ZonePoint[] | null;
  owner_id: string;
  last_seen_at: string | null;
}
