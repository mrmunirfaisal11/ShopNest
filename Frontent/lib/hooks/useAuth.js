"use client";

import { useCallback, useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

/**
 * Client-side auth state for UI decisions only. Every private API route still
 * verifies the session and role on the server.
 */
export function useAuth() {
  const supabase = getSupabaseBrowserClient();
  const [session, setSession] = useState(null);
  // undefined = profile has not been fetched yet, null = no profile row.
  const [profile, setProfile] = useState(undefined);
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    if (!supabase) return undefined;

    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession ?? null);
      setProfile(undefined);
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  useEffect(() => {
    if (!supabase || !session?.user?.id) return undefined;

    let active = true;
    supabase
      .from("profiles")
      .select("*")
      .eq("id", session.user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (active) setProfile(data ?? null);
      });

    return () => {
      active = false;
    };
  }, [session, supabase]);

  const refreshProfile = useCallback(async () => {
    if (!supabase || !session?.user?.id) {
      setProfile(null);
      return null;
    }

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", session.user.id)
      .maybeSingle();

    setProfile(data ?? null);
    return data ?? null;
  }, [session, supabase]);

  const profileLoading =
    Boolean(session?.user?.id) && profile === undefined;

  return {
    supabase,
    session,
    user: session?.user ?? null,
    profile: profile ?? null,
    loading,
    profileLoading,
    isConfigured: Boolean(supabase),
    isAdmin: profile?.role === "admin",
    refreshProfile,
  };
}
