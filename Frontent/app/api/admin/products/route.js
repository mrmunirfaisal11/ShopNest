import { apiError, cleanString } from "@/lib/api-utils";
import { getAdminContext } from "@/lib/auth";
import { slugify } from "@/lib/format";

export async function GET() {
  const context = await getAdminContext();
  if (context.error) return apiError(context.error, context.status);

  const { data, error } = await context.supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return apiError("Could not load products.", 500);
  return Response.json({ products: data || [] });
}

export async function POST(request) {
  const context = await getAdminContext();
  if (context.error) return apiError(context.error, context.status);

  let body;
  try {
    body = await request.json();
  } catch {
    return apiError("Invalid JSON request body.", 400);
  }

  const title = cleanString(body?.title, 200);
  const description = cleanString(body?.description, 5000);
  const category = cleanString(body?.category, 80) || "general";
  const imageUrl = cleanString(body?.image_url, 1000);
  const price = Number(body?.price);
  const stock = Number(body?.stock);
  const isActive = body?.is_active !== false;

  if (!title) return apiError("Product title is required.", 400);
  if (!Number.isFinite(price) || price < 0) {
    return apiError("Price must be a valid non-negative number.", 400);
  }
  if (!Number.isInteger(stock) || stock < 0) {
    return apiError("Stock must be a non-negative whole number.", 400);
  }

  const baseSlug = slugify(title) || "product";
  let slug = baseSlug;
  const { data: existing } = await context.supabase
    .from("products")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();

  if (existing) slug = `${baseSlug}-${Date.now().toString(36)}`;

  const { data, error } = await context.supabase
    .from("products")
    .insert({
      title,
      slug,
      description,
      category,
      image_url: imageUrl || null,
      price,
      stock,
      is_active: isActive,
    })
    .select("*")
    .single();

  if (error) {
    console.error("create product failed:", error.message);
    return apiError("Could not create the product.", 500);
  }

  return Response.json({ product: data }, { status: 201 });
}
