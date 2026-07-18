import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Fallback so the app doesn't crash on load while the real Supabase
// project doesn't exist yet (BE Dev's Week 1 task). Auth calls will just
// fail quietly and useAuthGuard will redirect to /login as normal — that's
// expected until real keys are added to .env.local.
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "[supabase] NEXT_PUBLIC_SUPABASE_URL / ANON_KEY are not set yet — using a placeholder so the UI can still render. Auth/data calls will fail until real keys are added to .env.local."
  );
}

// Single shared browser client. Server components/actions should use a
// separate server client (lib/supabase/server.ts) — not created yet since
// FE Dev 2's scope doesn't touch server-side data fetching directly.
export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-anon-key"
);