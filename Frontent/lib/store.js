import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./features/cart/cartSlice";
import { productApi } from "./services/productApi";
import { orderApi } from "./services/orderApi";

/**
 * A new store is created for every browser session. We intentionally do not
 * export a shared server store because that would leak state between users.
 */
export function makeStore() {
  return configureStore({
    reducer: {
      cart: cartReducer,
      [productApi.reducerPath]: productApi.reducer,
      [orderApi.reducerPath]: orderApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(
        productApi.middleware,
        orderApi.middleware,
      ),
  });
}
