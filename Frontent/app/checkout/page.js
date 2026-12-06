import RequireAuth from "@/components/RequireAuth";
import CheckoutView from "@/components/checkout/CheckoutView";

export const metadata = {
  title: "Checkout",
  description:
    "Complete your ShopNest order with cash on delivery and nationwide shipping.",
};

export default function CheckoutPage() {
  return (
    <RequireAuth>
      <CheckoutView />
    </RequireAuth>
  );
}
