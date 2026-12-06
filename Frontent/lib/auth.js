import {
  getMissingSupabaseMessage,
  isSupabaseConfigured,
} from "./supabase/config";
import { createSupabaseServerClient } from "./supabase/server";

/**
 * Returns the signed-in user and a server Supabase client.
 * Never trusts a user id sent by the browser.
 */
export async function getAuthContext() {
  if (!isSupabaseConfigured()) {
    return { error: getMissingSupabaseMessage(), status: 503 };
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { error: "Please sign in to continue.", status: 401 };
  }

  return { supabase, user };
}

/**
 * Verifies the signed-in user and checks the admin role in the database.
 * Admin access is never decided from client-side state alone.
 */
export async function getAdminContext() {
  const context = await getAuthContext();
  if (context.error) return context;

  const { data: profile, error } = await context.supabase
    .from("profiles")
    .select("id, full_name, role")
    .eq("id", context.user.id)
    .single();

  if (error || !profile) {
    return { error: "Profile not found.", status: 403 };
  }

  if (profile.role !== "admin") {
    return { error: "Admin access required.", status: 403 };
  }

  return { ...context, profile };
}
