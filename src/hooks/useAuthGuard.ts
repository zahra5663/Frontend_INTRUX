"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useSessionStore } from "@/store/useSessionStore";
import { isDevPreview, mockProfile } from "@/lib/mock/devPreview";

/**
 * Client-side auth guard — the second check alongside middleware.ts.
 * Populates useSessionStore on mount and redirects to /login if there's
 * no active Supabase session.
 */
export function useAuthGuard() {
  const router = useRouter();
  const setSession = useSessionStore((s) => s.setSession);
  const clearSession = useSessionStore((s) => s.clearSession);

  useEffect(() => {
    // DEV PREVIEW: skip real auth entirely so the dashboard is viewable
    // before Supabase exists. Remove this block once real auth works.
    if (isDevPreview) {
      setSession({ id: mockProfile.id, email: "preview@intrux.local" }, mockProfile);
      return;
    }

    let active = true;

    async function check() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!active) return;

      if (!session) {
        clearSession();
        router.replace("/login");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", session.user.id)
        .single();

      setSession(
        { id: session.user.id, email: session.user.email ?? "" },
        profile
      );
    }

    check();
    return () => {
      active = false;
    };
  }, [router, setSession, clearSession]);
}