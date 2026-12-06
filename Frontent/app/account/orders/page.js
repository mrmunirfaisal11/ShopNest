import RequireAuth from "@/components/RequireAuth";
import OrdersView from "@/components/account/OrdersView";

export const metadata = {
  title: "My orders",
  description: "Track your ShopNest orders and delivery status.",
};

export default function AccountOrdersPage() {
  return (
    <RequireAuth>
      <OrdersView />
    </RequireAuth>
  );
}
