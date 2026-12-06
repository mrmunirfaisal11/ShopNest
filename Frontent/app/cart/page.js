import CartView from "@/components/cart/CartView";

export const metadata = {
  title: "Shopping cart",
  description: "Review the items in your ShopNest cart before checkout.",
};

export default function CartPage() {
  return <CartView />;
}
