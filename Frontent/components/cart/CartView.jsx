"use client";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  selectCartItems,
  selectCartSubtotal,
} from "@/lib/features/cart/cartSlice";
import CartItem from "@/components/CartItem";
import EmptyState from "@/components/EmptyState";
import OrderSummary from "@/components/cart/OrderSummary";
import { useToast } from "@/components/ToastProvider";

export default function CartView() {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);

  if (items.length === 0) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon="cart"
          title="Your cart is empty"
          description="Browse the catalogue and add a few favourites to get started."
          actionHref="/products"
          actionLabel="Start shopping"
        />
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="eyebrow">Your bag</span>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-[#0b1220] sm:text-4xl">
            Shopping cart
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            dispatch(clearCart());
            toast("Your cart has been cleared.", "info");
          }}
          className="text-xs font-bold text-slate-400 transition hover:text-rose-600"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <OrderSummary items={items} subtotal={subtotal}>
            <Link href="/checkout" className="btn btn-primary w-full">
              Proceed to checkout
            </Link>
            <Link
              href="/products"
              className="mt-3 block text-center text-xs font-bold text-[#a95527] hover:underline"
            >
              Continue shopping
            </Link>
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}
