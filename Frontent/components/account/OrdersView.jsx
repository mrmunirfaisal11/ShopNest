"use client";

import Link from "next/link";
import { useGetMyOrdersQuery } from "@/lib/services/orderApi";
import { formatDate, formatPrice } from "@/lib/format";
import StatusBadge from "@/components/StatusBadge";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import { ListSkeleton } from "@/components/LoadingSkeleton";

export default function OrdersView() {
  const ordersQuery = useGetMyOrdersQuery();

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="eyebrow">Purchase history</span>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-[#0b1220] sm:text-4xl">
            My orders
          </h1>
        </div>
        <Link href="/account" className="text-sm font-bold text-[#a95527] hover:underline">
          ← Back to account
        </Link>
      </div>

      <div className="mt-8">
        {ordersQuery.isLoading ? (
          <ListSkeleton rows={4} />
        ) : ordersQuery.isError ? (
          <ErrorState
            title="Orders could not load"
            message={
              ordersQuery.error?.data?.error ||
              "Please try again in a moment."
            }
            onRetry={() => ordersQuery.refetch()}
          />
        ) : (ordersQuery.data?.orders || []).length === 0 ? (
          <EmptyState
            icon="box"
            title="No orders yet"
            description="When you place your first order it will appear here with its delivery status."
            actionHref="/products"
            actionLabel="Start shopping"
          />
        ) : (
          <div className="space-y-4">
            {ordersQuery.data.orders.map((order) => {
              const items = order.order_items || [];
              const address = order.shipping_address || {};
              return (
                <article key={order.id} className="card overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee8dd] bg-[#fbf8f2] px-5 py-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                        Order
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-bold text-[#0b1220]">
                        #{String(order.id).slice(0, 8).toUpperCase()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                        Placed
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#0b1220]">
                        {formatDate(order.created_at)}
                      </p>
                    </div>
                    <StatusBadge status={order.status} />
                    <p className="text-base font-black text-[#0b1220]">
                      {formatPrice(order.total)}
                    </p>
                  </div>

                  <div className="grid gap-5 p-5 md:grid-cols-[1fr_240px]">
                    <ul className="space-y-3">
                      {items.map((item) => (
                        <li key={item.id} className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3eee4] text-xs font-black text-[#a95527]">
                            {item.quantity}×
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-1 text-sm font-bold text-[#0b1220]">
                              {item.product_id ? (
                                <Link
                                  href={`/products/${item.product_id}`}
                                  className="hover:text-[#a95527]"
                                >
                                  {item.title}
                                </Link>
                              ) : (
                                item.title
                              )}
                            </p>
                            <p className="text-xs font-semibold text-slate-400">
                              {formatPrice(item.unit_price)} each
                            </p>
                          </div>
                          <p className="text-sm font-black text-[#0b1220]">
                            {formatPrice(item.line_total)}
                          </p>
                        </li>
                      ))}
                    </ul>

                    <div className="rounded-2xl bg-[#fbf8f2] p-4 text-xs leading-6 text-slate-500">
                      <p className="font-black uppercase tracking-[0.16em] text-slate-400">
                        Delivery
                      </p>
                      <p className="mt-1 font-bold text-[#0b1220]">
                        {address.full_name}
                      </p>
                      <p>{address.phone}</p>
                      <p>
                        {address.address}
                        {address.city ? `, ${address.city}` : ""}
                      </p>
                      {address.postal_code ? <p>{address.postal_code}</p> : null}
                      <p className="mt-2 font-semibold text-[#a95527]">
                        Cash on delivery
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
