import { createSelector } from "@reduxjs/toolkit";

export const selectCartItems = (state) => state.cart.items;

export const selectCoupon = (state) => state.cart.coupon;

export const selectCouponError = (state) => state.cart.couponError;

export const selectCartItemCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce((total, item) => total + item.quantity, 0)
);

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
);

export const selectCartDiscount = createSelector(
  [selectCartSubtotal, selectCoupon],
  (subtotal, coupon) => {
    if (!coupon) return 0;

    return subtotal * (coupon.discountPercentage / 100);
  }
);

export const selectCartTotal = createSelector(
  [selectCartSubtotal, selectCartDiscount],
  (subtotal, discount) => subtotal - discount
);
