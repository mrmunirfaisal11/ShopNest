"use client";

import Link from "next/link";
import { useGetCategoriesQuery, useGetProductsQuery } from "@/lib/services/productApi";
import ProductGrid from "@/components/ProductGrid";
import { ProductGridSkeleton } from "@/components/LoadingSkeleton";
import ErrorState from "@/components/ErrorState";
import { prettifyCategory } from "@/lib/data/normalize";
import { formatPrice } from "@/lib/format";

const gradients = [
  "from-[#f3d9c6] to-[#e7b28d]",
  "from-[#d9e4ea] to-[#aec4d2]",
  "from-[#eadfd0] to-[#d3bfa4]",
  "from-[#e6d7e4] to-[#c9adc6]",
  "from-[#dfe7d5] to-[#b8c9a6]",
  "from-[#f0e0cf] to-[#dcc0a1]",
];

const benefits = [
  {
    title: "Cash on delivery",
    description: "Pay when your parcel arrives at your doorstep.",
    icon: "M3 7h18v10H3zM3 10h18",
  },
  {
    title: "Nationwide shipping",
    description: "Delivering to every city across Pakistan.",
    icon: "M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18",
  },
  {
    title: "Secure checkout",
    description: "Your account and orders are protected by Supabase.",
    icon: "M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3Z",
  },
  {
    title: "Carefully curated",
    description: "Everyday products selected for quality and value.",
    icon: "M5 13l4 4L19 7",
  },
];

export default function HomeContent() {
  const featured = useGetProductsQuery({ limit: 8, page: 1 });
  const categories = useGetCategoriesQuery();
  const heroProduct = featured.data?.products?.[0];
  const topCategories = (categories.data?.categories || []).slice(0, 6);

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden bg-[#0b1220] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(circle at 15% 20%, rgba(201,111,59,0.35), transparent 45%), radial-gradient(circle at 85% 0%, rgba(120,160,190,0.28), transparent 40%)",
          }}
        />
        <div className="container-page relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#f0c6a8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c96f3b]" />
              New season essentials
            </span>
            <h1 className="mt-6 max-w-xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Everyday things,
              <span className="block text-[#e7a071]">thoughtfully selected.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
              ShopNest brings you beauty, tech, home and lifestyle products at
              honest PKR prices. Order today, pay cash on delivery, and enjoy
              nationwide shipping.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/products" className="btn btn-accent">
                Shop the collection
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href="/products?sort=newest"
                className="btn border-white/20 bg-white/5 text-white hover:bg-white/10"
              >
                See new arrivals
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Products
                </dt>
                <dd className="mt-1 text-2xl font-black">100+</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Delivery
                </dt>
                <dd className="mt-1 text-2xl font-black">3-7 days</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Payment
                </dt>
                <dd className="mt-1 text-2xl font-black">COD</dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md animate-fade-up lg:max-w-none">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-2xl shadow-black/40">
              <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#f1ede5]">
                {heroProduct?.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={heroProduct.image_url}
                    alt={heroProduct.title || "Featured product"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#f3d9c6] to-[#e7b28d]">
                    <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#7a4524]">
                      ShopNest
                    </span>
                  </div>
                )}
              </div>
              {heroProduct ? (
                <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-4 text-[#0b1220] shadow-lg backdrop-blur">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#a95527]">
                    Featured
                  </p>
                  <p className="mt-1 line-clamp-1 text-sm font-bold">
                    {heroProduct.title}
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-lg font-black">
                      {formatPrice(heroProduct.price)}
                    </span>
                    <Link
                      href={`/products/${heroProduct.id}`}
                      className="text-xs font-bold text-[#a95527] hover:underline"
                    >
                      View product →
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
            <div className="absolute -left-4 top-8 hidden rounded-2xl bg-white p-3 text-[#0b1220] shadow-xl sm:block">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Cash on delivery
              </p>
              <p className="mt-1 text-sm font-bold">Pay at your door</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page -mt-8 relative z-10">
        <div className="grid gap-3 rounded-3xl border border-[#e7e1d6] bg-[#fffdf9] p-3 shadow-xl shadow-slate-900/5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-3 rounded-2xl p-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f6efe5] text-[#a95527]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d={benefit.icon}
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <h3 className="text-sm font-black text-[#0b1220]">{benefit.title}</h3>
                <p className="mt-0.5 text-xs leading-5 text-slate-500">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Browse by category</span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0b1220] sm:text-4xl">
              Find your everyday favourites
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold text-[#a95527] hover:underline"
          >
            All categories →
          </Link>
        </div>

        {categories.isLoading ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="skeleton h-24 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {topCategories.map((category, index) => (
              <Link
                key={category.slug}
                href={`/products?category=${encodeURIComponent(category.slug)}`}
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${
                  gradients[index % gradients.length]
                } p-5 transition hover:-translate-y-0.5 hover:shadow-lg`}
              >
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#5c2f16]/70">
                  Category
                </p>
                <p className="mt-2 text-lg font-black capitalize text-[#2a1709]">
                  {category.name || prettifyCategory(category.slug)}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#5c2f16]">
                  Shop now
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/25 blur-2xl transition group-hover:scale-125" />
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="container-page mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Featured products</span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0b1220] sm:text-4xl">
              Picked for you
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold text-[#a95527] hover:underline"
          >
            View all products →
          </Link>
        </div>

        <div className="mt-6">
          {featured.isLoading ? (
            <ProductGridSkeleton count={8} />
          ) : featured.isError ? (
            <ErrorState
              title="The catalogue could not load"
              message="Please check your connection and try again."
              onRetry={() => featured.refetch()}
            />
          ) : (
            <ProductGrid products={featured.data?.products || []} />
          )}
        </div>
      </section>

      <section className="container-page mt-16">
        <div className="relative overflow-hidden rounded-3xl bg-[#0b1220] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(circle at 20% 20%, rgba(201,111,59,0.4), transparent 45%), radial-gradient(circle at 80% 80%, rgba(120,160,190,0.3), transparent 45%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="badge bg-white/10 text-[#f0c6a8]">Shop with confidence</span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              Your next favourite thing is one click away.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-300">
              Create an account to track orders, save your delivery details and
              check out faster next time.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href="/signup" className="btn btn-accent">
                Create an account
              </Link>
              <Link
                href="/products"
                className="btn border-white/20 bg-white/5 text-white hover:bg-white/10"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
