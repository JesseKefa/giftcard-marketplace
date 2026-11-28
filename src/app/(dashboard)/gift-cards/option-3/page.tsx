
"use client";

import { useMemo, useState } from "react";

type Card = {
  id: string;
  name: string;
  type: string;
  level: string;
  value: number;
  price: number;
  seller: string;
  rating: string;
  status: "Available" | "Used" | "Pending";
  country: string;
  state: string;
  city: string;
  currency: string;
  issuer: string;
  valid: number;
  database: string;
};

const cardNames = [
  "Amazon",
  "Steam",
  "Google Play",
  "Apple",
  "PlayStation",
  "Xbox",
  "Netflix",
  "Spotify",
  "Razer Gold",
  "Walmart",
];

const countries = [
  { country: "United States", state: "California", city: "Los Angeles", currency: "USD" },
  { country: "United Kingdom", state: "England", city: "London", currency: "GBP" },
  { country: "Kenya", state: "Nairobi County", city: "Nairobi", currency: "KES" },
  { country: "Canada", state: "Ontario", city: "Toronto", currency: "CAD" },
  { country: "Germany", state: "Berlin", city: "Berlin", currency: "EUR" },
  { country: "Australia", state: "New South Wales", city: "Sydney", currency: "AUD" },
];

const cards: Card[] = Array.from({ length: 90 }, (_, i) => {
  const location = countries[i % countries.length];
  const name = cardNames[i % cardNames.length];
  const value = [10, 20, 25, 50, 100][i % 5];

  return {
    id: String(100000 + ((i * 7919 + 2345) % 900000)),
    name,
    type: i % 2 === 0 ? "Digital" : "Physical",
    level: `Level ${((i % 10) + 1).toString().padStart(2, "0")}`,
    value,
    price: value * 0.92,
    seller: ["Patrick Stash", "Official Store", "Gift Hub"][i % 3],
    rating: ["5.0", "4.9", "4.8", "4.7"][i % 4],
    status: (["Available", "Pending", "Used"][i % 3]) as Card["status"],
    country: location.country,
    state: location.state,
    city: location.city,
    currency: location.currency,
    issuer: name,
    valid: [100, 99, 98, 97, 95][i % 5],
    database: i % 2 === 0 ? "Yes" : "No",
  };
});

const columns = [
  { label: "Serial", width: "7%" },
  { label: "Gift Card", width: "10%" },
  { label: "Type", width: "5%" },
  { label: "Level", width: "5%" },
  { label: "Value", width: "5%" },
  { label: "Price", width: "6%" },
  { label: "Purchased From", width: "7%" },
  { label: "Rating", width: "5%" },
  { label: "Status", width: "7%" },
  { label: "Country", width: "6%" },
  { label: "State", width: "5%" },
  { label: "City", width: "5%" },
  { label: "Currency", width: "5%" },
  { label: "Issuer", width: "7%" },
  { label: "Valid %", width: "5%" },
  { label: "Database", width: "5%" },
  { label: "Select", width: "5%" },
];

const PAGE_SIZE = 30;

