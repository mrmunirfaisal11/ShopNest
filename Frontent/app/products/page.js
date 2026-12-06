import { Suspense } from "react";
import ProductsExplorer from "@/components/products/ProductsExplorer";
import { ProductGridSkeleton } from "@/components/LoadingSkeleton";

export const metadata = {
  title: "Shop all products",
  description:
    "Browse the full ShopNest catalogue. Filter by category, search products and sort by price.",
};

function ProductsFallback() {
  return (
    <div className="container-page py-10">
      <div className="skeleton h-4 w-32 rounded-full" />
      <div className="skeleton mt-3 h-10 w-80 max-w-full rounded-full" />
      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="space-y-4">
          <div className="skeleton h-40 rounded-2xl" />
          <div className="skeleton h-64 rounded-2xl" />
        </div>
        <div>
          <div className="skeleton h-14 rounded-2xl" />
          <div className="mt-5">
            <ProductGridSkeleton count={8} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsFallback />}>
      <ProductsExplorer />
    </Suspense>
  );
}
