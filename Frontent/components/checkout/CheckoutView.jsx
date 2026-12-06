"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  selectCartItems,
  selectCartSubtotal,
} from "@/lib/features/cart/cartSlice";
import { useGetConfigQuery } from "@/lib/services/productApi";
import { useCreateOrderMutation } from "@/lib/services/orderApi";
import { useAuth } from "@/lib/hooks/useAuth";
import { formatPrice } from "@/lib/format";
import EmptyState from "@/components/EmptyState";
import SetupNotice from "@/components/SetupNotice";
import OrderSummary from "@/components/cart/OrderSummary";
import { useToast } from "@/components/ToastProvider";

function CheckoutForm({ profile, items, subtotal }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { toast } = useToast();
  const [createOrder, createOrderState] = useCreateOrderMutation();
  const [form, setForm] = useState({
    full_name: profile?.full_name || "",
    phone: profile?.phone || "",
    address: profile?.address || "",
    city: "",
    postal_code: "",
    notes: "",
  });
  const [fieldError, setFieldError] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFieldError("");

    if (!form.full_name.trim() || !form.address.trim() || !form.city.trim()) {
      setFieldError("Please fill in your name, address and city.");
      return;
    }

    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      setFieldError("Please enter a valid phone number with area code.");
      return;
    }

    try {
      await createOrder({
        items: items.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
        shippingAddress: {
          full_name: form.full_name.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          postal_code: form.postal_code.trim(),
          notes: form.notes.trim(),
        },
      }).unwrap();

      dispatch(clearCart());
      toast("Your order has been placed. We will contact you soon.", "success");
      router.push("/account/orders");
    } catch (error) {
      const message =
        error?.data?.error ||
        "We could not place your order. Please check your details and try again.";
      setFieldError(message);
      toast(message, "error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]"
    >
      <div className="space-y-5">
        <section className="card p-5 sm:p-6">
          <h2 className="text-lg font-black text-[#0b1220]">
            Delivery details
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="full_name" className="label">
                Full name
              </label>
              <input
                id="full_name"
                name="full_name"
                value={form.full_name}
                onChange={updateField}
                className="input"
                placeholder="e.g. Ali Khan"
                autoComplete="name"
                required
              />
            </div>
            <div>
              <label htmlFor="phone" className="label">
                Phone number
              </label>
              <input
                id="phone"
                name="phone"
                value={form.phone}
                onChange={updateField}
                className="input"
                placeholder="0300 1234567"
                autoComplete="tel"
                inputMode="tel"
                required
              />
            </div>
            <div>
              <label htmlFor="city" className="label">
                City
              </label>
              <input
                id="city"
                name="city"
                value={form.city}
                onChange={updateField}
                className="input"
                placeholder="e.g. Lahore"
                autoComplete="address-level2"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="address" className="label">
                Full address
              </label>
              <textarea
                id="address"
                name="address"
                value={form.address}
                onChange={updateField}
                className="input min-h-24"
                placeholder="House / street / area"
                autoComplete="street-address"
                required
              />
            </div>
            <div>
              <label htmlFor="postal_code" className="label">
                Postal code (optional)
              </label>
              <input
                id="postal_code"
                name="postal_code"
                value={form.postal_code}
                onChange={updateField}
                className="input"
                placeholder="54000"
                autoComplete="postal-code"
              />
            </div>
            <div>
              <label htmlFor="notes" className="label">
                Delivery notes (optional)
              </label>
              <input
                id="notes"
                name="notes"
                value={form.notes}
                onChange={updateField}
                className="input"
                placeholder="Landmark, preferred time…"
              />
            </div>
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="text-lg font-black text-[#0b1220]">Payment</h2>
          <div className="mt-3 flex items-start gap-3 rounded-2xl border-2 border-[#c96f3b] bg-[#fdf3ec] p-4">
            <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#c96f3b]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#c96f3b]" />
            </span>
            <div>
              <p className="text-sm font-black text-[#0b1220]">
                Cash on delivery
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Pay the rider in cash when your order is delivered. No online
                payment is collected.
              </p>
            </div>
          </div>
        </section>

        {fieldError ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
            {fieldError}
          </div>
        ) : null}
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <OrderSummary items={items} subtotal={subtotal}>
          <button
            type="submit"
            disabled={createOrderState.isLoading}
            className="btn btn-accent w-full"
          >
            {createOrderState.isLoading
              ? "Placing order…"
              : `Place order · ${formatPrice(subtotal)}`}
          </button>
          <Link
            href="/cart"
            className="mt-3 block text-center text-xs font-bold text-[#a95527] hover:underline"
          >
            Back to cart
          </Link>
          <p className="mt-3 text-center text-[11px] leading-5 text-slate-400">
            By placing an order you agree to our delivery and return policy.
            Prices are validated again on the server.
          </p>
        </OrderSummary>
      </div>
    </form>
  );
}

export default function CheckoutView() {
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const configQuery = useGetConfigQuery();
  const { profile, loading, profileLoading } = useAuth();

  if (items.length === 0) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon="cart"
          title="Your cart is empty"
          description="Add a few products to your cart before checking out."
          actionHref="/products"
          actionLabel="Browse products"
        />
      </div>
    );
  }

  if (configQuery.isLoading) {
    return (
      <div className="container-page py-10">
        <div className="skeleton mx-auto h-72 max-w-2xl rounded-3xl" />
      </div>
    );
  }

  if (configQuery.data?.provider !== "supabase") {
    return (
      <div className="container-page py-16">
        <div className="card mx-auto max-w-2xl p-6 sm:p-8">
          <span className="badge bg-amber-100 text-amber-800">Demo mode</span>
          <h1 className="mt-4 text-2xl font-black text-[#0b1220]">
            Checkout needs the Supabase catalogue
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            The storefront is currently showing the free DummyJSON demo
            catalogue. Real orders are stored in Supabase, so checkout is
            disabled in demo mode. This avoids showing a fake payment success.
          </p>
          <ol className="mt-4 space-y-2 text-sm text-slate-600">
            <li>1. Create a Supabase project and run the SQL in the supabase folder.</li>
            <li>2. Add your public keys to .env.local.</li>
            <li>3. Set DATA_PROVIDER=supabase and restart the dev server.</li>
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/products" className="btn btn-primary">
              Back to products
            </Link>
            <Link href="/cart" className="btn btn-outline">
              Review cart
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!configQuery.data?.supabaseConfigured) {
    return (
      <div className="container-page py-16">
        <SetupNotice title="Supabase keys are missing" />
      </div>
    );
  }

  if (loading || profileLoading) {
    return (
      <div className="container-page py-10">
        <div className="skeleton h-10 w-64 rounded-full" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="skeleton h-96 rounded-3xl" />
          <div className="skeleton h-80 rounded-3xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <div className="max-w-2xl">
        <span className="eyebrow">Almost there</span>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-[#0b1220] sm:text-4xl">
          Checkout
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Enter your delivery details. You will pay cash when the parcel
          arrives.
        </p>
      </div>

      <CheckoutForm
        key={profile?.id || "checkout"}
        profile={profile}
        items={items}
        subtotal={subtotal}
      />
    </div>
  );
}
