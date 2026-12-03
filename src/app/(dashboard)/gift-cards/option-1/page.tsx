
"use client";

import { useMemo, useState } from "react";

import {
  Search,
  RotateCcw,
  ChevronDown,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

import { addItemsToCart } from "@/lib/cart";

type GiftCard = {
  id: string;
  sku: string;
  brand: string;
  denomination: number;
  price: number;
  seller: string;
  rating: number;
  reviews: number;
  stock: number;
  region: string;
  currency: string;
  delivery: "Digital" | "Physical";
  offerExpires: string;
  sellerStatus: "Demo listing";
  vendor: string;
  level: string;
  country: string;
  city: string;
  state: string;
  postalRegion: string;
  info: string;
};

const sellers = [
  "VelvetVault", "PixelHarbor", "GoldenCircuit",
  "NorthstarGoods", "BlueOakExchange", "MintDistrict",
  "UrbanRelic", "CopperCloud", "RareFindsCo",
  "EvergreenMarket", "LunarCollective", "SilverFoxTrading",
  "TheCardFoundry", "NeonBazaar", "PrimeLoot",
  "MapleAndMain", "AtlasExchange", "MidnightMerchants",
  "VaultAndVine", "ElectricAvenue", "OpalDistrict",
  "ChromeCove", "SundayTreasury", "WildflowerExchange",
  "CloudNineGoods", "MonarchMarket", "VelvetCompass",
  "GoldenPavilion", "DriftwoodDigital", "CinderAndStone",
  "BlueHorizonTrade", "LuckyLantern", "TheGildedShelf",
  "JuniperJunction", "OrbitOutpost", "CrescentCollective",
  "SundaySupply", "HoneycombExchange", "RedwoodReserve",
  "SilverlineMarket", "MosaicMerchants", "GoldenHourGoods",
  "PaperMoonTrading", "WestwardVault", "TheNoblePixel",
  "MaisonDigitale", "NordicNest", "PixelPalace",
  "TheAmberRoom", "CobaltCollective",
];

const brands = [
  "Amazon", "eBay", "Steam", "Google Play", "Apple",
  "PlayStation", "Xbox", "Netflix", "Spotify",
  "Razer Gold", "Walmart",
];

const vendors = ["Amazon", "eBay"];

const denominations = [
  10, 20, 25, 50, 75, 100, 150, 200,
];

const locations = [
  { country: "USA", city: "New York", state: "New York", region: "US-EAST" },
  { country: "USA", city: "Los Angeles", state: "California", region: "US-WEST" },
  { country: "USA", city: "Chicago", state: "Illinois", region: "US-CENTRAL" },
  { country: "USA", city: "Houston", state: "Texas", region: "US-SOUTH" },
  { country: "USA", city: "Miami", state: "Florida", region: "US-SOUTH" },
  { country: "USA", city: "Seattle", state: "Washington", region: "US-WEST" },
  { country: "Canada", city: "Toronto", state: "Ontario", region: "CA-EAST" },
  { country: "Canada", city: "Vancouver", state: "British Columbia", region: "CA-WEST" },
  { country: "Canada", city: "Montreal", state: "Quebec", region: "CA-EAST" },
  { country: "UK", city: "London", state: "England", region: "UK-SOUTH" },
  { country: "UK", city: "Manchester", state: "England", region: "UK-NORTH" },
  { country: "Germany", city: "Berlin", state: "Berlin", region: "DE-EAST" },
  { country: "Germany", city: "Munich", state: "Bavaria", region: "DE-SOUTH" },
  { country: "France", city: "Paris", state: "Île-de-France", region: "FR-NORTH" },
  { country: "France", city: "Lyon", state: "Auvergne-Rhône-Alpes", region: "FR-SOUTH" },
  { country: "Netherlands", city: "Amsterdam", state: "North Holland", region: "NL-WEST" },
  { country: "Sweden", city: "Stockholm", state: "Stockholm", region: "SE-EAST" },
  { country: "Spain", city: "Madrid", state: "Madrid", region: "ES-CENTRAL" },
  { country: "Italy", city: "Milan", state: "Lombardy", region: "IT-NORTH" },
  { country: "Japan", city: "Tokyo", state: "Tokyo", region: "JP-EAST" },
  { country: "Singapore", city: "Singapore", state: "Singapore", region: "SG-CENTRAL" },
  { country: "Australia", city: "Sydney", state: "New South Wales", region: "AU-EAST" },
];

const levels = ["Gold", "Classic", "Company"];

const inputClass =
  "mt-1.5 h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none transition focus:border-[#8FBD56] focus:ring-2 focus:ring-[#8FBD56]/20";

const sampleCards: GiftCard[] = Array.from(
  { length: 1200 },
  (_, i) => {
    const denomination = denominations[i % denominations.length];
    const location = locations[(i * 7) % locations.length];
    const seller = sellers[i % sellers.length];
    const rating = Number((4.2 + ((i * 13) % 9) / 10).toFixed(1));

    const month = String((i % 12) + 1).padStart(2, "0");
    const year = String(27 + Math.floor(i / 144));

    return {
      id: `PS-${String(i + 1).padStart(4, "0")}`,
      sku: `GC-${String(100000 + i * 17).slice(-6)}`,
      brand: brands[i % brands.length],
      denomination,
      price: Number((denomination * (0.82 + (i % 10) / 100)).toFixed(2)),
      seller,
      rating,
      reviews: 25 + ((i * 37) % 950),
      stock: (i % 15) + 1,
      region: location.country,
      currency: "USD",
      delivery: i % 4 === 0 ? "Physical" : "Digital",
      offerExpires: `${month}/${year}`,
      sellerStatus: "Demo listing",
      vendor: vendors[i % vendors.length],
      level: levels[i % levels.length],
      country: location.country,
      city: location.city,
      state: location.state,
      postalRegion: location.region,
      info:
        i % 4 === 0
          ? "Physical delivery"
          : "Digital delivery",
    };
  }
);

export default function BuyCardsPage() {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [searchText, setSearchText] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const perPage = 30;

  const unique = (values: string[]) =>
    [...new Set(values)].sort();

  const dropdowns = [
    { label: "Seller / DB", name: "seller", options: sellers },
    { label: "Gift Card Brand", name: "brand", options: brands },
    { label: "Vendor", name: "vendor", options: vendors },
    { label: "Seller Level", name: "level", options: levels },
    { label: "Country", name: "country", options: unique(locations.map((x) => x.country)) },
    { label: "City", name: "city", options: unique(locations.map((x) => x.city)) },
    { label: "State / Province", name: "state", options: unique(locations.map((x) => x.state)) },
    { label: "Delivery", name: "delivery", options: ["Digital", "Physical"] },
    { label: "Value", name: "denomination", options: denominations.map(String) },
    { label: "Seller Rating", name: "rating", options: ["5 Stars", "4+ Stars", "3+ Stars"] },
  ];

  const filteredCards = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    return sampleCards.filter((card) => {
      if (filters.seller && card.seller !== filters.seller) return false;
      if (filters.brand && card.brand !== filters.brand) return false;
      if (filters.vendor && card.vendor !== filters.vendor) return false;
      if (filters.level && card.level !== filters.level) return false;
      if (filters.country && card.country !== filters.country) return false;
      if (filters.city && card.city !== filters.city) return false;
      if (filters.state && card.state !== filters.state) return false;
      if (filters.delivery && card.delivery !== filters.delivery) return false;

      if (
        filters.denomination &&
        card.denomination !== Number(filters.denomination)
      ) return false;

      if (filters.rating === "5 Stars" && card.rating < 5) return false;
      if (filters.rating === "4+ Stars" && card.rating < 4) return false;
      if (filters.rating === "3+ Stars" && card.rating < 3) return false;

      if (priceFrom && card.price < Number(priceFrom)) return false;
      if (priceTo && card.price > Number(priceTo)) return false;

      if (query) {
        const searchable = [
          card.id, card.sku, card.brand, card.seller,
          card.vendor, card.country, card.city, card.state,
        ].join(" ").toLowerCase();

        if (!searchable.includes(query)) return false;
      }

      return true;
    });
  }, [filters, priceFrom, priceTo, searchText]);

  const totalPages = Math.max(1, Math.ceil(filteredCards.length / perPage));
  const currentPage = Math.min(page, totalPages);

  const pageCards = filteredCards.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const allOnPageSelected =
    pageCards.length > 0 &&
    pageCards.every((card) => selected.includes(card.id));

  function updateFilter(name: string, value: string) {
    setFilters((current) => ({ ...current, [name]: value }));
    setPage(1);
  }

  function toggleCard(id: string) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function togglePageSelection() {
    if (allOnPageSelected) {
      setSelected((current) =>
        current.filter((id) => !pageCards.some((card) => card.id === id))
      );
    } else {
      setSelected((current) => [
        ...new Set([...current, ...pageCards.map((card) => card.id)]),
      ]);
    }
  }

  function resetFilters() {
    setFilters({});
    setPriceFrom("");
    setPriceTo("");
    setSearchText("");
    setPage(1);
  }

  function addToCart() {
    const selectedProducts = sampleCards
      .filter((card) => selected.includes(card.id))
      .map((card) => ({
        id: card.id,
        brand: card.brand,
        denomination: card.denomination,
        price: card.price,
        seller: card.seller,
        rating: card.rating,
        stock: card.stock,
        region: card.region,
        currency: card.currency,
        delivery: card.delivery,
      }));

    addItemsToCart(selectedProducts);
    setSelected([]);
  }

  const columns = [
    "DB / Seller",
    "SKU",
    "EXP",
    "Verified",
    "Vendor",
    "Level",
    "Country",
    "City",
    "Delivery",
    "State",
    "Postal Region",
    "INFO",
    "Price",
    "Value",
    "Stock",
    "Select",
  ];

  return (
    <div className="w-full min-w-0 space-y-7">
      <section>
        <h1 className="text-2xl font-bold text-gray-900">Buy Cards</h1>
        <p className="mt-1 text-sm text-gray-500">
          Browse gift cards from marketplace sellers.
        </p>
      </section>

      <section className="w-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">Search Filters</h2>
            <p className="mt-1 text-xs text-gray-500">
              Filter by seller, vendor, location, value and delivery.
            </p>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#6B9638]"
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
          }}
        >
          <label className="mb-4 block text-sm font-medium text-gray-700">
            Search listings
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-3.5 text-gray-400"
              />
              <input
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setPage(1);
                }}
                placeholder="Search SKU, brand, seller, country or city..."
                className={`${inputClass} pl-9`}
              />
            </div>
          </label>

          <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
            {dropdowns.map((field) => (
              <label
                key={field.name}
                className="text-sm font-medium text-gray-700"
              >
                {field.label}
                <div className="relative">
                  <select
                    value={filters[field.name] || ""}
                    onChange={(e) => updateFilter(field.name, e.target.value)}
                    className={`${inputClass} appearance-none pr-9`}
                  >
                    <option value="">All / Any</option>
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-4 text-gray-400"
                  />
                </div>
              </label>
            ))}

            <label className="text-sm font-medium text-gray-700">
              Price From
              <input
                type="number"
                min="0"
                value={priceFrom}
                onChange={(e) => {
                  setPriceFrom(e.target.value);
                  setPage(1);
                }}
                placeholder="Minimum price"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-gray-700">
              Price To
              <input
                type="number"
                min="0"
                value={priceTo}
                onChange={(e) => {
                  setPriceTo(e.target.value);
                  setPage(1);
                }}
                placeholder="Maximum price"
                className={inputClass}
              />
            </label>
          </div>

          <div className="mt-6 flex justify-end border-t border-gray-100 pt-5">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-md bg-[#6B9638] px-7 py-3 text-sm font-semibold text-white hover:bg-[#587d2e]"
            >
              <Search size={16} />
              Search Cards
            </button>
          </div>
        </form>
      </section>

      <section className="w-full min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
          <div>
            <h2 className="font-semibold text-gray-900">Available Cards</h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredCards.length.toLocaleString()} listings found ·{" "}
              {selected.length} selected · Page {currentPage} of {totalPages}
            </p>
          </div>

          <button
            type="button"
            onClick={addToCart}
            disabled={selected.length === 0}
            className="flex items-center gap-2 rounded-md bg-[#6B9638] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#587d2e] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingCart size={16} />
            Add Selected ({selected.length})
          </button>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1500px] border-collapse text-xs">
            <thead className="bg-gray-50 text-[10px] uppercase tracking-tight text-gray-500">
              <tr>
                {columns.map((column, index) => (
                  <th
                    key={column}
                    className={`whitespace-nowrap px-3 py-4 text-center font-semibold ${
                      index === 15 ? "bg-[#eaf2df]" : ""
                    }`}
                  >
                    {index === 15 ? (
                      <div className="flex flex-col items-center gap-2">
                        <span>Select</span>
                        <input
                          type="checkbox"
                          checked={allOnPageSelected}
                          onChange={togglePageSelection}
                          aria-label="Select all listings on this page"
                          className="h-4 w-4 cursor-pointer accent-[#6B9638]"
                        />
                      </div>
                    ) : column}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {pageCards.map((item) => (
                <tr
                  key={item.id}
                  className={`transition hover:bg-gray-50 ${
                    selected.includes(item.id) ? "bg-[#8FBD56]/10" : ""
                  }`}
                >
                  <td className="whitespace-nowrap px-3 py-4">
                    <div className="font-semibold text-gray-800">
                      {item.seller}
                    </div>
                    <div className="mt-1 text-[10px] text-gray-400">
                      ★ {item.rating.toFixed(1)} · {item.reviews} reviews
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center text-gray-500">
                    {item.sku}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center">
                    {item.offerExpires}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center">
                    <span className="rounded bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-700">
                      DEMO
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center font-medium">
                    {item.vendor}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center">
                    {item.level}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center">
                    {item.country}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center">
                    {item.city}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center">
                    {item.delivery}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center">
                    {item.state}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center text-gray-500">
                    {item.postalRegion}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center text-gray-500">
                    {item.info}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center font-semibold text-gray-900">
                    ${item.price.toFixed(2)}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center">
                    ${item.denomination.toFixed(2)}
                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-center">
                    {item.stock}
                  </td>

                  <td className="bg-[#f2f7eb] px-3 py-4 text-center">
                    <input
                      type="checkbox"
                      checked={selected.includes(item.id)}
                      onChange={() => toggleCard(item.id)}
                      aria-label={`Select ${item.brand} gift card`}
                      className="h-4 w-4 cursor-pointer accent-[#6B9638]"
                    />
                  </td>
                </tr>
              ))}

              {pageCards.length === 0 && (
                <tr>
                  <td
                    colSpan={16}
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No gift cards match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 px-5 py-4">
          <p className="text-xs text-gray-500">
            Showing{" "}
            {filteredCards.length === 0
              ? 0
              : (currentPage - 1) * perPage + 1}
            –
            {Math.min(currentPage * perPage, filteredCards.length)} of{" "}
            {filteredCards.length.toLocaleString()} listings
          </p>

          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage(1)}
              className="rounded-md border border-gray-200 px-2 py-2 text-xs text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              First
            </button>

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (number) => (
                <button
                  key={number}
                  type="button"
                  onClick={() => setPage(number)}
                  className={`h-9 min-w-9 rounded-md px-2 text-xs ${
                    currentPage === number
                      ? "bg-[#6B9638] text-white"
                      : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {number}
                </button>
              )
            )}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() =>
                setPage((p) => Math.min(totalPages, p + 1))
              }
              className="rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage(totalPages)}
              className="rounded-md border border-gray-200 px-2 py-2 text-xs text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              Last
            </button>
          </div>
        </div>
      </section>

      <div className="flex items-start gap-2 rounded-lg border border-amber-100 bg-amber-50 p-3 text-xs text-amber-800">
        <ShieldCheck size={17} className="mt-0.5 shrink-0" />
        <p>
          These are generated demonstration listings. Seller reviews, stock,
          prices, and listing statuses are not real verification or inventory.
          Do not accept payment for a listing until the gift card has been
          independently checked and its balance confirmed.
        </p>
      </div>
    </div>
  );
}
