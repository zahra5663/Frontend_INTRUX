import { supabase } from "./client";
import type { Incident } from "@/types/incident";
import type { RealtimeChannel } from "@supabase/supabase-js";

/**
 * Subscribes to new incidents for a given owner. Filtering by owner_id here
 * (rather than subscribing to the whole table) keeps this within Supabase's
 * realtime best practices and avoids receiving other users' data.
 */
export function subscribeToIncidents(
  ownerId: string,
  onInsert: (incident: Incident) => void
): RealtimeChannel {
  const channel = supabase
    .channel(`incidents-owner-${ownerId}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "incidents",
        filter: `owner_id=eq.${ownerId}`,
      },
      (payload) => {
        onInsert(payload.new as Incident);
      }
    )
    .subscribe();

  return channel;
}

export function unsubscribeChannel(channel: RealtimeChannel) {
  supabase.removeChannel(channel);
}
