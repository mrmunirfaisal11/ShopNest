import RequireAuth from "@/components/RequireAuth";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata = {
  title: "Admin dashboard",
  description: "Manage the ShopNest catalogue, orders and revenue.",
};

export default function AdminPage() {
  return (
    <RequireAuth adminOnly>
      <AdminDashboard />
    </RequireAuth>
  );
}
