import { apiError } from "@/lib/api-utils";
import { getAdminContext } from "@/lib/auth";

export async function GET() {
  const context = await getAdminContext();
  if (context.error) return apiError(context.error, context.status);

  const [productsResult, ordersResult, pendingResult, revenueResult, recentResult] =
    await Promise.all([
      context.supabase
        .from("products")
        .select("*", { count: "exact", head: true }),
      context.supabase.from("orders").select("*", { count: "exact", head: true }),
      context.supabase
        .from("orders")
        .select("*", { count: "exact", head: true })
        .eq("status", "pending"),
      context.supabase
        .from("orders")
        .select("total")
        .neq("status", "cancelled"),
      context.supabase
        .from("orders")
        .select("*, order_items(*), profiles(full_name, phone)")
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

  if (productsResult.error || ordersResult.error || pendingResult.error) {
    return apiError("Could not load dashboard statistics.", 500);
  }

  const revenue = (revenueResult.data || []).reduce(
    (total, order) => total + Number(order.total || 0),
    0,
  );

  return Response.json({
    stats: {
      products: productsResult.count ?? 0,
      orders: ordersResult.count ?? 0,
      pendingOrders: pendingResult.count ?? 0,
      revenue,
    },
    recentOrders: recentResult.data || [],
  });
}
