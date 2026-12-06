import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

function maxStockFor(item) {
  const stock = Number(item?.stock);
  if (!Number.isFinite(stock) || stock <= 0) return 99;
  return Math.floor(stock);
}

function sanitizeItem(item) {
  if (!item || !item.id) return null;
  const quantity = Math.floor(Number(item.quantity));
  const price = Number(item.price);
  if (!Number.isFinite(quantity) || quantity <= 0) return null;
  if (!Number.isFinite(price) || price < 0) return null;

  const maxStock = maxStockFor(item);
  return {
    id: String(item.id),
    title: String(item.title || "Product"),
    slug: String(item.slug || ""),
    price,
    image_url: String(item.image_url || ""),
    stock: maxStock,
    quantity: Math.min(quantity, maxStock),
  };
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart(state, action) {
      const items = Array.isArray(action.payload) ? action.payload : [];
      state.items = items.map(sanitizeItem).filter(Boolean);
    },
    addItem(state, action) {
      const desired = Math.floor(Number(action.payload?.quantity));
      const quantity = Number.isFinite(desired) && desired > 0 ? desired : 1;
      const incoming = sanitizeItem({ ...action.payload, quantity });
      if (!incoming) return;

      const existing = state.items.find((item) => item.id === incoming.id);
      if (existing) {
        existing.quantity = Math.min(
          existing.quantity + incoming.quantity,
          incoming.stock,
        );
      } else if (incoming.stock > 0) {
        state.items.push(incoming);
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter(
        (item) => item.id !== String(action.payload),
      );
    },
    incrementItem(state, action) {
      const item = state.items.find(
        (entry) => entry.id === String(action.payload),
      );
      if (item) item.quantity = Math.min(item.quantity + 1, item.stock);
    },
    decrementItem(state, action) {
      const item = state.items.find(
        (entry) => entry.id === String(action.payload),
      );
      if (item) item.quantity = Math.max(1, item.quantity - 1);
    },
    setItemQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find((entry) => entry.id === String(id));
      if (!item) return;
      const next = Math.floor(Number(quantity));
      if (!Number.isFinite(next)) return;
      item.quantity = Math.min(Math.max(1, next), item.stock);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addItem,
  clearCart,
  decrementItem,
  hydrateCart,
  incrementItem,
  removeItem,
  setItemQuantity,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartSubtotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

export default cartSlice.reducer;
