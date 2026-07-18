import { apiFetch } from "./client";
import type { Camera } from "@/types/camera";

// Single-camera scope: no list/create/delete endpoints wired here on
// purpose — see architecture doc, section 6 ("Camera settings").

export function getCamera(id: string) {
  return apiFetch<Camera>(`/cameras/${id}`);
}

export function updateCamera(id: string, patch: Partial<Camera>) {
  return apiFetch<Camera>(`/cameras/${id}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
}

export function saveZonePolygon(id: string, polygon: Camera["zone_polygon"]) {
  return apiFetch<Camera>(`/cameras/${id}/zone`, {
    method: "POST",
    body: JSON.stringify({ zone_polygon: polygon }),
  });
}
