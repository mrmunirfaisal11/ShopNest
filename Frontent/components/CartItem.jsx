"use client";

import Link from "next/link";
import { useDispatch } from "react-redux";
import {
  decrementItem,
  incrementItem,
  removeItem,
} from "@/lib/features/cart/cartSlice";
import { formatPrice } from "@/lib/format";
import QuantitySelector from "@/components/QuantitySelector";
import { useToast } from "@/components/ToastProvider";

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const { toast } = useToast();

  function handleRemove() {
    dispatch(removeItem(item.id));
    toast(`${item.title} removed from cart.`, "info");
  }

  return (
    <article className="card flex gap-4 p-4 sm:gap-5 sm:p-5">
      <Link
        href={`/products/${item.id}`}
        className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#f1ede5] sm:h-28 sm:w-28"
      >
        {item.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image_url}
            alt={item.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : null}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/products/${item.id}`}
              className="line-clamp-2 text-sm font-bold leading-6 text-[#0b1220] transition hover:text-[#a95527] sm:text-base"
            >
              {item.title}
            </Link>
            <p className="mt-1 text-xs font-semibold text-slate-400">
              {formatPrice(item.price)} each
            </p>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="shrink-0 rounded-full p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
            aria-label={`Remove ${item.title} from cart`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13M10 11v5M14 11v5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          <QuantitySelector
            value={item.quantity}
            max={item.stock}
            compact
            onChange={(quantity) => {
              if (quantity > item.quantity) dispatch(incrementItem(item.id));
              else dispatch(decrementItem(item.id));
            }}
          />
          <p className="text-base font-black text-[#0b1220]">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>
      </div>
    </article>
  );
}
