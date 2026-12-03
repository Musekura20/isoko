const CART_STORAGE_KEY = "isoko-cart";

export function loadCartItems() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!savedCart) return [];

    const items = JSON.parse(savedCart);

    if (!Array.isArray(items)) return [];

    return items.filter((item) => {
      return (
        item &&
        (typeof item.id === "number" || typeof item.id === "string") &&
        typeof item.title === "string" &&
        Number.isFinite(item.price) &&
        item.price >= 0 &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      );
    });
  } catch {
    return [];
  }
}

export function saveCartItems(items) {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(items)
    );
  } catch (error) {
    console.error("Could not save the cart:", error);
  }
}
