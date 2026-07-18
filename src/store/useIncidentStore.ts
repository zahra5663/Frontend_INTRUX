import { create } from "zustand";
import type { Incident } from "@/types/incident";

interface IncidentState {
  incidents: Incident[];
  activeAlerts: Incident[];
  addIncident: (incident: Incident) => void;
  updateIncident: (id: string, patch: Partial<Incident>) => void;
  dismissAlert: (id: string) => void;
  setIncidents: (incidents: Incident[]) => void;
}

export const useIncidentStore = create<IncidentState>((set) => ({
  incidents: [],
  activeAlerts: [],
  addIncident: (incident) =>
    set((state) => ({
      incidents: [incident, ...state.incidents],
      activeAlerts: [incident, ...state.activeAlerts],
    })),
  updateIncident: (id, patch) =>
    set((state) => ({
      incidents: state.incidents.map((i) => (i.id === id ? { ...i, ...patch } : i)),
      activeAlerts: state.activeAlerts.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    })),
  dismissAlert: (id) =>
    set((state) => ({
      activeAlerts: state.activeAlerts.filter((i) => i.id !== id),
    })),
  setIncidents: (incidents) => set({ incidents }),
}));
