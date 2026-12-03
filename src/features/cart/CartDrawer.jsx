import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Tag,
  ArrowRight,
} from "lucide-react";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  applyCoupon,
  removeCoupon,
} from "./cartSlice";

import {
  selectCartItems,
  selectCartSubtotal,
  selectCartDiscount,
  selectCartTotal,
  selectCoupon,
  selectCouponError,
  selectCartItemCount,
} from "./cartSelectors";

import { closeCart } from "./uiSlice";

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

function CartDrawer() {
  const dispatch = useDispatch();

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const [couponCode, setCouponCode] = useState("");

  const isCartOpen = useSelector(
    (state) => state.ui.isCartOpen
  );

  const items = useSelector(selectCartItems);
  const itemCount = useSelector(selectCartItemCount);
  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectCartDiscount);
  const total = useSelector(selectCartTotal);
  const coupon = useSelector(selectCoupon);
  const couponError = useSelector(selectCouponError);

  useEffect(() => {
    if (!isCartOpen) return;

    previousFocusRef.current = document.activeElement;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        dispatch(closeCart());
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements =
        dialogRef.current?.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), a[href], select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement =
        focusableElements[focusableElements.length - 1];

      if (event.shiftKey) {
        if (
          document.activeElement === firstElement ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          lastElement.focus();
        }
      } else {
        if (
          document.activeElement === lastElement ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);

      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus();
      }
    };
  }, [isCartOpen, dispatch]);

  function handleApplyCoupon(event) {
    event.preventDefault();

    if (!couponCode.trim()) return;

    dispatch(applyCoupon(couponCode));
    setCouponCode("");
  }

  if (!isCartOpen) return null;

  return (
    <div className="cart-drawer-layer">
      <button
        className="cart-overlay"
        type="button"
        aria-label="Close shopping cart"
        aria-hidden="true"
        tabIndex={-1}
        onClick={() => dispatch(closeCart())}
      />

      <aside
        ref={dialogRef}
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        aria-describedby="cart-description"
        tabIndex={-1}
      >
        <div className="cart-drawer-header">
          <div>
            <span className="cart-drawer-eyebrow">
              YOUR SHOPPING BAG
            </span>

            <h2 id="cart-title">My Cart</h2>

            <p id="cart-description" aria-live="polite">
              {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
            </p>

            <span className="sr-only" aria-live="polite">
              Your cart contains {itemCount} items.
            </span>
          </div>

          <button
            ref={closeButtonRef}
            className="cart-close-button"
            type="button"
            aria-label="Close cart"
            onClick={() => dispatch(closeCart())}
          >
            <X size={21} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={42} strokeWidth={1.4} />

            <h3>Your cart is empty</h3>

            <p>
              Looks like you haven't added anything to your cart yet.
            </p>

            <button
              className="cart-continue-button"
              type="button"
              onClick={() => dispatch(closeCart())}
            >
              Continue shopping
              <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img
                    className="cart-item-image"
                    src={item.thumbnail}
                    alt=""
                  />

                  <div className="cart-item-details">
                    <h3>{item.title}</h3>

                    <strong>{formatPrice(item.price)}</strong>

                    <div className="cart-item-actions">
                      <div
                        className="quantity-control"
                        aria-label={`Quantity controls for ${item.title}`}
                      >
                        <button
                          type="button"
                          aria-label={`Decrease ${item.title} quantity`}
                          disabled={item.quantity <= 1}
                          onClick={() =>
                            dispatch(decreaseQuantity(item.id))
                          }
                        >
                          <Minus size={14} />
                        </button>

                        <span aria-label={`Quantity: ${item.quantity}`}>
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          aria-label={`Increase ${item.title} quantity`}
                          onClick={() =>
                            dispatch(increaseQuantity(item.id))
                          }
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        className="remove-item-button"
                        type="button"
                        aria-label={`Remove ${item.title} from cart`}
                        onClick={() =>
                          dispatch(removeFromCart(item.id))
                        }
                      >
                        <Trash2 size={16} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  <strong className="cart-item-total">
                    {formatPrice(item.price * item.quantity)}
                  </strong>
                </article>
              ))}
            </div>

            <div className="cart-drawer-footer">
              <button
                className="clear-cart-button"
                type="button"
                onClick={() => dispatch(clearCart())}
              >
                Clear cart
              </button>

              <form
                className="coupon-form"
                onSubmit={handleApplyCoupon}
              >
                <label htmlFor="coupon-code">
                  <Tag size={16} />
                  Discount code
                </label>

                {coupon ? (
                  <div className="applied-coupon">
                    <span>
                      {coupon.code} ({coupon.discountPercentage}% off)
                    </span>

                    <button
                      type="button"
                      onClick={() => dispatch(removeCoupon())}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="coupon-input-group">
                    <input
                      id="coupon-code"
                      type="text"
                      value={couponCode}
                      onChange={(event) =>
                        setCouponCode(event.target.value)
                      }
                      placeholder="Enter coupon code"
                    />

                    <button type="submit">Apply</button>
                  </div>
                )}

                {couponError && (
                  <p className="coupon-error" role="alert">
                    {couponError}
                  </p>
                )}
              </form>

              <div className="cart-summary">
                <div>
                  <span>Subtotal</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>

                <div>
                  <span>Discount</span>
                  <strong className="discount-value">
                    -{formatPrice(discount)}
                  </strong>
                </div>

                <div className="cart-grand-total">
                  <span>Total</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
              </div>

              <button
                className="checkout-button"
                type="button"
                disabled
              >
                Checkout coming next
                <ArrowRight size={17} />
              </button>

              <p className="checkout-note">
                Secure checkout will be added in the next stage.
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
