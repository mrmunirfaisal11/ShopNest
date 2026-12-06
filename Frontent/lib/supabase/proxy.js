import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import {
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_URL,
  isSupabaseConfigured,
} from "./config";

/**
 * Refreshes the Supabase auth cookies on every matched request so Server
 * Components and Route Handlers always see a valid session. When Supabase is
 * not configured yet the request simply passes through.
 */
export async function updateSession(request) {
  let response = NextResponse.next({ request });

  if (!isSupabaseConfigured()) return response;

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  // Touching getUser() is what refreshes an expired access token.
  await supabase.auth.getUser();

  return response;
}
