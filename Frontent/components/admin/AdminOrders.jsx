"use client";

import { useState } from "react";
import { useGetAdminOrdersQuery, useUpdateOrderStatusMutation } from "@/lib/services/orderApi";
import { ORDER_STATUSES, statusLabel } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/format";
import StatusBadge from "@/components/StatusBadge";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import { ListSkeleton } from "@/components/LoadingSkeleton";
import { useToast } from "@/components/ToastProvider";
import AdminShell from "./AdminShell";

export default function AdminOrders() {
  const { toast } = useToast();
  const ordersQuery = useGetAdminOrdersQuery();
  const [updateStatus, updateState] = useUpdateOrderStatusMutation();
  const [filter, setFilter] = useState("all");

  const orders = ordersQuery.data?.orders || [];

  const filtered =
    filter === "all"
      ? orders
      : orders.filter((order) => order.status === filter);

  async function handleStatusChange(order, status) {
    if (status === order.status) return;
    try {
      await updateStatus({ id: order.id, status }).unwrap();
      toast(`Order marked as ${statusLabel(status || "")}.`, "success");
    } catch (error) {
      toast(error?.data?.error || "Could not update the order.", "error");
    }
  }

  return (
    <AdminShell
      title="Orders"
      subtitle="Review incoming orders, check delivery details and update their status."
    >
      <div className="flex flex-wrap gap-2">
        {["all", ...ORDER_STATUSES].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`rounded-full border px-3 py-1.5 text-xs font-bold capitalize transition ${
              filter === value
                ? "border-[#0b1220] bg-[#0b1220] text-white"
                : "border-[#ddd7cb] bg-white text-slate-500 hover:border-[#0b1220] hover:text-[#0b1220]"
            }`}
          >
            {value === "all" ? "All orders" : statusLabel(value)}
            {value !== "all" ? (
              <span className="ml-1.5 text-[10px] opacity-70">
                {orders.filter((order) => order.status === value).length}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {ordersQuery.isLoading ? (
          <ListSkeleton rows={5} />
        ) : ordersQuery.isError ? (
          <ErrorState
            title="Orders could not load"
            message={ordersQuery.error?.data?.error || "Please try again."}
            onRetry={() => ordersQuery.refetch()}
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No orders in this view"
            description="New customer orders will appear here as soon as they are placed."
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => {
              const items = order.order_items || [];
              const address = order.shipping_address || {};
              const customer =
                order.profiles?.full_name ||
                address.full_name ||
                "Customer";
              const phone = order.profiles?.phone || address.phone || "—";

              return (
                <article key={order.id} className="card overflow-hidden">
                  <div className="flex flex-wrap items-center gap-3 border-b border-[#eee8dd] bg-[#fbf8f2] px-5 py-3.5">
                    <span className="font-mono text-xs font-bold text-slate-500">
                      #{String(order.id).slice(0, 8).toUpperCase()}
                    </span>
                    <span className="text-xs text-slate-400">
                      {formatDate(order.created_at)}
                    </span>
                    <StatusBadge status={order.status} />
                    <span className="ml-auto text-base font-black text-[#0b1220]">
                      {formatPrice(order.total)}
                    </span>
                  </div>

                  <div className="grid gap-5 p-5 md:grid-cols-[1fr_260px]">
                    <div>
                      <p className="text-sm font-black text-[#0b1220]">
                        {customer}
                      </p>
                      <p className="text-xs font-semibold text-slate-400">
                        {phone} · Cash on delivery
                      </p>

                      <ul className="mt-3 space-y-2">
                        {items.map((item) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-3 text-xs"
                          >
                            <span className="min-w-0 flex-1 truncate font-semibold text-slate-600">
                              {item.quantity} × {item.title}
                            </span>
                            <span className="font-bold text-[#0b1220]">
                              {formatPrice(item.line_total)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="rounded-2xl bg-[#fbf8f2] p-4 text-xs leading-6 text-slate-500">
                        <p className="font-black uppercase tracking-[0.16em] text-slate-400">
                          Ship to
                        </p>
                        <p className="mt-1 font-bold text-[#0b1220]">
                          {address.full_name || "—"}
                        </p>
                        <p>{address.phone || "—"}</p>
                        <p>
                          {address.address || "—"}
                          {address.city ? `, ${address.city}` : ""}
                        </p>
                        {address.postal_code ? <p>{address.postal_code}</p> : null}
                        {address.notes ? (
                          <p className="mt-1 italic text-slate-400">
                            “{address.notes}”
                          </p>
                        ) : null}
                      </div>

                      <label className="mt-3 block">
                        <span className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
                          Update status
                        </span>
                        <select
                          value={order.status}
                          onChange={(event) =>
                            handleStatusChange(order, event.target.value)
                          }
                          disabled={updateState.isLoading}
                          className="mt-1 w-full rounded-xl border border-[#ddd7cb] bg-white px-3 py-2 text-sm font-bold capitalize text-[#0b1220] outline-none focus:border-[#c96f3b] disabled:opacity-50"
                        >
                          {ORDER_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {statusLabel(status)}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
