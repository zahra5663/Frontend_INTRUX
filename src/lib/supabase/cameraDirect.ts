import { supabase } from "./client";
import type { Camera } from "@/types/camera";

/**
 * TEMPORARY — direct Supabase reads/writes, bypassing FastAPI.
 * The architecture doc's real design routes camera data through FastAPI
 * (see lib/api/cameras.ts). Use these functions only until the backend
 * is up, then switch back to the FastAPI-backed versions.
 * Safe for now because RLS on the cameras table already restricts rows
 * to their owner.
 */
export async function getCameraDirect(cameraId: string): Promise<Camera> {
  const { data, error } = await supabase
    .from("cameras")
    .select("*")
    .eq("id", cameraId)
    .single();

  if (error) throw new Error(error.message);
  return data as Camera;
}

export async function updateCameraDirect(
  cameraId: string,
  patch: Partial<Camera>
): Promise<Camera> {
  const { data, error } = await supabase
    .from("cameras")
    .update(patch)
    .eq("id", cameraId)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Camera;
}