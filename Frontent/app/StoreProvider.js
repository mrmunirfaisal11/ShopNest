"use client";

import { useEffect, useState } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { makeStore } from "@/lib/store";
import {
  hydrateCart,
  selectCartItems,
} from "@/lib/features/cart/cartSlice";

const CART_STORAGE_KEY = "shopnest_cart_v1";

function CartPersistence() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) dispatch(hydrateCart(parsed));
      }
    } catch {
      // Ignore malformed or blocked localStorage values.
    } finally {
      setHydrated(true);
    }
  }, [dispatch]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be unavailable in private browsing mode.
    }
  }, [hydrated, items]);

  return null;
}

export default function StoreProvider({ children }) {
  // A lazy state initializer creates exactly one store for this session
  // without reading a ref during render.
  const [store] = useState(() => makeStore());

  return (
    <Provider store={store}>
      <CartPersistence />
      {children}
    </Provider>
  );
}
