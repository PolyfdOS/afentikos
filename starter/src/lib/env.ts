export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
// New projects show a "publishable" key; older ones an "anon" key. Both are safe in the browser because of Row Level Security.
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const hasSupabase = Boolean(supabaseUrl && supabaseKey);
