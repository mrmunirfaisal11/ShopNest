import { apiError, parsePagination } from "@/lib/api-utils";
import { getDataProviderName } from "@/lib/data/provider";
import { listDummyJsonProducts } from "@/lib/data/dummyjson";
import { listSupabaseProducts } from "@/lib/data/supabase-products";
import {
  getMissingSupabaseMessage,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const { page, limit } = parsePagination(searchParams);
  const search = (searchParams.get("q") || "").trim().slice(0, 120);
  const category = (searchParams.get("category") || "").trim().slice(0, 120);
  const sort = (searchParams.get("sort") || "").trim();
  const provider = getDataProviderName();

  try {
    if (provider === "supabase") {
      if (!isSupabaseConfigured()) {
        return apiError(getMissingSupabaseMessage(), 503);
      }
      const supabase = await createSupabaseServerClient();
      const result = await listSupabaseProducts(supabase, {
        page,
        limit,
        search,
        category,
        sort,
      });
      return Response.json({ ...result, page, provider });
    }

    const result = await listDummyJsonProducts({
      page,
      limit,
      search,
      category,
      sort,
    });
    return Response.json({ ...result, page, provider });
  } catch (error) {
    return apiError(error.message || "Could not load products.", error.status || 500);
  }
}
