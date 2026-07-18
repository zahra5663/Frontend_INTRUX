"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { useRealtimeIncidents } from "@/hooks/useRealtimeIncidents";
import { useSessionStore } from "@/store/useSessionStore";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useAuthGuard();
  useRealtimeIncidents();

  const isLoading = useSessionStore((s) => s.isLoading);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-void">
        <p className="font-mono text-xs text-ink-dim">Checking session…</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-void">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
