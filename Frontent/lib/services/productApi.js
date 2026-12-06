import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

function queryString(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  });
  const result = search.toString();
  return result ? `?${result}` : "";
}

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Products", "Product", "Categories"],
  endpoints: (builder) => ({
    getConfig: builder.query({
      query: () => "/config",
    }),
    getProducts: builder.query({
      query: (params = {}) => `/products${queryString(params)}`,
      providesTags: (result) => {
        const productTags = (result?.products || []).map((product) => ({
          type: "Product",
          id: product.id,
        }));
        return [...productTags, { type: "Products", id: "LIST" }];
      },
    }),
    getProductById: builder.query({
      query: (id) => `/products/${encodeURIComponent(id)}`,
      providesTags: (result, error, id) => [{ type: "Product", id }],
    }),
    getCategories: builder.query({
      query: () => "/categories",
      providesTags: ["Categories"],
    }),
    getAdminProducts: builder.query({
      query: () => "/admin/products",
      providesTags: [{ type: "Products", id: "ADMIN" }],
    }),
    createProduct: builder.mutation({
      query: (body) => ({
        url: "/admin/products",
        method: "POST",
        body,
      }),
      invalidatesTags: [
        { type: "Products", id: "LIST" },
        { type: "Products", id: "ADMIN" },
      ],
    }),
    updateProduct: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/admin/products/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Product", id },
        { type: "Products", id: "LIST" },
        { type: "Products", id: "ADMIN" },
      ],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/admin/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [
        { type: "Products", id: "LIST" },
        { type: "Products", id: "ADMIN" },
      ],
    }),
  }),
});

export const {
  useCreateProductMutation,
  useDeleteProductMutation,
  useGetAdminProductsQuery,
  useGetCategoriesQuery,
  useGetConfigQuery,
  useGetProductByIdQuery,
  useGetProductsQuery,
  useUpdateProductMutation,
} = productApi;
