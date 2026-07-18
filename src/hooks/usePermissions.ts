"use client";

import { useSessionStore } from "@/store/useSessionStore";
import { canEditCamera, canReviewIncidents } from "@/lib/utils/permissions";

/**
 * Centralizes role -> allowed-action checks so components never hardcode
 * role strings directly. See architecture doc, section 5.
 */
export function usePermissions() {
  const role = useSessionStore((s) => s.profile?.role);

  return {
    role,
    canEdit: canEditCamera(role),
    canReview: canReviewIncidents(role),
  };
}