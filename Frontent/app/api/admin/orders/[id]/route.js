import { apiError } from "@/lib/api-utils";
import { getAdminContext } from "@/lib/auth";
import { isValidOrderStatus } from "@/lib/constants";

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

  const status = String(body?.status || "").toLowerCase();
  if (!isValidOrderStatus(status)) {
    return apiError("Invalid order status.", 400);
  }

  const { data, error } = await context.supabase
    .from("orders")
    .update({ status })
    .eq("id", id)
    .select("*, order_items(*), profiles(full_name, phone)")
    .single();

  if (error) {
    const message = String(error.message || "");
    if (/not enough stock/i.test(message)) {
      return apiError("Not enough stock to reopen this order.", 409);
    }
    console.error("admin order update failed:", message);
    return apiError("Could not update the order status.", 500);
  }

  return Response.json({ order: data });
}
