
"use client";

import { useMemo, useState } from "react";

import {
  Search,
  RotateCcw,
  ChevronDown,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { addItemsToCart } from "@/lib/cart";

type GiftCard = {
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
};

const sellers = [
  "VelvetVault",
  "PixelHarbor",
  "GoldenCircuit",
  "NorthstarGoods",
  "BlueOakExchange",
  "MintDistrict",
  "UrbanRelic",
  "CopperCloud",
  "RareFindsCo",
  "EvergreenMarket",
  "LunarCollective",
  "SilverFoxTrading",
  "TheCardFoundry",
  "NeonBazaar",
  "PrimeLoot",
  "MapleAndMain",
  "AtlasExchange",
  "MidnightMerchants",
  "VaultAndVine",
  "ElectricAvenue",
  "OpalDistrict",
  "ChromeCove",
  "SundayTreasury",
  "WildflowerExchange",
  "CloudNineGoods",
  "MonarchMarket",
  "VelvetCompass",
  "GoldenPavilion",
  "DriftwoodDigital",
  "CinderAndStone",
  "BlueHorizonTrade",
  "LuckyLantern",
  "TheGildedShelf",
  "JuniperJunction",
  "OrbitOutpost",
  "CrescentCollective",
  "SundaySupply",
  "HoneycombExchange",
  "RedwoodReserve",
  "SilverlineMarket",
  "MosaicMerchants",
  "GoldenHourGoods",
  "PaperMoonTrading",
  "WestwardVault",
  "TheNoblePixel",
  "MaisonDigitale",
  "NordicNest",
  "PixelPalace",
  "TheAmberRoom",
  "CobaltCollective",
];

const brands = [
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

const denominations = [
  10,
  20,
  25,
  50,
  75,
  100,
  150,
  200,
];

const regions = [
  "USA",
  "UK",
  "Canada",
  "Germany",
  "France",
  "Sweden",
];

const sampleCards: GiftCard[] = Array.from(
  { length: 60 },
  (_, i) => {
    const denomination =
      denominations[i % denominations.length];

    return {
      id: `PS-${String(i + 1).padStart(3, "0")}`,
      brand: brands[i % brands.length],
      denomination,
      price: Number(
        (denomination * 0.9).toFixed(2)
      ),
      seller: sellers[i % sellers.length],
      rating: Number(
        (4.5 + (i % 5) * 0.1).toFixed(1)
      ),
      stock: (i % 8) + 1,
      region: regions[i % regions.length],
      currency: "USD",
      delivery: i % 2 === 0 ? "Digital" : "Physical",
    };
  }
);

const inputClass =
  "mt-1.5 h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none transition focus:border-[#8FBD56] focus:ring-2 focus:ring-[#8FBD56]/20";

export default function BuyCardsPage() {
  const [filters, setFilters] = useState<
    Record<string, string>
  >({});

  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");

  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const perPage = 15;

  const dropdowns = [
    {
      label: "Gift Card Brand",
      name: "brand",
      options: brands,
    },
    {
      label: "Product Type",
      name: "delivery",
      options: ["Digital", "Physical"],
    },
    {
      label: "Seller",
      name: "seller",
      options: sellers,
    },
    {
      label: "Region",
      name: "region",
      options: regions,
    },
    {
      label: "Denomination",
      name: "denomination",
      options: denominations.map(String),
    },
    {
      label: "Seller Rating",
      name: "rating",
      options: [
        "5 Stars",
        "4+ Stars",
        "3+ Stars",
      ],
    },
    {
      label: "Currency",
      name: "currency",
      options: ["USD"],
    },
  ];

  const filteredCards = useMemo(() => {
    return sampleCards.filter((card) => {
      if (
        filters.brand &&
        card.brand !== filters.brand
      ) {
        return false;
      }

      if (
        filters.delivery &&
        card.delivery !== filters.delivery
      ) {
        return false;
      }

      if (
        filters.seller &&
        card.seller !== filters.seller
      ) {
        return false;
      }

      if (
        filters.region &&
        card.region !== filters.region
      ) {
        return false;
      }

      if (
        filters.denomination &&
        card.denomination !==
          Number(filters.denomination)
      ) {
        return false;
      }

      if (
        filters.currency &&
        card.currency !== filters.currency
      ) {
        return false;
      }

      if (
        filters.rating === "5 Stars" &&
        card.rating < 5
      ) {
        return false;
      }

      if (
        filters.rating === "4+ Stars" &&
        card.rating < 4
      ) {
        return false;
      }

      if (
        filters.rating === "3+ Stars" &&
        card.rating < 3
      ) {
        return false;
      }

      if (
        priceFrom &&
        card.price < Number(priceFrom)
      ) {
        return false;
      }

      if (
        priceTo &&
        card.price > Number(priceTo)
      ) {
        return false;
      }

      return true;
    });
  }, [filters, priceFrom, priceTo]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCards.length / perPage)
  );

  const currentPage = Math.min(page, totalPages);

  const pageCards = filteredCards.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const allOnPageSelected =
    pageCards.length > 0 &&
    pageCards.every((card) =>
      selected.includes(card.id)
    );

  function updateFilter(
    name: string,
    value: string
  ) {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }));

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
        current.filter(
          (id) =>
            !pageCards.some(
              (card) => card.id === id
            )
        )
      );
    } else {
      setSelected((current) => [
        ...new Set([
          ...current,
          ...pageCards.map((card) => card.id),
        ]),
      ]);
    }
  }

  function resetFilters() {
    setFilters({});
    setPriceFrom("");
    setPriceTo("");
    setPage(1);
  }

  function addToCart() {
    const selectedProducts = sampleCards
      .filter((card) =>
        selected.includes(card.id)
      )
      .map((card) => ({
        ...card,
      }));

    addItemsToCart(selectedProducts);

    setSelected([]);
  }

  const columns = [
    "Product ID",
    "Gift Card",
    "Type",
    "Value",
    "Price",
    "Seller",
    "Rating",
    "Stock",
    "Region",
    "Currency",
    "Select",
  ];

  return (
    <div className="w-full min-w-0 space-y-7">

      {/* PAGE HEADING */}
      <section>
        <h1 className="text-2xl font-bold text-gray-900">
          Buy Gift Cards
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Browse available gift cards and find the
          right offer.
        </p>
      </section>

      {/* FILTER PANEL */}
      <section className="w-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

        <div className="mb-5 flex items-center justify-between">

          <div>
            <h2 className="font-semibold text-gray-900">
              Search Filters
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Refine your search using the options below.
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
          <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">

            {dropdowns.map((field) => (
              <label
                key={field.name}
                className="text-sm font-medium text-gray-700"
              >
                {field.label}

                <div className="relative">

                  <select
                    value={
                      filters[field.name] || ""
                    }
                    onChange={(e) =>
                      updateFilter(
                        field.name,
                        e.target.value
                      )
                    }
                    className={`${inputClass} appearance-none pr-9`}
                  >
                    <option value="">
                      All / Any
                    </option>

                    {field.options.map((option) => (
                      <option
                        key={option}
                        value={option}
                      >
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

      {/* LISTINGS */}
      <section className="w-full min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">

          <div>
            <h2 className="font-semibold text-gray-900">
              Available Gift Cards
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {filteredCards.length} listings found ·{" "}
              {selected.length} selected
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

        {/* PRODUCT TABLE */}
        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[950px] border-collapse text-xs">

            <thead className="bg-gray-50 text-[10px] uppercase tracking-tight text-gray-500">

              <tr>
                {columns.map((column, index) => (
                  <th
                    key={column}
                    className={`px-3 py-4 text-center font-semibold ${
                      index === 10
                        ? "bg-[#eaf2df]"
                        : ""
                    }`}
                  >
                    {index === 10 ? (
                      <div className="flex flex-col items-center gap-2">

                        <span>Select</span>

                        <input
                          type="checkbox"
                          checked={allOnPageSelected}
                          onChange={togglePageSelection}
                          aria-label="Select all products on this page"
                          className="h-4 w-4 cursor-pointer accent-[#6B9638]"
                        />

                      </div>
                    ) : (
                      column
                    )}
                  </th>
                ))}
              </tr>

            </thead>

            <tbody className="divide-y divide-gray-100">

              {pageCards.map((item) => (
                <tr
                  key={item.id}
                  className={`transition hover:bg-gray-50 ${
                    selected.includes(item.id)
                      ? "bg-[#8FBD56]/10"
                      : ""
                  }`}
                >

                  <td className="px-3 py-4 text-center text-gray-500">
                    {item.id}
                  </td>

                  <td className="px-3 py-4 font-medium text-gray-900">
                    {item.brand} Gift Card
                  </td>

                  <td className="px-3 py-4 text-center">
                    {item.delivery}
                  </td>

                  <td className="px-3 py-4 text-center">
                    ${item.denomination}
                  </td>

                  <td className="px-3 py-4 text-center font-semibold">
                    ${item.price.toFixed(2)}
                  </td>

                  <td className="px-3 py-4">
                    {item.seller}
                  </td>

                  <td className="px-3 py-4 text-center">
                    ★ {item.rating.toFixed(1)}
                  </td>

                  <td className="px-3 py-4 text-center">
                    {item.stock}
                  </td>

                  <td className="px-3 py-4 text-center">
                    {item.region}
                  </td>

                  <td className="px-3 py-4 text-center">
                    {item.currency}
                  </td>

                  <td className="bg-[#f2f7eb] px-3 py-4 text-center">

                    <input
                      type="checkbox"
                      checked={selected.includes(item.id)}
                      onChange={() =>
                        toggleCard(item.id)
                      }
                      aria-label={`Select ${item.brand} gift card`}
                      className="h-4 w-4 cursor-pointer accent-[#6B9638]"
                    />

                  </td>

                </tr>
              ))}

              {pageCards.length === 0 && (
                <tr>
                  <td
                    colSpan={11}
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No gift cards match these filters.
                  </td>
                </tr>
              )}

            </tbody>
          </table>

        </div>

        {/* PAGINATION */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 px-5 py-4">

          <p className="text-xs text-gray-500">
            Showing{" "}
            {filteredCards.length === 0
              ? 0
              : (currentPage - 1) * perPage + 1}
            –
            {Math.min(
              currentPage * perPage,
              filteredCards.length
            )}{" "}
            of {filteredCards.length} listings
          </p>

          <div className="flex items-center gap-2">

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() =>
                setPage((p) => p - 1)
              }
              className="rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from(
              { length: totalPages },
              (_, i) => i + 1
            ).map((number) => (
              <button
                key={number}
                type="button"
                onClick={() => setPage(number)}
                className={`h-9 min-w-9 rounded-md px-3 text-sm ${
                  currentPage === number
                    ? "bg-[#6B9638] text-white"
                    : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {number}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() =>
                setPage((p) => p + 1)
              }
              className="rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>

          </div>
        </div>

      </section>

      <p className="text-xs text-gray-400">
        Demonstration catalogue only. Product availability,
        seller details and prices must be verified before
        purchases are enabled.
      </p>

    </div>
  );
}
