
"use client";

import { useMemo, useState } from "react";
import { ShoppingCart } from "lucide-react";

type Listing = {
  id: number;
  seller: string;
  country: string;
  category: string;
  cardClass: string;
  type: string;
  level: string;
  price: number;
  currency: string;
};

const countries = [
  "United States",
  "United Kingdom",
  "Kenya",
  "Canada",
  "Germany",
  "Australia",
  "France",
  "Japan",
];

const categories = [
  "Gaming",
  "Shopping",
  "Entertainment",
  "Technology",
  "Lifestyle",
];

const classes = ["Standard", "Premium", "Gold", "Platinum"];

const types = ["Digital", "Physical", "E-code"];

const sellers = [
  "Patrick Stash",
  "Gift Hub",
  "Digital Store",
  "Card World",
  "Official Seller",
  "Prime Deals",
];

const currencies: Record<string, string> = {
  "United States": "USD",
  "United Kingdom": "GBP",
  Kenya: "KES",
  Canada: "CAD",
  Germany: "EUR",
  Australia: "AUD",
  France: "EUR",
  Japan: "JPY",
};

const listings: Listing[] = Array.from({ length: 90 }, (_, i) => {
  const country = countries[i % countries.length];

  return {
    id: i + 1,
    seller: sellers[i % sellers.length],
    country,
    category: categories[i % categories.length],
    cardClass: classes[i % classes.length],
    type: types[i % types.length],
    level: `Level ${String((i % 10) + 1).padStart(2, "0")}`,
    price: [10, 15, 20, 25, 50, 75, 100][i % 7],
    currency: currencies[country],
  };
});

const PAGE_SIZE = 30;

export default function OptionFourPage() {
  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [classFilter, setClassFilter] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const [cart, setCart] = useState<number[]>([]);

  const filteredListings = useMemo(() => {
    const term = search.toLowerCase().trim();

    return listings.filter((listing) => {
      const matchesSearch =
        !term ||
        [
          listing.seller,
          listing.country,
          listing.category,
          listing.cardClass,
          listing.type,
          listing.level,
        ].some((value) => value.toLowerCase().includes(term));

      const matchesCountry =
        countryFilter === "All" || listing.country === countryFilter;

      const matchesCategory =
        categoryFilter === "All" || listing.category === categoryFilter;

      const matchesType =
        typeFilter === "All" || listing.type === typeFilter;

      const matchesClass =
        classFilter === "All" || listing.cardClass === classFilter;

      const matchesMin =
        minPrice === "" || listing.price >= Number(minPrice);

      const matchesMax =
        maxPrice === "" || listing.price <= Number(maxPrice);

      return (
        matchesSearch &&
        matchesCountry &&
        matchesCategory &&
        matchesType &&
        matchesClass &&
        matchesMin &&
        matchesMax
      );
    });
  }, [
    search,
    countryFilter,
    categoryFilter,
    typeFilter,
    classFilter,
    minPrice,
    maxPrice,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredListings.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const pageListings = filteredListings.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function resetFilters() {
    setSearch("");
    setCountryFilter("All");
    setCategoryFilter("All");
    setTypeFilter("All");
    setClassFilter("All");
    setMinPrice("");
    setMaxPrice("");
    setPage(1);
  }

  function buyListing(id: number) {
    setCart((current) =>
      current.includes(id) ? current : [...current, id]
    );
  }

  return (
    <main className="w-full min-w-0 space-y-5 pb-10">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500">Gift Cards</p>
          <h1 className="text-2xl font-bold text-gray-800">
            Gift Card Offers
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Browse available gift card offers from sellers.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700">
          <ShoppingCart size={17} />
          Cart
          <span className="rounded-full bg-green-100 px-2 py-0.5 font-semibold text-green-700">
            {cart.length}
          </span>
        </div>
      </div>

      {/* FILTERS */}
      <section className="rounded-lg border border-gray-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-800">
            Search and Filters
          </h2>

          <button
            onClick={resetFilters}
            className="text-xs font-medium text-green-700 hover:underline"
          >
            Reset filters
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search seller or gift card..."
            className="rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-green-600"
          />

          <select
            value={countryFilter}
            onChange={(e) => {
              setCountryFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
          >
            <option value="All">All Countries</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
          >
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            value={classFilter}
            onChange={(e) => {
              setClassFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
          >
            <option value="All">All Classes</option>
            {classes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
          >
            <option value="All">All Types</option>
            {types.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Minimum price"
            className="rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-green-600"
          />

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Maximum price"
            className="rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-green-600"
          />
        </div>
      </section>

      {/* TABLE INFO */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-gray-500">
          {filteredListings.length} offers found
        </p>
        <p className="text-xs text-gray-500">
          {cart.length} added to cart
        </p>
      </div>

      {/* LISTINGS TABLE */}
      <div className="w-full min-w-0">
        <table className="w-full table-fixed border-collapse text-left text-[11px]">
          <colgroup>
            <col style={{ width: "18%" }} />
            <col style={{ width: "16%" }} />
            <col style={{ width: "15%" }} />
            <col style={{ width: "12%" }} />
            <col style={{ width: "12%" }} />
            <col style={{ width: "10%" }} />
            <col style={{ width: "12%" }} />
            <col style={{ width: "15%" }} />
          </colgroup>

          <thead>
            <tr className="bg-[#6B9638] text-white">
              {[
                "Seller",
                "Country",
                "Category",
                "Class",
                "Type",
                "Level",
                "Price",
                "Buy",
              ].map((heading) => (
                <th key={heading} className="px-2 py-3 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {pageListings.map((listing, index) => {
              const isInCart = cart.includes(listing.id);

              return (
                <tr
                  key={listing.id}
                  className={`border-b border-gray-200 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-green-50`}
                >
                  <td className="break-words px-2 py-3 font-semibold text-gray-800">
                    {listing.seller}
                  </td>
                  <td className="break-words px-2 py-3 text-gray-600">
                    {listing.country}
                  </td>
                  <td className="break-words px-2 py-3 text-gray-600">
                    {listing.category}
                  </td>
                  <td className="break-words px-2 py-3 text-gray-600">
                    {listing.cardClass}
                  </td>
                  <td className="break-words px-2 py-3 text-gray-600">
                    {listing.type}
                  </td>
                  <td className="break-words px-2 py-3 text-gray-600">
                    {listing.level}
                  </td>
                  <td className="break-words px-2 py-3 font-semibold text-gray-800">
                    {listing.currency} {listing.price.toFixed(2)}
                  </td>
                  <td className="px-2 py-3">
                    <button
                      onClick={() => buyListing(listing.id)}
                      disabled={isInCart}
                      className="w-full rounded-md bg-[#6B9638] px-2 py-2 text-[10px] font-bold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-300"
                    >
                      {isInCart ? "Added" : "Buy"}
                    </button>
                  </td>
                </tr>
              );
            })}

            {pageListings.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="bg-white px-4 py-12 text-center text-sm text-gray-500"
                >
                  No offers match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-gray-500">
          Page {currentPage} of {totalPages}
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setPage((current) => current - 1)}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-xs disabled:opacity-40"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(
            (number) => (
              <button
                key={number}
                onClick={() => setPage(number)}
                className={`rounded-md px-3 py-2 text-xs font-semibold ${
                  currentPage === number
                    ? "bg-[#6B9638] text-white"
                    : "border border-gray-200 bg-white text-gray-700"
                }`}
              >
                {number}
              </button>
            )
          )}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setPage((current) => current + 1)}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-xs disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </main>
  );
}
