import { apiError } from "@/lib/api-utils";
import { getDataProviderName } from "@/lib/data/provider";
import { getDummyJsonCategories } from "@/lib/data/dummyjson";
import { getSupabaseCategories } from "@/lib/data/supabase-products";
import {
  getMissingSupabaseMessage,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const provider = getDataProviderName();

  try {
    if (provider === "supabase") {
      if (!isSupabaseConfigured()) {
        return apiError(getMissingSupabaseMessage(), 503);
      }
      const supabase = await createSupabaseServerClient();
      const categories = await getSupabaseCategories(supabase);
      return Response.json({ categories, provider });
    }

    const categories = await getDummyJsonCategories();
    return Response.json({ categories, provider });
  } catch (error) {
    return apiError(error.message || "Could not load categories.", error.status || 500);
  }
}
