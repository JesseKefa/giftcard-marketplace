
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Home,
  CreditCard,
  Rocket,
  Star,
  Ticket,
  Wallet,
  Users,
  ThumbsUp,
  UserRound,
  LogOut,
  Search,
  Send,
  ShoppingCart,
  ChevronDown,
} from "lucide-react";

import {
  getCartCount,
  CART_UPDATED_EVENT,
} from "@/lib/cart";

const navigation = [
  { label: "Home", href: "/news", icon: Home },
  {
    label: "Gift Cards",
    icon: CreditCard,
    options: [
      { label: "Option 1", href: "/gift-cards/option-1" },
      { label: "Option 2", href: "/gift-cards/option-2" },
      { label: "Option 3", href: "/gift-cards/option-3" },
      { label: "Option 4", href: "/gift-cards/option-4" },
    ],
  },
  {
    label: "Gift Cards 3.0",
    icon: Rocket,
    options: [
      { label: "Option 1", href: "/gift-cards-3/option-1" },
      { label: "Option 2", href: "/gift-cards-3/option-2" },
    ],
  },
  { label: "Sellers Rating", href: "/sellers-rating", icon: Star },
  { label: "Tickets", href: "/tickets", icon: Ticket },
  { label: "Wallet", href: "/wallet", icon: Wallet },
  { label: "Partnership", href: "/partnership", icon: Users },
  { label: "Services", href: "/services", icon: ThumbsUp },
  {
    label: "Profile",
    icon: UserRound,
    options: [
      { label: "Profile", href: "/profile" },
      { label: "Market", href: "/market" },
      { label: "Rules", href: "/rules" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  { label: "Logout", href: "/login", icon: LogOut },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      setCartCount(getCartCount());
    };

    updateCartCount();

    window.addEventListener(
  CART_UPDATED_EVENT,
  updateCartCount
);

    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener(
  CART_UPDATED_EVENT,
  updateCartCount
);

      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-[#252a32]">

      {/* TOP HEADER */}
      <header className="relative z-50 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-5 px-6 py-5">

          <Link
            href="/news"
            className="shrink-0 text-2xl font-extrabold tracking-tight text-[#6B9638]"
          >
            Patrick Stash
          </Link>

          <div className="flex flex-wrap items-center justify-end gap-5">

            <Link
              href="/search"
              aria-label="Search"
              className="text-gray-600 transition hover:text-[#6B9638]"
            >
              <Search size={21} />
            </Link>

            <a
              href="https://t.me/yourchannel"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-[#6B9638]"
            >
              <Send size={18} />
              Telegram Channel
            </a>

            {/* SHOPPING CART */}
            <Link
              href="/cart"
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative text-gray-600 transition hover:text-[#6B9638]"
            >
              <ShoppingCart size={21} />

              {cartCount > 0 && (
                <span className="absolute -right-2.5 -top-2.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#6B9638] px-1 text-[10px] font-bold text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            <div className="border-l border-gray-200 pl-5">
              <p className="text-xs text-gray-500">Balance</p>
              <p className="font-bold text-gray-900">$0.00</p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Level</p>
              <p className="font-semibold text-gray-800">0 LVL</p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Points</p>
              <p className="font-semibold text-gray-800">0</p>
            </div>

          </div>
        </div>
      </header>

      {/* GREEN NAVIGATION */}
      <nav className="relative z-40 bg-[#6B9638] shadow-sm">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-center gap-2 px-4 py-2">

          {navigation.map((item) => {
            const Icon = item.icon;
            const hasDropdown = "options" in item && item.options;

            return (
              <div key={item.label} className="relative">

                {hasDropdown ? (
                  <button
                    type="button"
                    aria-expanded={openMenu === item.label}
                    onClick={() =>
                      setOpenMenu(
                        openMenu === item.label ? null : item.label
                      )
                    }
                    className="flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium text-white transition hover:bg-white/15"
                  >
                    <Icon size={17} strokeWidth={1.8} />
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${
                        openMenu === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href!}
                    className="flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium text-white transition hover:bg-white/15"
                  >
                    <Icon size={17} strokeWidth={1.8} />
                    {item.label}
                  </Link>
                )}

                {hasDropdown && openMenu === item.label && (
                  <div className="absolute left-0 top-full z-[100] mt-1 w-52 overflow-hidden rounded-lg border border-gray-200 bg-white py-2 shadow-xl">
                    {item.options.map((option) => (
                      <Link
                        key={option.href}
                        href={option.href}
                        onClick={() => setOpenMenu(null)}
                        className="block px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-100 hover:text-[#6B9638]"
                      >
                        {option.label}
                      </Link>
                    ))}
                  </div>
                )}

              </div>
            );
          })}

        </div>
      </nav>

      {/* PAGE CONTENT */}
      <main className="mx-auto max-w-[1500px] px-6 py-8">
        {children}
      </main>

    </div>
  );
}
