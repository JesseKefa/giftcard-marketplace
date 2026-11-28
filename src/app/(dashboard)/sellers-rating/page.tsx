
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Star,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  X,
  MessageSquare,
} from "lucide-react";

type Seller = {
  id: number;
  name: string;
  country: string;
  sales: number;
  rating: number;
  reviews: number;
  status: "Verified" | "Standard";
};


const sellerData: [string, string][] = [
  // USA — 45 sellers
  ["VelvetVault", "US"],
  ["PixelHarbor", "US"],
  ["GoldenCircuit", "US"],
  ["NorthstarGoods", "US"],
  ["BlueOakExchange", "US"],
  ["MintDistrict", "US"],
  ["UrbanRelic", "US"],
  ["CopperCloud", "US"],
  ["RareFindsCo", "US"],
  ["EvergreenMarket", "US"],
  ["LunarCollective", "US"],
  ["SilverFoxTrading", "US"],
  ["TheCardFoundry", "US"],
  ["NeonBazaar", "US"],
  ["PrimeLoot", "US"],
  ["MapleAndMain", "US"],
  ["AtlasExchange", "US"],
  ["MidnightMerchants", "US"],
  ["VaultAndVine", "US"],
  ["ElectricAvenue", "US"],
  ["OpalDistrict", "US"],
  ["ChromeCove", "US"],
  ["SundayTreasury", "US"],
  ["WildflowerExchange", "US"],
  ["CloudNineGoods", "US"],
  ["MonarchMarket", "US"],
  ["VelvetCompass", "US"],
  ["GoldenPavilion", "US"],
  ["DriftwoodDigital", "US"],
  ["CinderAndStone", "US"],
  ["BlueHorizonTrade", "US"],
  ["LuckyLantern", "US"],
  ["TheGildedShelf", "US"],
  ["JuniperJunction", "US"],
  ["OrbitOutpost", "US"],
  ["CrescentCollective", "US"],
  ["SundaySupply", "US"],
  ["HoneycombExchange", "US"],
  ["RedwoodReserve", "US"],
  ["SilverlineMarket", "US"],
  ["MosaicMerchants", "US"],
  ["GoldenHourGoods", "US"],
  ["PaperMoonTrading", "US"],
  ["WestwardVault", "US"],
  ["TheNoblePixel", "US"],

  // Europe — 5 sellers
  ["MaisonDigitale", "FR"],
  ["NordicNest", "SE"],
  ["PixelPalace", "GB"],
  ["TheAmberRoom", "DE"],
  ["CobaltCollective", "NL"],
];


const sellers: Seller[] = sellerData.map(([name, country], i) => ({
  id: i + 1,
  name,
  country,
  sales: 35 + ((i * 37) % 900),
  rating: Number((4 + ((i * 7) % 10) / 10).toFixed(1)),
  reviews: 10 + ((i * 19) % 300),
  status: i % 4 === 0 ? "Standard" : "Verified",
}));

const countries = [
  "US", "GB", "FR", "DE", "IT", "ES", "NL", "SE",
  "CH", "IE", "NO", "DK", "FI", "PT", "AT", "PL",
  "EE", "GR", "CZ", "MC",
];

