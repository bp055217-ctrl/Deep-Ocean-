// Replace these two values with your own Project URL and publishable key.
// Supabase Dashboard → Connect → Framework / client library.
// Never paste a secret or service_role key in a website file.
const SUPABASE_URL = "https://mjroxpitqkihehbtoqbi.supabase.coL";
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_ZinhhW8FVs8G5KlqR2sUqQ_zntJiNho";

if (
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("PASTE_") &&
  !SUPABASE_PUBLISHABLE_KEY.includes("PASTE_") &&
  typeof window.supabase !== "undefined"
) {
  window.deepOceanSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
  );
}
