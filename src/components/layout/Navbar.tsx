"use client";

import { useSessionStore } from "@/store/useSessionStore";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export function Navbar() {
  const profile = useSessionStore((s) => s.profile);
  const router = useRouter();

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  return (
    <header className="flex items-center justify-between border-b border-hairline bg-surface/80 px-4 py-3 backdrop-blur-sm md:px-6">
      <div className="font-mono text-xs text-ink-dim">
        {profile?.property_label ?? "Property"}
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-ink-dim">
          {profile?.full_name ?? "…"}
          {profile?.role && (
            <span className="ml-2 rounded-full bg-surface-raised px-2 py-0.5 text-xs text-ink-dim">
              {profile.role}
            </span>
          )}
        </span>
        <button
          onClick={handleSignOut}
          className="text-sm text-ink-dim transition-colors hover:text-ink"
        >
          Sign out
        </button>
      </div>
    </header>
  );
}