import { apiError } from "@/lib/api-utils";
import { getAdminContext } from "@/lib/auth";

export async function GET() {
  const context = await getAdminContext();
  if (context.error) return apiError(context.error, context.status);

  const { data, error } = await context.supabase
    .from("orders")
    .select("*, order_items(*), profiles(full_name, phone)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("admin orders fetch failed:", error.message);
    return apiError("Could not load orders.", 500);
  }

  return Response.json({ orders: data || [] });
}
