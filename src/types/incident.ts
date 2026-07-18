export type IncidentStatus = "unreviewed" | "reviewed" | "false_alarm" | "resolved";

export interface Incident {
  id: string;
  camera_id: string;
  owner_id: string;
  detected_at: string;
  confirmed_at: string | null;
  confidence_score: number;
  status: IncidentStatus;
  evidence_clip_url: string | null;
  evidence_frame_url: string | null;
  push_sent: boolean;
  notes: string | null;
}
