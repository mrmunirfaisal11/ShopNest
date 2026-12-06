import { getDataProviderName } from "@/lib/data/provider";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Small public endpoint the browser can use to learn which catalogue is
 * active. It never exposes any secret, only the provider name and a boolean.
 */
export async function GET() {
  return Response.json({
    provider: getDataProviderName(),
    supabaseConfigured: isSupabaseConfigured(),
  });
}
