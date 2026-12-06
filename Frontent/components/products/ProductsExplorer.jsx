"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  useGetCategoriesQuery,
  useGetProductsQuery,
} from "@/lib/services/productApi";
import ProductGrid from "@/components/ProductGrid";
import CategoryFilter from "@/components/CategoryFilter";
import SearchBar from "@/components/SearchBar";
import Pagination from "@/components/Pagination";
import { ProductGridSkeleton } from "@/components/LoadingSkeleton";
import ErrorState from "@/components/ErrorState";
import { prettifyCategory } from "@/lib/data/normalize";

const PAGE_SIZE = 12;

const sortOptions = [
  { value: "", label: "Recommended" },
  { value: "newest", label: "Newest first" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "title_asc", label: "Name: A to Z" },
  { value: "title_desc", label: "Name: Z to A" },
];

export default function ProductsExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "";
  const rawPage = Number.parseInt(searchParams.get("page") || "1", 10);
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

  const queryArgs = useMemo(
    () => ({
      page,
      limit: PAGE_SIZE,
      q: q || undefined,
      category: category || undefined,
      sort: sort || undefined,
    }),
    [category, page, q, sort],
  );

  const productsQuery = useGetProductsQuery(queryArgs);
  const categoriesQuery = useGetCategoriesQuery();

  const total = productsQuery.data?.total || 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const categories = categoriesQuery.data?.categories || [];

  function pushParams(changes) {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(changes).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });
    const queryString = next.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  }

  function handleSearch(value) {
    pushParams({ q: value, page: null });
  }

  function handleCategory(value) {
    pushParams({ category: value, page: null });
  }

  function handleSort(event) {
    pushParams({ sort: event.target.value, page: null });
  }

  const activeFilters = [
    q ? { key: "q", label: `Search: “${q}”` } : null,
    category
      ? { key: "category", label: prettifyCategory(category) }
      : null,
    sort
      ? {
          key: "sort",
          label:
            sortOptions.find((option) => option.value === sort)?.label || sort,
        }
      : null,
  ].filter(Boolean);

  return (
    <div className="container-page py-10">
      <div className="max-w-2xl">
        <span className="eyebrow">The ShopNest catalogue</span>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-[#0b1220] sm:text-4xl">
          Shop everything in one place
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Browse beauty, technology, groceries, home and lifestyle products.
          Filter by category, search by name and sort by price.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6">
          <div className="card p-5">
            <h2 className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">
              Search
            </h2>
            <div className="mt-3">
              <SearchBar
                key={q}
                initialValue={q}
                onSearch={handleSearch}
                placeholder="Search products..."
              />
            </div>
          </div>

          <div className="card p-5">
            <h2 className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">
              Categories
            </h2>
            <div className="mt-3 lg:hidden">
              <CategoryFilter
                categories={categories}
                active={category}
                onSelect={handleCategory}
              />
            </div>
            <ul className="mt-3 hidden space-y-1 lg:block">
              <li>
                <button
                  type="button"
                  onClick={() => handleCategory("")}
                  className={`w-full rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
                    !category
                      ? "bg-[#0b1220] text-white"
                      : "text-slate-600 hover:bg-[#f3eee4] hover:text-[#0b1220]"
                  }`}
                >
                  All products
                </button>
              </li>
              {categories.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => handleCategory(item.slug)}
                    className={`w-full rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
                      category === item.slug
                        ? "bg-[#0b1220] text-white"
                        : "text-slate-600 hover:bg-[#f3eee4] hover:text-[#0b1220]"
                    }`}
                  >
                    {item.name || prettifyCategory(item.slug)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section>
          <div className="flex flex-col gap-3 rounded-2xl border border-[#e7e1d6] bg-[#fffdf9] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-500">
              {productsQuery.isLoading ? (
                "Loading products…"
              ) : (
                <>
                  <span className="font-black text-[#0b1220]">{total}</span>{" "}
                  {total === 1 ? "product" : "products"} found
                </>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {activeFilters.length > 0 ? (
                <button
                  type="button"
                  onClick={() => router.push(pathname, { scroll: false })}
                  className="rounded-full border border-[#ddd7cb] px-3 py-1.5 text-xs font-bold text-slate-500 transition hover:border-rose-300 hover:text-rose-600"
                >
                  Clear filters
                </button>
              ) : null}
              <label className="flex items-center gap-2 text-xs font-bold text-slate-500">
                Sort
                <select
                  value={sort}
                  onChange={handleSort}
                  className="rounded-full border border-[#ddd7cb] bg-white px-3 py-2 text-xs font-bold text-[#0b1220] outline-none focus:border-[#c96f3b]"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {activeFilters.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {activeFilters.map((filter) => (
                <span
                  key={filter.key}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f3eee4] px-3 py-1.5 text-xs font-bold text-[#7a4a2a]"
                >
                  {filter.label}
                  <button
                    type="button"
                    onClick={() =>
                      pushParams({ [filter.key]: null, page: null })
                    }
                    className="text-[#a95527] hover:text-[#5c2f16]"
                    aria-label={`Remove ${filter.label} filter`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-5">
            {productsQuery.isLoading ? (
              <ProductGridSkeleton count={8} />
            ) : productsQuery.isError ? (
              <ErrorState
                title="Products could not load"
                message={
                  productsQuery.error?.data?.error ||
                  "Please check your connection and try again."
                }
                onRetry={() => productsQuery.refetch()}
              />
            ) : (
              <ProductGrid products={productsQuery.data?.products || []} />
            )}
          </div>

          {!productsQuery.isLoading && !productsQuery.isError ? (
            <div className="mt-8">
              <Pagination
                page={Math.min(page, totalPages)}
                totalPages={totalPages}
                onChange={(nextPage) =>
                  pushParams({ page: nextPage > 1 ? nextPage : null })
                }
              />
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
