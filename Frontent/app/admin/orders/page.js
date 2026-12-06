import RequireAuth from "@/components/RequireAuth";
import AdminOrders from "@/components/admin/AdminOrders";

export const metadata = {
  title: "Admin · Orders",
  description: "Review ShopNest orders and update their delivery status.",
};

export default function AdminOrdersPage() {
  return (
    <RequireAuth adminOnly>
      <AdminOrders />
    </RequireAuth>
  );
}
