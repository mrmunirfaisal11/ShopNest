"use client";

import Link from "next/link";
import { useGetAdminStatsQuery } from "@/lib/services/orderApi";
import { formatDate, formatPrice } from "@/lib/format";
import StatusBadge from "@/components/StatusBadge";
import ErrorState from "@/components/ErrorState";
import AdminShell from "./AdminShell";

const statCards = [
  { key: "products", label: "Products", tone: "bg-[#f3eee4] text-[#a95527]" },
  { key: "orders", label: "Total orders", tone: "bg-sky-50 text-sky-700" },
  {
    key: "pendingOrders",
    label: "Pending orders",
    tone: "bg-amber-50 text-amber-700",
  },
  { key: "revenue", label: "Revenue", tone: "bg-emerald-50 text-emerald-700", money: true },
];

export default function AdminDashboard() {
  const statsQuery = useGetAdminStatsQuery();

  return (
    <AdminShell
      title="Store overview"
      subtitle="A quick snapshot of your catalogue, orders and revenue."
      actions={
        <>
          <Link href="/admin/products" className="btn btn-outline">
            Manage products
          </Link>
          <Link href="/admin/orders" className="btn btn-primary">
            Manage orders
          </Link>
        </>
      }
    >
      {statsQuery.isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="skeleton h-28 rounded-3xl" />
          ))}
        </div>
      ) : statsQuery.isError ? (
        <ErrorState
          title="Dashboard could not load"
          message={
            statsQuery.error?.data?.error ||
            "Please make sure your Supabase schema is installed."
          }
          onRetry={() => statsQuery.refetch()}
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statCards.map((card) => (
              <div key={card.key} className="card p-5">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] ${card.tone}`}
                >
                  {card.label}
                </span>
                <p className="mt-4 text-3xl font-black tracking-tight text-[#0b1220]">
                  {card.money
                    ? formatPrice(statsQuery.data?.stats?.[card.key] || 0)
                    : statsQuery.data?.stats?.[card.key] ?? 0}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {card.key === "revenue"
                    ? "Excludes cancelled orders"
                    : "Across the whole store"}
                </p>
              </div>
            ))}
          </div>

          <div className="card mt-6 overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-[#eee8dd] px-5 py-4">
              <div>
                <h2 className="text-base font-black text-[#0b1220]">
                  Recent orders
                </h2>
                <p className="text-xs text-slate-400">
                  The five most recent orders in your store.
                </p>
              </div>
              <Link
                href="/admin/orders"
                className="text-xs font-bold text-[#a95527] hover:underline"
              >
                View all →
              </Link>
            </div>

            {(statsQuery.data?.recentOrders || []).length === 0 ? (
              <p className="px-5 py-10 text-center text-sm text-slate-400">
                No orders yet.
              </p>
            ) : (
              <ul className="divide-y divide-[#f0ebe2]">
                {statsQuery.data.recentOrders.map((order) => (
                  <li
                    key={order.id}
                    className="flex flex-wrap items-center gap-3 px-5 py-3.5"
                  >
                    <span className="font-mono text-xs font-bold text-slate-500">
                      #{String(order.id).slice(0, 8).toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-bold text-[#0b1220]">
                      {order.profiles?.full_name ||
                        order.shipping_address?.full_name ||
                        "Customer"}
                    </span>
                    <span className="text-xs text-slate-400">
                      {formatDate(order.created_at)}
                    </span>
                    <StatusBadge status={order.status} />
                    <span className="w-24 text-right text-sm font-black text-[#0b1220]">
                      {formatPrice(order.total)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </AdminShell>
  );
}
