"use client";

import Link from "next/link";
import { useDispatch } from "react-redux";
import { addItem } from "@/lib/features/cart/cartSlice";
import { formatPrice } from "@/lib/format";
import { useToast } from "@/components/ToastProvider";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const outOfStock = Number(product.stock) <= 0;

  function handleAddToCart(event) {
    event.preventDefault();
    event.stopPropagation();
    if (outOfStock) return;
    dispatch(addItem(product));
    toast(`${product.title} added to your cart.`, "success");
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#e7e1d6] bg-[#fffdf9] shadow-[0_18px_50px_-42px_rgba(15,23,42,0.55)] transition duration-300 hover:-translate-y-1 hover:border-[#d8cabb] hover:shadow-[0_24px_60px_-36px_rgba(15,23,42,0.35)]">
      <Link
        href={`/products/${product.id}`}
        className="relative block aspect-[4/5] overflow-hidden bg-[#f1ede5]"
      >
        {product.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image_url}
            alt={product.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No image
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {outOfStock ? (
            <span className="badge bg-rose-100 text-rose-700">Sold out</span>
          ) : null}
          {product.stock > 0 && product.stock <= 5 ? (
            <span className="badge bg-amber-100 text-amber-800">
              Only {product.stock} left
            </span>
          ) : null}
        </div>
        {product.rating ? (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-800 shadow-sm backdrop-blur">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#c96f3b">
              <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9L12 2.5Z" />
            </svg>
            {Number(product.rating).toFixed(1)}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[#a95527]">
          {product.category}
        </p>
        <Link href={`/products/${product.id}`} className="mt-1.5">
          <h3 className="line-clamp-2 min-h-12 text-base font-bold leading-6 text-[#0b1220] transition group-hover:text-[#a95527]">
            {product.title}
          </h3>
        </Link>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Price
            </p>
            <p className="text-lg font-black text-[#0b1220]">
              {formatPrice(product.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={outOfStock}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0b1220] text-white transition hover:bg-[#c96f3b] disabled:cursor-not-allowed disabled:bg-slate-300"
            aria-label={`Add ${product.title} to cart`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
