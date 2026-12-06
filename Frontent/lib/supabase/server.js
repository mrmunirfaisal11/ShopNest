import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import {
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_URL,
  getMissingSupabaseMessage,
  isSupabaseConfigured,
} from "./config";

/**
 * Server-side Supabase client for Route Handlers, Server Components and
 * Server Actions. It uses the request cookies so the user session is verified
 * on the server instead of trusting localStorage.
 */
export async function createSupabaseServerClient() {
  if (!isSupabaseConfigured()) {
    throw new Error(getMissingSupabaseMessage());
  }

  const cookieStore = await cookies();

  return createServerClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components cannot write cookies. The proxy refreshes the
          // session and Route Handlers can still update cookies normally.
        }
      },
    },
  });
}
