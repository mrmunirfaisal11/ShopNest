import {
  normalizeSort,
  normalizeSupabaseProduct,
  prettifyCategory,
} from "./normalize";

const ALLOWED_SORT_COLUMNS = new Set([
  "price",
  "title",
  "created_at",
  "stock",
]);

export async function listSupabaseProducts(
  supabase,
  { page = 1, limit = 12, search = "", category = "", sort = "" },
) {
  const skip = (page - 1) * limit;
  let query = supabase
    .from("products")
    .select("*", { count: "exact" })
    .eq("is_active", true);

  if (search) query = query.ilike("title", `%${search}%`);
  if (category) query = query.eq("category", category);

  const normalizedSort = normalizeSort(sort);
  if (normalizedSort && ALLOWED_SORT_COLUMNS.has(normalizedSort.column)) {
    query = query.order(normalizedSort.column, {
      ascending: normalizedSort.ascending,
    });
  } else {
    query = query.order("created_at", { ascending: false });
  }

  query = query.range(skip, skip + limit - 1);

  const { data, count, error } = await query;
  if (error) throw error;

  return {
    products: (data || []).map(normalizeSupabaseProduct),
    total: count ?? 0,
    skip,
    limit,
  };
}

export async function getSupabaseProduct(supabase, id) {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .eq("is_active", true)
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    const notFound = new Error("Product not found.");
    notFound.status = 404;
    throw notFound;
  }

  return normalizeSupabaseProduct(data);
}

export async function getSupabaseCategories(supabase) {
  const { data, error } = await supabase
    .from("products")
    .select("category")
    .eq("is_active", true)
    .not("category", "is", null);

  if (error) throw error;

  const categories = [
    ...new Set(
      (data || [])
        .map((row) => row.category)
        .filter((category) => typeof category === "string" && category.trim()),
    ),
  ].sort();

  return categories.map((category) => ({
    slug: category,
    name: prettifyCategory(category),
  }));
}
