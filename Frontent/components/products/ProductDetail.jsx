"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { useGetProductByIdQuery, useGetProductsQuery } from "@/lib/services/productApi";
import { addItem } from "@/lib/features/cart/cartSlice";
import { formatDate, formatPrice } from "@/lib/format";
import { prettifyCategory } from "@/lib/data/normalize";
import ProductGallery from "@/components/ProductGallery";
import ProductGrid from "@/components/ProductGrid";
import QuantitySelector from "@/components/QuantitySelector";
import { DetailSkeleton } from "@/components/LoadingSkeleton";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import { useToast } from "@/components/ToastProvider";

function Stars({ rating = 0 }) {
  const rounded = Math.round(Number(rating) || 0);
  return (
    <span className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill={index < rounded ? "#c96f3b" : "#e2ddd3"}
          aria-hidden="true"
        >
          <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9L12 2.5Z" />
        </svg>
      ))}
    </span>
  );
}

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const { toast } = useToast();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const productQuery = useGetProductByIdQuery(id, { skip: !id });
  const product = productQuery.data?.product;

  const [quantity, setQuantity] = useState(1);

  const relatedQuery = useGetProductsQuery(
    { category: product?.category, limit: 5, page: 1 },
    { skip: !product?.category },
  );

  if (productQuery.isLoading) {
    return (
      <div className="container-page py-10">
        <DetailSkeleton />
      </div>
    );
  }

  if (productQuery.isError) {
    const notFound = productQuery.error?.status === 404;
    return (
      <div className="container-page py-16">
        {notFound ? (
          <EmptyState
            title="Product not found"
            description="This product may have been removed or the link is incorrect."
            actionHref="/products"
            actionLabel="Browse all products"
          />
        ) : (
          <ErrorState
            title="Product could not load"
            message={
              productQuery.error?.data?.error ||
              "Please check your connection and try again."
            }
            onRetry={() => productQuery.refetch()}
          />
        )}
      </div>
    );
  }

  if (!product) return null;

  const outOfStock = Number(product.stock) <= 0;
  const maxQuantity = outOfStock ? 1 : Math.max(1, Number(product.stock) || 1);
  const selectedQuantity = Math.min(quantity, maxQuantity);
  const related = (relatedQuery.data?.products || [])
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  function handleAddToCart() {
    if (outOfStock) return;
    dispatch(addItem({ ...product, quantity: selectedQuantity }));
    toast(`${product.title} added to your cart.`, "success");
  }

  function handleBuyNow() {
    if (outOfStock) return;
    dispatch(addItem({ ...product, quantity: selectedQuantity }));
    router.push("/cart");
  }

  const details = [
    ["Brand", product.brand],
    ["SKU", product.sku],
    ["Warranty", product.warranty],
    ["Shipping", product.shipping],
    ["Availability", product.availability],
  ].filter(([, value]) => Boolean(value));

  return (
    <div className="container-page py-8">
      <nav className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-400">
        <Link href="/" className="hover:text-[#a95527]">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-[#a95527]">
          Products
        </Link>
        <span>/</span>
        <Link
          href={`/products?category=${encodeURIComponent(product.category)}`}
          className="capitalize hover:text-[#a95527]"
        >
          {prettifyCategory(product.category)}
        </Link>
        <span>/</span>
        <span className="line-clamp-1 text-slate-600">{product.title}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <ProductGallery
          key={product.id}
          images={product.images}
          title={product.title}
        />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge bg-[#f3eee4] text-[#a95527]">
              {prettifyCategory(product.category)}
            </span>
            {outOfStock ? (
              <span className="badge bg-rose-100 text-rose-700">Sold out</span>
            ) : (
              <span className="badge bg-emerald-100 text-emerald-800">
                In stock
              </span>
            )}
            {product.discount_percentage > 0 ? (
              <span className="badge bg-amber-100 text-amber-800">
                {Math.round(product.discount_percentage)}% off
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#0b1220] sm:text-4xl">
            {product.title}
          </h1>

          {product.rating ? (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <Stars rating={product.rating} />
              <span className="font-bold text-[#0b1220]">
                {Number(product.rating).toFixed(1)}
              </span>
              <span className="text-slate-400">
                ({product.reviews?.length || 0} reviews)
              </span>
            </div>
          ) : null}

          <div className="mt-5 flex flex-wrap items-end gap-3">
            <p className="text-3xl font-black text-[#0b1220]">
              {formatPrice(product.price)}
            </p>
            <p className="pb-1 text-xs font-semibold text-slate-400">
              inclusive of all taxes
            </p>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            {product.description}
          </p>

          <div className="mt-6 rounded-2xl border border-[#e7e1d6] bg-[#fffdf9] p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                  Quantity
                </p>
                <div className="mt-2">
                  <QuantitySelector
                    value={selectedQuantity}
                    max={maxQuantity}
                    onChange={setQuantity}
                  />
                </div>
              </div>
              {!outOfStock && Number(product.stock) <= 5 ? (
                <p className="text-xs font-bold text-amber-700">
                  Only {product.stock} left in stock
                </p>
              ) : null}
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={outOfStock}
                className="btn btn-primary flex-1"
              >
                Add to cart
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={outOfStock}
                className="btn btn-accent flex-1"
              >
                Buy now
              </button>
            </div>
            <p className="mt-3 text-center text-xs font-semibold text-slate-400">
              Cash on delivery available across Pakistan.
            </p>
          </div>

          {details.length > 0 ? (
            <dl className="mt-6 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              {details.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 border-b border-[#eee8dd] py-2"
                >
                  <dt className="font-semibold text-slate-400">{label}</dt>
                  <dd className="text-right font-bold text-[#0b1220]">{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>

      {product.reviews?.length > 0 ? (
        <section className="mt-14">
          <h2 className="text-2xl font-black tracking-tight text-[#0b1220]">
            Customer reviews
          </h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {product.reviews.slice(0, 3).map((review, index) => (
              <article key={index} className="card p-5">
                <div className="flex items-center justify-between gap-2">
                  <Stars rating={review.rating} />
                  {review.date ? (
                    <span className="text-xs text-slate-400">
                      {formatDate(review.date)}
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  “{review.comment}”
                </p>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  {review.reviewer_name}
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-black tracking-tight text-[#0b1220]">
              You may also like
            </h2>
            <Link
              href={`/products?category=${encodeURIComponent(product.category)}`}
              className="text-sm font-bold text-[#a95527] hover:underline"
            >
              More in {prettifyCategory(product.category)} →
            </Link>
          </div>
          <div className="mt-4">
            <ProductGrid products={related} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
