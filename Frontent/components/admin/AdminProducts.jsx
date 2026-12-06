"use client";

import { useState } from "react";
import {
  useCreateProductMutation,
  useDeleteProductMutation,
  useGetAdminProductsQuery,
  useUpdateProductMutation,
} from "@/lib/services/productApi";
import { formatPrice } from "@/lib/format";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import { TableSkeleton } from "@/components/LoadingSkeleton";
import { useToast } from "@/components/ToastProvider";
import AdminShell from "./AdminShell";

const emptyForm = {
  title: "",
  category: "general",
  price: "",
  stock: "",
  image_url: "",
  description: "",
  is_active: true,
};

export default function AdminProducts() {
  const { toast } = useToast();
  const productsQuery = useGetAdminProductsQuery();
  const [createProduct, createState] = useCreateProductMutation();
  const [updateProduct, updateState] = useUpdateProductMutation();
  const [deleteProduct, deleteState] = useDeleteProductMutation();

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const saving = createState.isLoading || updateState.isLoading;

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
    setFormOpen(true);
  }

  function openEdit(product) {
    setEditingId(product.id);
    setForm({
      title: product.title || "",
      category: product.category || "general",
      price: String(product.price ?? ""),
      stock: String(product.stock ?? ""),
      image_url: product.image_url || "",
      description: product.description || "",
      is_active: Boolean(product.is_active),
    });
    setFormError("");
    setFormOpen(true);
  }

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    if (!form.title.trim()) {
      setFormError("Product title is required.");
      return;
    }
    if (form.price === "" || Number(form.price) < 0) {
      setFormError("Enter a valid price in PKR.");
      return;
    }
    if (form.stock === "" || Number(form.stock) < 0) {
      setFormError("Enter a valid stock quantity.");
      return;
    }

    const payload = {
      title: form.title.trim(),
      category: form.category.trim() || "general",
      price: Number(form.price),
      stock: Math.floor(Number(form.stock)),
      image_url: form.image_url.trim(),
      description: form.description.trim(),
      is_active: form.is_active,
    };

    try {
      if (editingId) {
        await updateProduct({ id: editingId, ...payload }).unwrap();
        toast("Product updated.", "success");
      } else {
        await createProduct(payload).unwrap();
        toast("Product created.", "success");
      }
      setFormOpen(false);
      setEditingId(null);
      setForm(emptyForm);
    } catch (error) {
      const message = error?.data?.error || "Could not save the product.";
      setFormError(message);
      toast(message, "error");
    }
  }

  async function toggleActive(product) {
    try {
      await updateProduct({
        id: product.id,
        is_active: !product.is_active,
      }).unwrap();
      toast(
        product.is_active ? "Product hidden from store." : "Product published.",
        "success",
      );
    } catch (error) {
      toast(error?.data?.error || "Could not update the product.", "error");
    }
  }

  async function handleDelete(product) {
    const confirmed = window.confirm(
      `Remove "${product.title}" from the storefront? Existing orders are kept.`,
    );
    if (!confirmed) return;

    try {
      await deleteProduct(product.id).unwrap();
      toast("Product removed from the storefront.", "success");
    } catch (error) {
      toast(error?.data?.error || "Could not remove the product.", "error");
    }
  }

  return (
    <AdminShell
      title="Products"
      subtitle="Create, edit and publish products in the Supabase catalogue."
      actions={
        <button type="button" onClick={openCreate} className="btn btn-primary">
          + Add product
        </button>
      }
    >
      {formOpen ? (
        <form onSubmit={handleSubmit} className="card mb-6 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-black text-[#0b1220]">
              {editingId ? "Edit product" : "New product"}
            </h2>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="text-xs font-bold text-slate-400 hover:text-[#0b1220]"
            >
              Close
            </button>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="title" className="label">
                Title
              </label>
              <input
                id="title"
                name="title"
                value={form.title}
                onChange={updateField}
                className="input"
                placeholder="e.g. Wireless headphones"
                required
              />
            </div>
            <div>
              <label htmlFor="category" className="label">
                Category
              </label>
              <input
                id="category"
                name="category"
                value={form.category}
                onChange={updateField}
                className="input"
                placeholder="e.g. electronics"
              />
            </div>
            <div>
              <label htmlFor="image_url" className="label">
                Image URL
              </label>
              <input
                id="image_url"
                name="image_url"
                value={form.image_url}
                onChange={updateField}
                className="input"
                placeholder="https://…"
              />
            </div>
            <div>
              <label htmlFor="price" className="label">
                Price (PKR)
              </label>
              <input
                id="price"
                name="price"
                type="number"
                min="0"
                step="1"
                value={form.price}
                onChange={updateField}
                className="input"
                placeholder="2500"
                required
              />
            </div>
            <div>
              <label htmlFor="stock" className="label">
                Stock
              </label>
              <input
                id="stock"
                name="stock"
                type="number"
                min="0"
                step="1"
                value={form.stock}
                onChange={updateField}
                className="input"
                placeholder="25"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="description" className="label">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={updateField}
                className="input min-h-24"
                placeholder="Describe the product…"
              />
            </div>
            <label className="flex items-center gap-2 text-sm font-bold text-slate-600">
              <input
                type="checkbox"
                name="is_active"
                checked={form.is_active}
                onChange={updateField}
                className="h-4 w-4 accent-[#c96f3b]"
              />
              Visible in storefront
            </label>
          </div>

          {formError ? (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
              {formError}
            </div>
          ) : null}

          <div className="mt-5 flex flex-wrap gap-3">
            <button type="submit" disabled={saving} className="btn btn-primary">
              {saving ? "Saving…" : editingId ? "Save changes" : "Create product"}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="btn btn-outline"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      {productsQuery.isLoading ? (
        <TableSkeleton rows={6} />
      ) : productsQuery.isError ? (
        <ErrorState
          title="Products could not load"
          message={productsQuery.error?.data?.error || "Please try again."}
          onRetry={() => productsQuery.refetch()}
        />
      ) : (productsQuery.data?.products || []).length === 0 ? (
        <EmptyState
          title="No products yet"
          description="Create your first product to start selling."
          actionLabel="Add a product"
        />
      ) : (
        <div className="space-y-2">
          {productsQuery.data.products.map((product) => (
            <article
              key={product.id}
              className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#e7e1d6] bg-[#fffdf9] p-3"
            >
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#f1ede5]">
                {product.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.image_url}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 text-sm font-bold text-[#0b1220]">
                  {product.title}
                </p>
                <p className="text-xs font-semibold capitalize text-slate-400">
                  {product.category} · {formatPrice(product.price)} ·{" "}
                  {product.stock} in stock
                </p>
              </div>
              <span
                className={`badge ${
                  product.is_active
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {product.is_active ? "Live" : "Hidden"}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(product)}
                  className="rounded-full border border-[#ddd7cb] px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:border-[#0b1220] hover:text-[#0b1220]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => toggleActive(product)}
                  disabled={updateState.isLoading}
                  className="rounded-full border border-[#ddd7cb] px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:border-[#0b1220] hover:text-[#0b1220] disabled:opacity-40"
                >
                  {product.is_active ? "Hide" : "Publish"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(product)}
                  disabled={deleteState.isLoading}
                  className="rounded-full border border-rose-200 px-3 py-1.5 text-xs font-bold text-rose-600 transition hover:bg-rose-50 disabled:opacity-40"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
