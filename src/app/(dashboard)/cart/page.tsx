
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShoppingBag,
} from "lucide-react";

import {
  CartItem,
  getCart,
  updateCartItemQuantity,
  removeCartItem,
  CART_UPDATED_EVENT,
} from "@/lib/cart";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const refreshCart = () => {
      setItems(getCart());
      setLoaded(true);
    };

    refreshCart();

    window.addEventListener(CART_UPDATED_EVENT, refreshCart);

    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, refreshCart);
    };
  }, []);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function changeQuantity(id: string, quantity: number) {
    updateCartItemQuantity(id, quantity);
    setItems(getCart());
  }

  function removeItem(id: string) {
    removeCartItem(id);
    setItems(getCart());
  }

  if (!loaded) {
    return <div className="p-8 text-gray-500">Loading your cart...</div>;
  }

  return (
    <main className="min-h-screen bg-[#f4f5f7] p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7">
          <Link
            href="/gift-cards/option-1"
            className="mb-4 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#6B9638]"
          >
            <ArrowLeft size={16} />
            Continue shopping
          </Link>

          <h1 className="text-2xl font-bold text-[#252a32]">
            Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Review the gift cards you've selected.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <ShoppingBag
              size={45}
              className="mx-auto mb-4 text-gray-300"
            />
            <h2 className="text-lg font-semibold text-gray-800">
              Your cart is empty
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              You haven't added any gift cards yet.
            </p>
            <Link
              href="/gift-cards/option-1"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#6B9638] px-5 py-3 text-sm font-semibold text-white hover:bg-[#587d2e]"
            >
              Browse Gift Cards
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              <div className="border-b border-gray-100 px-5 py-4">
                <h2 className="font-semibold text-gray-800">
                  Your Items ({items.reduce((sum, item) => sum + item.quantity, 0)})
                </h2>
              </div>

              <div className="divide-y divide-gray-100">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <h3 className="font-semibold text-gray-800">
                        {item.brand} Gift Card
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {item.region} · {item.delivery} · {item.seller}
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Value: {item.currency} {item.denomination.toFixed(2)}
                      </p>
                      <p className="mt-2 font-semibold text-[#6B9638]">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-5 sm:justify-end">
                      <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-1">
                        <button
                          type="button"
                          onClick={() =>
                            changeQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className="rounded p-1 text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={15} />
                        </button>

                        <span className="min-w-5 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            changeQuantity(item.id, item.quantity + 1)
                          }
                          disabled={item.quantity >= item.stock}
                          className="rounded p-1 text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                          aria-label="Increase quantity"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      <div className="min-w-20 text-right">
                        <p className="font-semibold text-gray-800">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="mt-1 inline-flex items-center gap-1 text-xs text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={13} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="text-lg font-semibold text-gray-800">
                Order Summary
              </h2>

              <div className="mt-5 flex justify-between text-sm text-gray-500">
                <span>Items</span>
                <span>{items.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>

              <div className="mt-3 flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="my-5 border-t border-gray-100" />

              <div className="flex justify-between text-base font-bold text-gray-800">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <button
                type="button"
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-lg bg-gray-300 px-4 py-3 text-sm font-semibold text-gray-600"
              >
                Checkout Coming Soon
              </button>

              <p className="mt-3 text-center text-xs text-gray-400">
                Purchases will be enabled after verified inventory and checkout
                are connected.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