export default function MyCardsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [countryFilter, setCountryFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);

  const filteredCards = useMemo(() => {
    const term = search.toLowerCase().trim();

    return cards.filter((card) => {
      const matchesSearch =
        !term ||
        Object.values(card).some((value) =>
          String(value).toLowerCase().includes(term)
        );

      const matchesStatus =
        statusFilter === "All" || card.status === statusFilter;

      const matchesCountry =
        countryFilter === "All" || card.country === countryFilter;

      const matchesType =
        typeFilter === "All" || card.type === typeFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCountry &&
        matchesType
      );
    });
  }, [search, statusFilter, countryFilter, typeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredCards.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageCards = filteredCards.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const pageIds = pageCards.map((card) => card.id);
  const allPageSelected =
    pageIds.length > 0 &&
    pageIds.every((id) => selected.includes(id));

  function toggleCard(id: string) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function togglePage() {
    if (allPageSelected) {
      setSelected((current) =>
        current.filter((id) => !pageIds.includes(id))
      );
    } else {
      setSelected((current) =>
        Array.from(new Set([...current, ...pageIds]))
      );
    }
  }

  function resetFilters() {
    setSearch("");
    setStatusFilter("All");
    setCountryFilter("All");
    setTypeFilter("All");
    setPage(1);
  }

  const statusStyle = (status: Card["status"]) => {
    if (status === "Available") {
      return "bg-green-100 text-green-700";
    }
    if (status === "Pending") {
      return "bg-amber-100 text-amber-700";
    }
    return "bg-gray-100 text-gray-600";
  };

  return (
    <main className="w-full min-w-0 space-y-5 pb-10">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500">Gift Cards</p>
          <h1 className="text-2xl font-bold text-gray-800">My Cards</h1>
          <p className="mt-1 text-sm text-gray-500">
            Your purchased and collected gift cards.
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm">
          <span className="text-gray-500">Total cards: </span>
          <span className="font-bold text-gray-800">{cards.length}</span>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          {
            label: "Total Cards",
            value: cards.length,
          },
          {
            label: "Available",
            value: cards.filter((card) => card.status === "Available").length,
          },
          {
            label: "Pending",
            value: cards.filter((card) => card.status === "Pending").length,
          },
          {
            label: "Used",
            value: cards.filter((card) => card.status === "Used").length,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-gray-200 bg-white p-4"
          >
            <p className="text-xs text-gray-500">{item.label}</p>
            <p className="mt-1 text-xl font-bold text-gray-800">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* FILTERS */}
      <section className="rounded-lg border border-gray-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-800">Filter My Cards</h2>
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
            placeholder="Search serial, card, country..."
            className="min-w-0 rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-green-600"
          />

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-green-600"
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Pending">Pending</option>
            <option value="Used">Used</option>
          </select>

          <select
            value={countryFilter}
            onChange={(e) => {
              setCountryFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-green-600"
          >
            <option value="All">All Countries</option>
            {countries.map((item) => (
              <option key={item.country} value={item.country}>
                {item.country}
              </option>
            ))}
          </select>

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-green-600"
          >
            <option value="All">All Types</option>
            <option value="Digital">Digital</option>
            <option value="Physical">Physical</option>
          </select>
        </div>
      </section>

      {/* TABLE INFORMATION */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-gray-500">
          Showing {filteredCards.length === 0 ? 0 : startIndex + 1}–
          {Math.min(startIndex + PAGE_SIZE, filteredCards.length)} of{" "}
          {filteredCards.length} cards
        </p>

        <p className="text-xs font-medium text-green-700">
          {selected.length} selected
        </p>
      </div>

      {/* TABLE */}
      <div className="w-full min-w-0">
        <table className="w-full table-fixed border-collapse text-left text-[10px] leading-tight sm:text-[11px]">
          <colgroup>
            {columns.map((column) => (
              <col key={column.label} style={{ width: column.width }} />
            ))}
          </colgroup>

          <thead>
            <tr className="bg-[#6B9638] text-white">
              {columns.map((column) => (
                <th
                  key={column.label}
                  className={`px-1 py-3 font-semibold ${
                    column.label === "Select" ? "text-center" : ""
                  }`}
                >
                  {column.label === "Select" ? (
                    <input
                      type="checkbox"
                      checked={allPageSelected}
                      onChange={togglePage}
                      className="h-4 w-4 cursor-pointer accent-white"
                      aria-label="Select all cards on this page"
                    />
                  ) : (
                    <span className="block break-words">
                      {column.label}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {pageCards.map((card, index) => (
              <tr
                key={card.id}
                className={`border-b border-gray-200 ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-green-50`}
              >
                <td className="break-all px-1 py-3 font-semibold text-gray-700">
                  {card.id}
                </td>
                <td className="break-words px-1 py-3 font-semibold text-gray-800">
                  {card.name}
                </td>
                <td className="break-words px-1 py-3 text-gray-600">
                  {card.type}
                </td>
                <td className="break-words px-1 py-3 text-gray-600">
                  {card.level}
                </td>
                <td className="break-words px-1 py-3 text-gray-700">
                  {card.value}
                </td>
                <td className="break-words px-1 py-3 text-gray-700">
                  {card.currency} {card.price.toFixed(2)}
                </td>
                <td className="break-words px-1 py-3 text-gray-600">
                  {card.seller}
                </td>
                <td className="px-1 py-3 text-gray-600">
                  {card.rating}
                </td>
                <td className="px-1 py-3">
                  <span
                    className={`inline-block rounded px-1 py-1 text-[9px] font-semibold ${statusStyle(
                      card.status
                    )}`}
                  >
                    {card.status}
                  </span>
                </td>
                <td className="break-words px-1 py-3 text-gray-600">
                  {card.country}
                </td>
                <td className="break-words px-1 py-3 text-gray-600">
                  {card.state}
                </td>
                <td className="break-words px-1 py-3 text-gray-600">
                  {card.city}
                </td>
                <td className="break-words px-1 py-3 text-gray-600">
                  {card.currency}
                </td>
                <td className="break-words px-1 py-3 text-gray-600">
                  {card.issuer}
                </td>
                <td className="px-1 py-3 text-gray-600">
                  {card.valid}%
                </td>
                <td className="px-1 py-3 text-gray-600">
                  {card.database}
                </td>
                <td className="bg-green-50 px-1 py-3 text-center">
                  <input
                    type="checkbox"
                    checked={selected.includes(card.id)}
                    onChange={() => toggleCard(card.id)}
                    className="h-5 w-5 cursor-pointer accent-green-700"
                    aria-label={`Select card ${card.id}`}
                  />
                </td>
              </tr>
            ))}

            {pageCards.length === 0 && (
              <tr>
                <td
                  colSpan={17}
                  className="bg-white px-4 py-12 text-center text-sm text-gray-500"
                >
                  No cards match your filters.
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
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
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
                    : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {number}
              </button>
            )
          )}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setPage((current) => current + 1)}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      {/* SELECTION FOOTER */}
      {selected.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-green-200 bg-green-50 p-4">
          <p className="text-sm font-semibold text-green-800">
            {selected.length} card{selected.length === 1 ? "" : "s"} selected
          </p>

          <button
            onClick={() => setSelected([])}
            className="rounded-md border border-green-700 px-4 py-2 text-xs font-semibold text-green-800 hover:bg-green-100"
          >
            Clear Selection
          </button>
        </div>
      )}
    </main>
  );
}
