import { Suspense } from "react";
import ProductDetail from "@/components/products/ProductDetail";
import { DetailSkeleton } from "@/components/LoadingSkeleton";

export const metadata = {
  title: "Product details",
  description:
    "View product details, photos, price in PKR and add items to your ShopNest cart.",
};

export default function ProductDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-10">
          <DetailSkeleton />
        </div>
      }
    >
      <ProductDetail />
    </Suspense>
  );
}
