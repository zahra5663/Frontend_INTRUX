import type { UserRole } from "@/types/profile";

const CAN_EDIT_CAMERA: UserRole[] = ["owner", "security_head"];
const CAN_REVIEW_INCIDENTS: UserRole[] = ["owner", "security_head"];

export function canEditCamera(role: UserRole | undefined): boolean {
  return !!role && CAN_EDIT_CAMERA.includes(role);
}

export function canReviewIncidents(role: UserRole | undefined): boolean {
  return !!role && CAN_REVIEW_INCIDENTS.includes(role);
}
