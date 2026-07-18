import { supabase } from "./client";
import type { Incident } from "@/types/incident";

/**
 * TEMPORARY — direct Supabase read, bypassing FastAPI, same reasoning as
 * cameraDirect.ts. Swap for a real FastAPI-backed lib/api/incidents.ts
 * once the backend exists.
 */
export async function getIncidentsDirect(ownerId: string): Promise<Incident[]> {
  const { data, error } = await supabase
    .from("incidents")
    .select("*")
    .eq("owner_id", ownerId)
    .order("detected_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []) as Incident[];
}

export async function updateIncidentDirect(
  incidentId: string,
  patch: Partial<Incident>
): Promise<Incident> {
  const { data, error } = await supabase
    .from("incidents")
    .update(patch)
    .eq("id", incidentId)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Incident;
}