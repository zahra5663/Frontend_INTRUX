"use client";

import { useEffect } from "react";
import { subscribeToIncidents, unsubscribeChannel } from "@/lib/supabase/realtime";
import { useIncidentStore } from "@/store/useIncidentStore";
import { useSessionStore } from "@/store/useSessionStore";
import { isDevPreview } from "@/lib/mock/devPreview";

/**
 * Subscribes to Supabase Realtime for the current owner's incidents and
 * pushes new rows into useIncidentStore. Mount this once, high in the
 * dashboard tree (e.g. in (dashboard)/layout.tsx).
 */
export function useRealtimeIncidents() {
  const userId = useSessionStore((s) => s.user?.id);
  const addIncident = useIncidentStore((s) => s.addIncident);

  useEffect(() => {
    // DEV PREVIEW: no real Supabase project to connect to yet — skip so
    // the console doesn't fill up with connection errors.
    if (isDevPreview) return;
    if (!userId) return;

    const channel = subscribeToIncidents(userId, (incident) => {
      addIncident(incident);
    });

    return () => {
      unsubscribeChannel(channel);
    };
  }, [userId, addIncident]);
}