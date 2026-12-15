import { createClient } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL, hasSupabase } from "./env";

/** Cookie-less client with the publishable key. Safe inside "use cache". */
export function publicClient() {
  if (!hasSupabase) return null;
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
