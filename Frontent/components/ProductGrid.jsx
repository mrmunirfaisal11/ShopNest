import ProductCard from "@/components/ProductCard";
import EmptyState from "@/components/EmptyState";

export default function ProductGrid({ products = [], loading = false }) {
  if (loading) return null;

  if (!products.length) {
    return (
      <EmptyState
        title="No products found"
        description="Try a different search term, category or remove the filters."
        actionHref="/products"
        actionLabel="View all products"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
