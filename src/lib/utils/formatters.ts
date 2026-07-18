import type { CameraStatus } from "@/types/camera";

export const STATUS_LABEL: Record<CameraStatus, string> = {
  online: "Online",
  offline: "Offline",
  intrusion_candidate: "Checking movement",
  confirmed_intrusion: "Intrusion confirmed",
};

export const STATUS_COLOR_VAR: Record<CameraStatus, string> = {
  online: "var(--color-status-online)",
  offline: "var(--color-status-offline)",
  intrusion_candidate: "var(--color-status-candidate)",
  confirmed_intrusion: "var(--color-status-confirmed)",
};

export function formatConfidence(score: number): string {
  return `${Math.round(score * 100)}%`;
}

export function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
