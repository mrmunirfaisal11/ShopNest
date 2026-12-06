import { slugify } from "../format";

/**
 * DummyJSON prices are in USD. The app's storefront currency is PKR, so the
 * development catalogue is converted once here instead of in every component.
 */
export const DEMO_PRICE_MULTIPLIER = 280;

export function normalizeDummyProduct(product) {
  const images =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.thumbnail
        ? [product.thumbnail]
        : [];

  return {
    id: String(product.id),
    title: product.title,
    slug: slugify(product.title),
    description: product.description || "",
    price: Math.round(Number(product.price || 0) * DEMO_PRICE_MULTIPLIER),
    category: product.category || "general",
    image_url: product.thumbnail || images[0] || "",
    images,
    stock: Number.isFinite(product.stock) ? product.stock : 0,
    is_active: true,
    rating: product.rating ?? null,
    discount_percentage: Number(product.discountPercentage || 0),
    reviews: Array.isArray(product.reviews)
      ? product.reviews.slice(0, 6).map((review) => ({
          rating: Number(review.rating || 0),
          comment: review.comment || "",
          reviewer_name: review.reviewerName || "ShopNest customer",
          date: review.date || null,
        }))
      : [],
    brand: product.brand || null,
    sku: product.sku || null,
    warranty: product.warrantyInformation || null,
    shipping: product.shippingInformation || null,
    availability: product.availabilityStatus || null,
    source: "dummyjson",
    created_at: null,
    updated_at: null,
  };
}

export function normalizeSupabaseProduct(product) {
  const image = product.image_url || "";
  return {
    id: product.id,
    title: product.title,
    slug: product.slug,
    description: product.description || "",
    price: Number(product.price || 0),
    category: product.category || "general",
    image_url: image,
    images: image ? [image] : [],
    stock: Number(product.stock || 0),
    is_active: Boolean(product.is_active),
    rating: null,
    discount_percentage: 0,
    reviews: [],
    brand: null,
    sku: null,
    warranty: null,
    shipping: null,
    availability: product.stock > 0 ? "In Stock" : "Out of Stock",
    source: "supabase",
    created_at: product.created_at || null,
    updated_at: product.updated_at || null,
  };
}

export function prettifyCategory(slug) {
  return String(slug || "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function normalizeSort(sort) {
  switch (sort) {
    case "price_asc":
      return { column: "price", ascending: true };
    case "price_desc":
      return { column: "price", ascending: false };
    case "title_asc":
      return { column: "title", ascending: true };
    case "title_desc":
      return { column: "title", ascending: false };
    case "newest":
      return { column: "created_at", ascending: false };
    default:
      return null;
  }
}
