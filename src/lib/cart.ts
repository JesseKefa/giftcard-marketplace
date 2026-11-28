
export type CartItem = {
  id: string;
  brand: string;
  denomination: number;
  price: number;
  seller: string;
  rating: number;
  stock: number;
  region: string;
  currency: string;
  delivery: "Digital" | "Physical";
  quantity: number;
};

const CART_KEY = "patrick_stash_cart";
export const CART_UPDATED_EVENT = "patrick-cart-updated";

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(CART_KEY);
    if (!saved) return [];

    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed as CartItem[] : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CART_UPDATED_EVENT));
}

export function addItemsToCart(
  products: Omit<CartItem, "quantity">[]
) {
  const cart = getCart();

  for (const product of products) {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity = Math.min(existing.quantity + 1, existing.stock);
    } else if (product.stock > 0) {
      cart.push({ ...product, quantity: 1 });
    }
  }

  saveCart(cart);
}

export function getCartCount(): number {
  return getCart().reduce(
    (total, item) => total + item.quantity,
    0
  );
}

export function updateCartItemQuantity(id: string, quantity: number) {
  const cart = getCart();
  const item = cart.find((product) => product.id === id);

  if (!item) return;

  item.quantity = Math.max(1, Math.min(quantity, item.stock));
  saveCart(cart);
}

export function removeCartItem(id: string) {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
}
