"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

// Note: full auth/signup flow polish is FE Dev 1's scope. This is a
// minimal working login so FE Dev 2's dashboard has something to sit
// behind during development.
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError(error.message);
      setIsSubmitting(false);
      return;
    }

    router.replace("/");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-sm flex-col gap-4 rounded-xl border border-hairline bg-surface p-6"
    >
      <div>
        <h1 className="font-mono text-sm font-semibold text-ink">IntruX</h1>
        <p className="text-xs text-ink-dim">Sign in to your dashboard</p>
      </div>

      <label className="flex flex-col gap-1 text-sm text-ink-dim">
        Email
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-md border border-hairline bg-surface-raised px-3 py-2 text-ink outline-none focus:border-watch"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-ink-dim">
        Password
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-md border border-hairline bg-surface-raised px-3 py-2 text-ink outline-none focus:border-watch"
        />
      </label>

      {error && <p className="text-xs text-status-confirmed">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-md bg-watch-dim px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-watch disabled:opacity-50"
      >
        {isSubmitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
