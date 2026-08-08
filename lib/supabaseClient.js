import { createBrowserClient } from "@supabase/ssr";

// Used inside Client Components ("use client" files) — e.g. the admin dashboard
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
