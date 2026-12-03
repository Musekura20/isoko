import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/cart/cartSlice";
import uiReducer from "../features/cart/uiSlice";

import {
  loadCartItems,
  saveCartItems,
} from "../features/cart/cartStorage";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
  },

  devTools: true,

  preloadedState: {
    cart: {
      items: loadCartItems(),
      coupon: null,
      couponError: "",
    },
  },
});

store.subscribe(() => {
  const items = store.getState().cart.items;
  saveCartItems(items);
});

export default store;
