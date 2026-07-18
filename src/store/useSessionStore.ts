import { create } from "zustand";
import type { Profile } from "@/types/profile";

interface SessionUser {
  id: string;
  email: string;
}

interface SessionState {
  user: SessionUser | null;
  profile: Profile | null;
  isLoading: boolean;
  setSession: (user: SessionUser, profile: Profile) => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  user: null,
  profile: null,
  isLoading: true,
  setSession: (user, profile) => set({ user, profile, isLoading: false }),
  clearSession: () => set({ user: null, profile: null, isLoading: false }),
}));
