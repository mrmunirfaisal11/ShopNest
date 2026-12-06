import { apiError } from "@/lib/api-utils";
import { getDataProviderName } from "@/lib/data/provider";
import { getDummyJsonProduct } from "@/lib/data/dummyjson";
import { getSupabaseProduct } from "@/lib/data/supabase-products";
import {
  getMissingSupabaseMessage,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(_request, context) {
  const { id } = await context.params;
  const provider = getDataProviderName();

  if (!id) return apiError("Product id is required.", 400);

  try {
    if (provider === "supabase") {
      if (!isSupabaseConfigured()) {
        return apiError(getMissingSupabaseMessage(), 503);
      }
      const supabase = await createSupabaseServerClient();
      const product = await getSupabaseProduct(supabase, id);
      return Response.json({ product, provider });
    }

    const product = await getDummyJsonProduct(id);
    return Response.json({ product, provider });
  } catch (error) {
    return apiError(error.message || "Could not load product.", error.status || 500);
  }
}
