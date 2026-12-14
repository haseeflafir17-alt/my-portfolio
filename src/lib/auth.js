/**
 * Admin authentication placeholder (future).
 *
 * Planned approach:
 * - Use Supabase Auth (email/password) for admin login.
 * - No public registration.
 * - Only approved admin users can access /admin.
 * - Protect admin routes by checking the authenticated session.
 * - Store no passwords in code. Use Supabase's auth system.
 * - For production, use secure server-side checks (not only client-side hiding).
 *
 * IMPORTANT: This is not active authentication. Do not treat /admin as secure
 * until Supabase Auth is configured and server-side protection is in place.
 */

import { isSupabaseConfigured } from './supabase.js';

export function isAdminAuthConfigured() {
  // Auth requires Supabase to be configured.
  return isSupabaseConfigured();
}

export async function getAdminSession() {
  // Placeholder: return null until real auth is wired.
  return null;
}
