import { apiError, cleanString } from "@/lib/api-utils";
import { getAdminContext } from "@/lib/auth";

export async function PATCH(request, contextParams) {
  const context = await getAdminContext();
  if (context.error) return apiError(context.error, context.status);

  const { id } = await contextParams.params;
  let body;
  try {
    body = await request.json();
  } catch {
    return apiError("Invalid JSON request body.", 400);
  }

  const updates = {};
  if (body?.title !== undefined) {
    updates.title = cleanString(body.title, 200);
    if (!updates.title) return apiError("Product title cannot be empty.", 400);
  }
  if (body?.description !== undefined) {
    updates.description = cleanString(body.description, 5000);
  }
  if (body?.category !== undefined) {
    updates.category = cleanString(body.category, 80) || "general";
  }
  if (body?.image_url !== undefined) {
    updates.image_url = cleanString(body.image_url, 1000) || null;
  }
  if (body?.price !== undefined) {
    const price = Number(body.price);
    if (!Number.isFinite(price) || price < 0) {
      return apiError("Price must be a valid non-negative number.", 400);
    }
    updates.price = price;
  }
  if (body?.stock !== undefined) {
    const stock = Number(body.stock);
    if (!Number.isInteger(stock) || stock < 0) {
      return apiError("Stock must be a non-negative whole number.", 400);
    }
    updates.stock = stock;
  }
  if (body?.is_active !== undefined) {
    updates.is_active = Boolean(body.is_active);
  }

  if (!Object.keys(updates).length) {
    return apiError("No product fields were provided.", 400);
  }

  const { data, error } = await context.supabase
    .from("products")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    console.error("update product failed:", error.message);
    return apiError("Could not update the product.", 500);
  }

  return Response.json({ product: data });
}

export async function DELETE(_request, contextParams) {
  const context = await getAdminContext();
  if (context.error) return apiError(context.error, context.status);

  const { id } = await contextParams.params;
  const { data, error } = await context.supabase
    .from("products")
    .update({ is_active: false, stock: 0 })
    .eq("id", id)
    .select("*")
    .single();

  if (error) return apiError("Could not deactivate the product.", 500);
  return Response.json({ product: data });
}
