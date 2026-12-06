import {
  normalizeDummyProduct,
  normalizeSort,
  prettifyCategory,
} from "./normalize";

const DUMMYJSON_BASE_URL = "https://dummyjson.com";
const CACHE_SECONDS = 300;

async function dummyJsonFetch(path) {
  const response = await fetch(`${DUMMYJSON_BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: CACHE_SECONDS },
  });

  if (!response.ok) {
    const error = new Error(
      response.status === 404
        ? "Product not found."
        : "The demo product service is unavailable.",
    );
    error.status = response.status === 404 ? 404 : 502;
    throw error;
  }

  return response.json();
}

function mapSort(sort) {
  const normalized = normalizeSort(sort);
  if (!normalized) return "";
  return `&sortBy=${encodeURIComponent(normalized.column)}&order=${
    normalized.ascending ? "asc" : "desc"
  }`;
}

export async function listDummyJsonProducts({
  page = 1,
  limit = 12,
  search = "",
  category = "",
  sort = "",
}) {
  const skip = (page - 1) * limit;
  const sortQuery = mapSort(sort);

  // Search and category filters can be combined in the UI. DummyJSON does not
  // support combining them in one endpoint, so search results are filtered
  // locally when both are present.
  if (search) {
    const data = await dummyJsonFetch(
      `/products/search?q=${encodeURIComponent(search)}&limit=0${sortQuery}`,
    );
    let products = data.products || [];
    if (category) {
      products = products.filter((product) => product.category === category);
    }
    const total = products.length;
    products = products.slice(skip, skip + limit);
    return {
      products: products.map(normalizeDummyProduct),
      total,
      skip,
      limit,
    };
  }

  const path = category
    ? `/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}${sortQuery}`
    : `/products?limit=${limit}&skip=${skip}${sortQuery}`;

  const data = await dummyJsonFetch(path);
  return {
    products: (data.products || []).map(normalizeDummyProduct),
    total: data.total ?? data.products?.length ?? 0,
    skip: data.skip ?? skip,
    limit: data.limit ?? limit,
  };
}

export async function getDummyJsonProduct(id) {
  const data = await dummyJsonFetch(`/products/${encodeURIComponent(id)}`);
  return normalizeDummyProduct(data);
}

export async function getDummyJsonCategories() {
  const categories = await dummyJsonFetch("/products/category-list");
  return (categories || []).map((category) => ({
    slug: category,
    name: prettifyCategory(category),
  }));
}
