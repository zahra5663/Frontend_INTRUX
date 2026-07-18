import { create } from "zustand";
import type { Camera, CameraStatus } from "@/types/camera";

// Single-camera scope: this holds ONE Camera object, not a list.
// If a second camera is added later, this becomes `cameras: Camera[]`
// with minimal changes to the call sites that read `camera`.
interface CameraState {
  camera: Camera | null;
  isLoading: boolean;
  error: string | null;
  setCamera: (camera: Camera) => void;
  updateCameraStatus: (status: CameraStatus) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useCameraStore = create<CameraState>((set) => ({
  camera: null,
  isLoading: true,
  error: null,
  setCamera: (camera) => set({ camera, isLoading: false, error: null }),
  updateCameraStatus: (status) =>
    set((state) =>
      state.camera ? { camera: { ...state.camera, status } } : state
    ),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error, isLoading: false }),
}));
