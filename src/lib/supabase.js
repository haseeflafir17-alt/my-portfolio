/**
 * Supabase client placeholder (for future admin dashboard / dynamic content).
 *
 * This file is intentionally safe when Supabase is not configured.
 * The public website does NOT depend on Supabase.
 *
 * Setup steps (when you are ready):
 * 1. Create a Supabase project at https://supabase.com
 * 2. Install the client: npm install @supabase/supabase-js
 * 3. Copy .env.example to .env and set:
 *      PUBLIC_SUPABASE_URL=...
 *      PUBLIC_SUPABASE_ANON_KEY=...
 * 4. Never expose SUPABASE_SERVICE_ROLE_KEY in frontend/public code.
 * 5. Create tables for projects, certificates, skills, education, achievements,
 *    profile settings, and contact details. Enable Row Level Security (RLS).
 * 6. Allow public READ only for content you want displayed publicly.
 * 7. Allow WRITE only for authenticated admin users.
 *
 * Example (after installing @supabase/supabase-js):
 *
 *   import { createClient } from '@supabase/supabase-js';
 *   export const supabase = createClient(
 *     import.meta.env.PUBLIC_SUPABASE_URL,
 *     import.meta.env.PUBLIC_SUPABASE_ANON_KEY
 *   );
 */

export const supabaseConfig = {
  url: import.meta.env.PUBLIC_SUPABASE_URL || '',
  anonKey: import.meta.env.PUBLIC_SUPABASE_ANON_KEY || ''
};

export function isSupabaseConfigured() {
  return Boolean(supabaseConfig.url && supabaseConfig.anonKey);
}

// Returns null until Supabase is configured and the client package is installed.
// This prevents the public site from breaking before setup is complete.
export function getSupabaseClient() {
  if (!isSupabaseConfigured()) return null;
  // When ready, install @supabase/supabase-js and uncomment:
  // import { createClient } from '@supabase/supabase-js';
  // return createClient(supabaseConfig.url, supabaseConfig.anonKey);
  return null;
}