export default function SellersRatingPage() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("All");
  const [rating, setRating] = useState("All");
  const [sort, setSort] = useState("rating");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Seller | null>(null);

  const filtered = useMemo(() => {
    return sellers
      .filter((seller) =>
        seller.name.toLowerCase().includes(search.toLowerCase())
      )
      .filter((seller) =>
        country === "All" || seller.country === country
      )
      .filter((seller) =>
        rating === "All" || seller.rating >= Number(rating)
      )
      .sort((a, b) =>
        sort === "sales"
          ? b.sales - a.sales
          : b.rating - a.rating
      );
  }, [search, country, rating, sort]);

  const pageSize = 30;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const visible = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const averageRating =
    sellers.reduce((sum, seller) => sum + seller.rating, 0) /
    sellers.length;

  const verifiedCount = sellers.filter(
    (seller) => seller.status === "Verified"
  ).length;

  return (
    <main className="min-h-screen bg-[#f4f5f7] p-5 text-[#252a32]">
      <div className="w-full max-w-5xl space-y-5">

        {/* Header */}
        <div>
          <h1 className="text-xl font-semibold">Sellers Rating</h1>
          <p className="mt-1 text-xs text-gray-500">
            Discover trusted sellers and compare marketplace performance.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-white p-3">
            <p className="text-xs text-gray-500">Total Sellers</p>
            <p className="mt-1 text-xl font-semibold">
              {sellers.length}
            </p>
          </div>

          <div className="rounded-lg bg-white p-3">
            <p className="text-xs text-gray-500">Verified Sellers</p>
            <p className="mt-1 text-xl font-semibold">
              {verifiedCount}
            </p>
          </div>

          <div className="rounded-lg bg-white p-3">
            <p className="text-xs text-gray-500">Average Rating</p>
            <p className="mt-1 flex items-center gap-1 text-xl font-semibold">
              {averageRating.toFixed(1)}
              <Star
                size={15}
                className="fill-amber-400 text-amber-400"
              />
            </p>
          </div>
        </div>

        {/* Sellers Table */}
        <div className="rounded-lg bg-white p-4">

          {/* Filters */}
          <div className="mb-4 flex flex-wrap items-center gap-2">

            <div className="relative min-w-[180px] flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />

              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search seller..."
                className="w-full rounded-md bg-[#f4f5f7] py-2 pl-9 pr-3 text-xs outline-none focus:ring-1 focus:ring-[#6B9638]"
              />
            </div>

            <select
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setPage(1);
              }}
              className="rounded-md bg-[#f4f5f7] px-3 py-2 text-xs outline-none"
            >
              <option value="All">All countries</option>
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <select
              value={rating}
              onChange={(e) => {
                setRating(e.target.value);
                setPage(1);
              }}
              className="rounded-md bg-[#f4f5f7] px-3 py-2 text-xs outline-none"
            >
              <option value="All">All ratings</option>
              <option value="4.5">4.5+</option>
              <option value="4">4.0+</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-md bg-[#f4f5f7] px-3 py-2 text-xs outline-none"
            >
              <option value="rating">Top rated</option>
              <option value="sales">Most sales</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-xs">

              <thead className="border-b border-gray-100 text-gray-500">
                <tr>
                  <th className="px-2 py-3">#</th>
                  <th className="px-2 py-3">Seller</th>
                  <th className="px-2 py-3">Country</th>
                  <th className="px-2 py-3">Sales</th>
                  <th className="px-2 py-3">Rating</th>
                  <th className="px-2 py-3">Reviews</th>
                  <th className="px-2 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {visible.map((seller, i) => (
                  <tr
                    key={seller.id}
                    onClick={() => setSelected(seller)}
                    className="cursor-pointer border-b border-gray-50 hover:bg-gray-50"
                  >
                    <td className="px-2 py-3 text-gray-400">
                      {String(
                        (currentPage - 1) * pageSize + i + 1
                      ).padStart(2, "0")}
                    </td>

                    <td className="px-2 py-3 font-medium">
                      {seller.name}
                    </td>

                    <td className="px-2 py-3">
                      {seller.country}
                    </td>

                    <td className="px-2 py-3">
                      {seller.sales.toLocaleString()}
                    </td>

                    <td className="px-2 py-3">
                      <span className="inline-flex items-center gap-1">
                        <Star
                          size={12}
                          className="fill-amber-400 text-amber-400"
                        />
                        {seller.rating.toFixed(1)}
                      </span>
                    </td>

                    <td className="px-2 py-3">
                      {seller.reviews}
                    </td>

                    <td className="px-2 py-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[10px] ${
                          seller.status === "Verified"
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {seller.status === "Verified" && (
                          <ShieldCheck size={11} />
                        )}
                        {seller.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {visible.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-10 text-center text-gray-400"
                    >
                      No sellers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>{filtered.length} sellers found</span>

            <div className="flex items-center gap-3">
              <button
                disabled={currentPage === 1}
                onClick={() => setPage((p) => p - 1)}
                className="disabled:opacity-30"
              >
                <ChevronLeft size={17} />
              </button>

              <span>
                {currentPage} / {totalPages}
              </span>

              <button
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="disabled:opacity-30"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* Review Information */}
        <div className="rounded-lg bg-white p-4">
          <div className="flex items-start gap-3">
            <MessageSquare
              size={18}
              className="mt-0.5 text-[#6B9638]"
            />

            <div>
              <h2 className="text-sm font-semibold">
                Buyer Reviews
              </h2>

              <p className="mt-1 text-xs leading-5 text-gray-500">
                Only buyers with completed purchases can rate a seller
                or leave a review. Ratings are linked to verified
                transactions.
              </p>
            </div>
          </div>
        </div>

        <p className="text-center text-[10px] text-gray-400">
          Seller information and ratings shown are demonstration data.
        </p>
      </div>

      {/* Seller Profile Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">

            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold">
                  {selected.name}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Seller ID #{String(selected.id).padStart(3, "0")}
                </p>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="rounded-md p-1 text-gray-500 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">

              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-gray-500">Country</p>
                <p className="mt-1 font-semibold">
                  {selected.country}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-gray-500">Sales</p>
                <p className="mt-1 font-semibold">
                  {selected.sales.toLocaleString()}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-gray-500">Rating</p>
                <p className="mt-1 flex items-center gap-1 font-semibold">
                  {selected.rating.toFixed(1)} / 5
                  <Star
                    size={12}
                    className="fill-amber-400 text-amber-400"
                  />
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-gray-500">Reviews</p>
                <p className="mt-1 font-semibold">
                  {selected.reviews}
                </p>
              </div>

            </div>

            <div className="mt-4 rounded-lg bg-gray-50 p-3">
              <p className="text-xs font-semibold">
                Seller status
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {selected.status}
              </p>
            </div>

            <p className="mt-4 text-xs leading-5 text-gray-500">
              Review history and individual buyer feedback will
              appear here once verified purchases and reviews are
              connected to the marketplace.
            </p>

            <button
              onClick={() => setSelected(null)}
              className="mt-5 w-full rounded-md bg-[#6B9638] py-2.5 text-xs font-medium text-white hover:bg-[#5b812f]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
