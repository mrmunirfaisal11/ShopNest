"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/hooks/useAuth";
import { formatDate } from "@/lib/format";
import { useToast } from "@/components/ToastProvider";

function initials(name, email) {
  const source = (name || email || "S").trim();
  return source.slice(0, 1).toUpperCase();
}

function ProfileForm({ profile, refreshProfile }) {
  const { toast } = useToast();
  const [form, setForm] = useState({
    full_name: profile?.full_name || "",
    phone: profile?.phone || "",
    address: profile?.address || "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.error || "Could not save your profile.");
      }
      await refreshProfile();
      toast("Profile updated.", "success");
    } catch (saveError) {
      setError(saveError.message);
      toast(saveError.message, "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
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
            placeholder="Your full name"
            autoComplete="name"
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
          />
        </div>
        <div>
          <span className="label">Email</span>
          <input
            value={profile?.email || ""}
            readOnly
            className="input cursor-not-allowed bg-[#f5f1e9] text-slate-500"
            placeholder="Managed by Supabase Auth"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="address" className="label">
            Default delivery address
          </label>
          <textarea
            id="address"
            name="address"
            value={form.address}
            onChange={updateField}
            className="input min-h-24"
            placeholder="House / street / area / city"
            autoComplete="street-address"
          />
        </div>
      </div>

      {error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
          {error}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={saving} className="btn btn-primary">
          {saving ? "Saving…" : "Save changes"}
        </button>
        <Link href="/account/orders" className="btn btn-outline">
          View my orders
        </Link>
      </div>
    </form>
  );
}

export default function AccountView() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, profile, isAdmin, loading, profileLoading, refreshProfile, supabase } =
    useAuth();

  async function handleLogout() {
    if (!supabase) return;
    await supabase.auth.signOut();
    toast("You have been signed out.", "info");
    router.push("/");
    router.refresh();
  }

  if (loading || profileLoading) {
    return (
      <div className="container-page py-10">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="skeleton h-80 rounded-3xl" />
          <div className="skeleton h-96 rounded-3xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">My account</span>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-[#0b1220] sm:text-4xl">
            Account settings
          </h1>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-full border border-[#ddd7cb] bg-white px-4 py-2 text-xs font-bold text-slate-500 transition hover:border-rose-300 hover:text-rose-600"
        >
          Sign out
        </button>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-4">
          <div className="card p-6">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0b1220] text-xl font-black text-white">
                {initials(profile?.full_name, user?.email)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-black text-[#0b1220]">
                  {profile?.full_name || "ShopNest customer"}
                </p>
                <p className="truncate text-xs font-semibold text-slate-400">
                  {user?.email}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span
                className={`badge ${
                  isAdmin
                    ? "bg-[#0b1220] text-white"
                    : "bg-[#f3eee4] text-[#a95527]"
                }`}
              >
                {isAdmin ? "Admin" : "Customer"}
              </span>
              {user?.created_at ? (
                <span className="badge bg-emerald-50 text-emerald-700">
                  Joined {formatDate(user.created_at)}
                </span>
              ) : null}
            </div>

            <nav className="mt-5 space-y-1 border-t border-[#eee8dd] pt-4">
              <Link
                href="/account/orders"
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-[#f3eee4] hover:text-[#0b1220]"
              >
                My orders
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/cart"
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-[#f3eee4] hover:text-[#0b1220]"
              >
                Shopping cart
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/products"
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-[#f3eee4] hover:text-[#0b1220]"
              >
                Continue shopping
                <span aria-hidden="true">→</span>
              </Link>
              {isAdmin ? (
                <Link
                  href="/admin"
                  className="flex items-center justify-between rounded-xl bg-[#0b1220] px-3 py-2.5 text-sm font-bold text-white transition hover:bg-[#172033]"
                >
                  Admin dashboard
                  <span aria-hidden="true">→</span>
                </Link>
              ) : null}
            </nav>
          </div>

          <div className="card p-5 text-xs leading-6 text-slate-500">
            <p className="font-black uppercase tracking-[0.16em] text-slate-400">
              Delivery details
            </p>
            <p className="mt-2">
              The name, phone and address saved here are used to pre-fill your
              checkout form. You can still change them for each order.
            </p>
          </div>
        </aside>

        <section className="card p-5 sm:p-7">
          <h2 className="text-lg font-black text-[#0b1220]">
            Personal information
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Keep your contact details up to date for smooth deliveries.
          </p>

          <div className="mt-6">
            <ProfileForm
              key={profile?.id || "no-profile"}
              profile={{ ...profile, email: user?.email }}
              refreshProfile={refreshProfile}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
