
"use client";

import Link from "next/link";
import {
  Home,
  Coins,
  ShoppingBag,
  LockKeyhole,
  Info,
  ChevronRight,
  Star,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "50$",
    points: 100,
    description: "Redeemable reward",
    category: "Cash Reward",
  },
  {
    id: 2,
    name: "10 RANDOM CC USA",
    points: 120,
    description: "10 random USA cards",
    category: "Random Cards",
  },
  {
    id: 3,
    name: "10 RANDOM CC MIX",
    points: 150,
    description: "10 random mixed cards",
    category: "Random Cards",
  },
  {
    id: 4,
    name: "110$",
    points: 200,
    description: "Redeemable reward",
    category: "Cash Reward",
  },
  {
    id: 5,
    name: "1250$",
    points: 1500,
    description: "Redeemable reward",
    category: "Cash Reward",
  },
];

export default function MarketPage() {
  const userPoints = 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 text-[#252a32]">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-5">
        <Link
          href="/news"
          className="flex items-center gap-1 hover:text-[#6B9638]"
        >
          <Home size={13} />
          Home
        </Link>
        <ChevronRight size={13} />
        <span className="text-gray-800">SHOP points</span>
      </div>

      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold">SHOP points</h1>
          <p className="text-sm text-gray-500 mt-1">
            Exchange your points for available rewards.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm">
          <div className="w-9 h-9 rounded-lg bg-[#edf4e6] flex items-center justify-center">
            <Coins size={19} className="text-[#6B9638]" />
          </div>
          <div>
            <p className="text-[11px] text-gray-500">Your points</p>
            <p className="text-lg font-semibold">{userPoints} Points</p>
          </div>
        </div>
      </div>

      {/* Information */}
      <div className="flex items-start gap-3 bg-[#f7f9f4] border border-[#e7eddf] rounded-xl p-4 mb-6">
        <Info size={17} className="text-[#6B9638] shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium">Points redemption</p>
          <p className="text-xs text-gray-600 mt-1 leading-5">
            You currently have {userPoints} points. Earn points through
            qualifying account activity to unlock the rewards below.
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-sm">Available rewards</h2>
        <span className="text-xs text-gray-500">
          {products.length} items
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => {
          const canAfford = userPoints >= product.points;

          return (
            <div
              key={product.id}
              className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm"
            >
              <div className="h-32 bg-[#f7f8f5] flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-2">
                  {product.category === "Cash Reward" ? (
                    <Coins size={23} className="text-[#6B9638]" />
                  ) : (
                    <ShoppingBag size={23} className="text-[#6B9638]" />
                  )}
                </div>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider">
                  {product.category}
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-sm">
                  {product.name}
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mt-5 mb-4">
                  <span className="text-xs text-gray-500">Price</span>
                  <span className="flex items-center gap-1.5 text-sm font-semibold">
                    <Star size={14} className="text-[#C79A3B]" />
                    {product.points} Points
                  </span>
                </div>

                <button
                  disabled={!canAfford}
                  className={`w-full flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition ${
                    canAfford
                      ? "bg-[#6B9638] text-white hover:bg-[#587e2e]"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  <LockKeyhole size={14} />
                  {canAfford ? "Redeem reward" : "Not enough points"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-6 text-center text-xs text-gray-400">
        Rewards and point balances are subject to account eligibility.
      </div>
    </div>
  );
}
