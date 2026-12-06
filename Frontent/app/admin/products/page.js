import RequireAuth from "@/components/RequireAuth";
import AdminProducts from "@/components/admin/AdminProducts";

export const metadata = {
  title: "Admin · Products",
  description: "Add, edit and publish ShopNest products.",
};

export default function AdminProductsPage() {
  return (
    <RequireAuth adminOnly>
      <AdminProducts />
    </RequireAuth>
  );
}
