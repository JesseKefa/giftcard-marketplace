
"use client";

import { useMemo, useState } from "react";
import { Search, ShoppingCart, ChevronRight, Globe } from "lucide-react";

type Continent = "USA" | "Europe" | "Asia" | "Africa";

type Location = {
  name: string;
  continent: Continent;
  state?: string;
  country: string;
};

type Proxy = {
  id: number;
  ip: string;
  domain: string;
  state: string;
  city: string;
  ips: number;
  zip: string;
  speed: string;
  ping: number;
  type: string;
  added: string;
  price: number;
  currency: string;
  location: string;
  continent: Continent;
};

const locations: Location[] = [
  // USA
  
  // USA
  { name: "Alabama", continent: "USA", state: "Alabama", country: "United States" },
  { name: "Alaska", continent: "USA", state: "Alaska", country: "United States" },
  { name: "Arizona", continent: "USA", state: "Arizona", country: "United States" },
  { name: "Arkansas", continent: "USA", state: "Arkansas", country: "United States" },
  { name: "California", continent: "USA", state: "California", country: "United States" },
  { name: "Colorado", continent: "USA", state: "Colorado", country: "United States" },
  { name: "Connecticut", continent: "USA", state: "Connecticut", country: "United States" },
  { name: "Delaware", continent: "USA", state: "Delaware", country: "United States" },
  { name: "Florida", continent: "USA", state: "Florida", country: "United States" },
  { name: "Georgia", continent: "USA", state: "Georgia", country: "United States" },
  { name: "Hawaii", continent: "USA", state: "Hawaii", country: "United States" },
  { name: "Idaho", continent: "USA", state: "Idaho", country: "United States" },
  { name: "Illinois", continent: "USA", state: "Illinois", country: "United States" },
  { name: "Indiana", continent: "USA", state: "Indiana", country: "United States" },
  { name: "Iowa", continent: "USA", state: "Iowa", country: "United States" },
  { name: "Kansas", continent: "USA", state: "Kansas", country: "United States" },
  { name: "Kentucky", continent: "USA", state: "Kentucky", country: "United States" },
  { name: "Louisiana", continent: "USA", state: "Louisiana", country: "United States" },
  { name: "Maine", continent: "USA", state: "Maine", country: "United States" },
  { name: "Maryland", continent: "USA", state: "Maryland", country: "United States" },
  { name: "Massachusetts", continent: "USA", state: "Massachusetts", country: "United States" },
  { name: "Michigan", continent: "USA", state: "Michigan", country: "United States" },
  { name: "Minnesota", continent: "USA", state: "Minnesota", country: "United States" },
  { name: "Mississippi", continent: "USA", state: "Mississippi", country: "United States" },
  { name: "Missouri", continent: "USA", state: "Missouri", country: "United States" },
  { name: "Montana", continent: "USA", state: "Montana", country: "United States" },
  { name: "Nebraska", continent: "USA", state: "Nebraska", country: "United States" },
  { name: "Nevada", continent: "USA", state: "Nevada", country: "United States" },
  { name: "New Hampshire", continent: "USA", state: "New Hampshire", country: "United States" },
  { name: "New Jersey", continent: "USA", state: "New Jersey", country: "United States" },
  { name: "New Mexico", continent: "USA", state: "New Mexico", country: "United States" },
  { name: "New York", continent: "USA", state: "New York", country: "United States" },
  { name: "North Carolina", continent: "USA", state: "North Carolina", country: "United States" },
  { name: "North Dakota", continent: "USA", state: "North Dakota", country: "United States" },
  { name: "Ohio", continent: "USA", state: "Ohio", country: "United States" },
  { name: "Oklahoma", continent: "USA", state: "Oklahoma", country: "United States" },
  { name: "Oregon", continent: "USA", state: "Oregon", country: "United States" },
  { name: "Pennsylvania", continent: "USA", state: "Pennsylvania", country: "United States" },
  { name: "Rhode Island", continent: "USA", state: "Rhode Island", country: "United States" },
  { name: "South Carolina", continent: "USA", state: "South Carolina", country: "United States" },
  { name: "South Dakota", continent: "USA", state: "South Dakota", country: "United States" },
  { name: "Tennessee", continent: "USA", state: "Tennessee", country: "United States" },
  { name: "Texas", continent: "USA", state: "Texas", country: "United States" },
  { name: "Utah", continent: "USA", state: "Utah", country: "United States" },
  { name: "Vermont", continent: "USA", state: "Vermont", country: "United States" },
  { name: "Virginia", continent: "USA", state: "Virginia", country: "United States" },
  { name: "Washington", continent: "USA", state: "Washington", country: "United States" },
  { name: "West Virginia", continent: "USA", state: "West Virginia", country: "United States" },
  { name: "Wisconsin", continent: "USA", state: "Wisconsin", country: "United States" },
  { name: "Wyoming", continent: "USA", state: "Wyoming", country: "United States" },


  // EUROPE
  { name: "United Kingdom", continent: "Europe", country: "United Kingdom" },
  { name: "Germany", continent: "Europe", country: "Germany" },
  { name: "France", continent: "Europe", country: "France" },
  { name: "Netherlands", continent: "Europe", country: "Netherlands" },
  { name: "Switzerland", continent: "Europe", country: "Switzerland" },
  { name: "Spain", continent: "Europe", country: "Spain" },

  // ASIA
  { name: "Japan", continent: "Asia", country: "Japan" },
  { name: "Singapore", continent: "Asia", country: "Singapore" },
  { name: "South Korea", continent: "Asia", country: "South Korea" },
  { name: "India", continent: "Asia", country: "India" },
  { name: "Hong Kong", continent: "Asia", country: "Hong Kong" },
  { name: "Malaysia", continent: "Asia", country: "Malaysia" },

  // AFRICA
  { name: "Kenya", continent: "Africa", country: "Kenya" },
  { name: "South Africa", continent: "Africa", country: "South Africa" },
  { name: "Nigeria", continent: "Africa", country: "Nigeria" },
  { name: "Egypt", continent: "Africa", country: "Egypt" },
  { name: "Ghana", continent: "Africa", country: "Ghana" },
  { name: "Morocco", continent: "Africa", country: "Morocco" },
];

const cities: Record<string, string[]> = {
  California: ["Los Angeles", "San Francisco", "San Diego"],
  "New York": ["New York City", "Buffalo", "Albany"],
  Texas: ["Houston", "Dallas", "Austin"],
  Florida: ["Miami", "Orlando", "Tampa"],
  Illinois: ["Chicago", "Springfield"],
  Washington: ["Seattle", "Tacoma"],
  "United Kingdom": ["London", "Manchester", "Birmingham"],
  Germany: ["Berlin", "Frankfurt", "Munich"],
  France: ["Paris", "Lyon", "Marseille"],
  Netherlands: ["Amsterdam", "Rotterdam"],
  Switzerland: ["Zurich", "Geneva"],
  Spain: ["Madrid", "Barcelona"],
  Japan: ["Tokyo", "Osaka", "Kyoto"],
  Singapore: ["Singapore"],
  "South Korea": ["Seoul", "Busan"],
  India: ["Mumbai", "Delhi", "Bangalore"],
  "Hong Kong": ["Hong Kong"],
  Malaysia: ["Kuala Lumpur", "Penang"],
  Kenya: ["Nairobi", "Mombasa", "Kisumu"],
  "South Africa": ["Johannesburg", "Cape Town"],
  Nigeria: ["Lagos", "Abuja"],
  Egypt: ["Cairo", "Alexandria"],
  Ghana: ["Accra", "Kumasi"],
  Morocco: ["Casablanca", "Rabat"],
};

const continents: Continent[] = ["USA", "Europe", "Asia", "Africa"];

const flags: Record<Continent, string> = {
  USA: "🇺🇸",
  Europe: "🇪🇺",
  Asia: "🌏",
  Africa: "🌍",
};

const countryFlags: Record<string, string> = {
  "United States": "🇺🇸",
  "United Kingdom": "🇬🇧",
  Germany: "🇩🇪",
  France: "🇫🇷",
  Netherlands: "🇳🇱",
  Switzerland: "🇨🇭",
  Spain: "🇪🇸",
  Japan: "🇯🇵",
  Singapore: "🇸🇬",
  "South Korea": "🇰🇷",
  India: "🇮🇳",
  "Hong Kong": "🇭🇰",
  Malaysia: "🇲🇾",
  Kenya: "🇰🇪",
  "South Africa": "🇿🇦",
  Nigeria: "🇳🇬",
  Egypt: "🇪🇬",
  Ghana: "🇬🇭",
  Morocco: "🇲🇦",
};

const proxyTypes = ["Residential", "Datacenter", "ISP", "Mobile"];

const proxyData: Proxy[] = Array.from({ length: 96 }, (_, i) => {
  const location = locations[i % locations.length];
  const cityList = cities[location.name] || ["Main City"];
  const city = cityList[i % cityList.length];

  // Documentation-only IP ranges. These are not real proxy endpoints.
  const ipRanges = [
    "192.0.2.",
    "198.51.100.",
    "203.0.113.",
  ];

  const ip = `${ipRanges[i % 3]}${(i % 200) + 1}`;

  return {
    id: i + 1,
    ip,
    domain: `proxy-${String(i + 1).padStart(3, "0")}.example.com`,
    state: location.state || "—",
    city,
    ips: [5, 10, 15, 20, 25, 50][i % 6],
    zip: String(10000 + ((i * 7919) % 89999)),
    speed: ["10 Mbps", "25 Mbps", "50 Mbps", "100 Mbps"][i % 4],
    ping: [18, 24, 32, 45, 58, 72][i % 6],
    type: proxyTypes[i % proxyTypes.length],
    added: `2026-11-${String((i % 26) + 1).padStart(2, "0")}`,
    price: [3.5, 5, 7.5, 10, 12.5, 15][i % 6],
    currency: "USD",
    location: location.name,
    continent: location.continent,
  };
});

const PAGE_SIZE = 20;

export default function BuySocksPage() {
  const [continent, setContinent] = useState<Continent>("USA");
  const [selectedLocation, setSelectedLocation] = useState("California");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [cart, setCart] = useState<number[]>([]);

  const continentLocations = locations.filter(
    (location) => location.continent === continent
  );

  const locationCounts = useMemo(() => {
    const counts: Record<string, number> = {};

    proxyData.forEach((proxy) => {
      counts[proxy.location] =
        (counts[proxy.location] || 0) + proxy.ips;
    });

    return counts;
  }, []);

  const filteredProxies = useMemo(() => {
    const term = search.toLowerCase().trim();

    return proxyData.filter((proxy) => {
      const matchesLocation = proxy.location === selectedLocation;

      const matchesSearch =
        !term ||
        [
          proxy.ip,
          proxy.domain,
          proxy.state,
          proxy.city,
          proxy.zip,
          proxy.type,
        ].some((value) => value.toLowerCase().includes(term));

      const matchesType =
        typeFilter === "All" || proxy.type === typeFilter;

      return matchesLocation && matchesSearch && matchesType;
    });
  }, [selectedLocation, search, typeFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProxies.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const pageProxies = filteredProxies.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const totalAvailable = proxyData
    .filter((proxy) => proxy.continent === continent)
    .reduce((sum, proxy) => sum + proxy.ips, 0);

  function changeContinent(value: Continent) {
    setContinent(value);

    const firstLocation = locations.find(
      (location) => location.continent === value
    );

    if (firstLocation) {
      setSelectedLocation(firstLocation.name);
    }

    setSearch("");
    setTypeFilter("All");
    setPage(1);
  }

  function changeLocation(name: string) {
    setSelectedLocation(name);
    setSearch("");
    setPage(1);
  }

  function buyProxy(id: number) {
    setCart((current) =>
      current.includes(id) ? current : [...current, id]
    );
  }

  return (
    <main className="w-full min-w-0 space-y-5 pb-10">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500">Gift Cards 3.0</p>
          <h1 className="text-2xl font-bold text-gray-800">
            Buy SOCKS Proxies
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Browse proxy inventory by geographical location.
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

      {/* LOCATION SELECTOR */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-[220px_1fr]">
        {/* LEFT: CONTINENTS */}
        <div className="rounded-lg border border-gray-200 bg-white p-3">
          <h2 className="mb-3 px-2 text-sm font-bold text-gray-800">
            Select Region
          </h2>

          <div className="space-y-1">
            {continents.map((item) => {
              const active = continent === item;

              return (
                <button
                  key={item}
                  onClick={() => changeContinent(item)}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-3 text-left text-sm transition ${
                    active
                      ? "bg-green-50 font-semibold text-green-800"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xl">{flags[item]}</span>
                    {item}
                  </span>
                  <ChevronRight size={16} />
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: COUNTRIES / STATES */}
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-gray-800">
                {flags[continent]} {continent} Locations
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Select a location to view its proxies.
              </p>
            </div>

            <div className="rounded-md bg-green-50 px-3 py-2 text-xs font-semibold text-green-800">
              {totalAvailable} IPs available
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {continentLocations.map((location) => {
              const active = selectedLocation === location.name;
              const count = locationCounts[location.name] || 0;

              return (
                <button
                  key={location.name}
                  onClick={() => changeLocation(location.name)}
                  className={`rounded-lg border p-3 text-left transition ${
                    active
                      ? "border-green-600 bg-green-50"
                      : "border-gray-200 hover:border-green-400 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate text-sm font-semibold text-gray-800">
                      {continent === "USA"
                        ? location.state
                        : location.country}
                    </span>
                    <span className="text-lg">
                      {countryFlags[location.country] || "🌐"}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-gray-500">
                    {count} IPs available
                  </p>

                  <p className="mt-1 text-[10px] font-semibold text-green-700">
                    {active ? "Selected" : "View proxies →"}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROXY LIST HEADER */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs text-gray-500">Proxy Inventory</p>
          <h2 className="text-lg font-bold text-gray-800">
            {continent === "USA"
              ? `${selectedLocation}, USA`
              : selectedLocation}
          </h2>
          <p className="text-xs text-gray-500">
            {filteredProxies.reduce((sum, proxy) => sum + proxy.ips, 0)} IPs
            across {filteredProxies.length} listings
          </p>
        </div>
      </div>

      {/* FILTERS */}
      <section className="rounded-lg border border-gray-200 bg-white p-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search IP, domain, city or ZIP..."
              className="w-full rounded-md border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-green-600"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-green-600"
          >
            <option value="All">All Proxy Types</option>
            {proxyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* TABLE INFO */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-gray-500">
          Showing {filteredProxies.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–
          {Math.min(currentPage * PAGE_SIZE, filteredProxies.length)} of{" "}
          {filteredProxies.length} listings
        </p>
        <p className="text-xs text-gray-500">
          {cart.length} added to cart
        </p>
      </div>

      {/* PROXY TABLE */}
      <div className="w-full min-w-0">
        <table className="w-full table-fixed border-collapse text-left text-[10px] leading-tight sm:text-[11px]">
          <colgroup>
            <col style={{ width: "12%" }} />
            <col style={{ width: "12%" }} />
            <col style={{ width: "8%" }} />
            <col style={{ width: "9%" }} />
            <col style={{ width: "5%" }} />
            <col style={{ width: "7%" }} />
            <col style={{ width: "7%" }} />
            <col style={{ width: "6%" }} />
            <col style={{ width: "9%" }} />
            <col style={{ width: "10%" }} />
            <col style={{ width: "15%" }} />
          </colgroup>

          <thead>
            <tr className="bg-[#6B9638] text-white">
              {[
                "IP",
                "Domain",
                "State",
                "City",
                "IPs",
                "ZIP",
                "Speed",
                "Ping",
                "Type",
                "Added",
                "Price",
              ].map((heading) => (
                <th key={heading} className="break-words px-1 py-3 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {pageProxies.map((proxy, index) => {
              const isInCart = cart.includes(proxy.id);

              return (
                <tr
                  key={proxy.id}
                  className={`border-b border-gray-200 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-green-50`}
                >
                  <td className="break-all px-1 py-3 font-semibold text-gray-800">
                    {proxy.ip}
                  </td>

                  <td className="break-all px-1 py-3 text-gray-600">
                    {proxy.domain}
                  </td>

                  <td className="break-words px-1 py-3 text-gray-600">
                    {proxy.state}
                  </td>

                  <td className="break-words px-1 py-3 text-gray-600">
                    {proxy.city}
                  </td>

                  <td className="px-1 py-3 font-semibold text-gray-800">
                    {proxy.ips}
                  </td>

                  <td className="break-all px-1 py-3 text-gray-600">
                    {proxy.zip}
                  </td>

                  <td className="px-1 py-3 text-gray-600">
                    {proxy.speed}
                  </td>

                  <td className="px-1 py-3 text-gray-600">
                    {proxy.ping} ms
                  </td>

                  <td className="break-words px-1 py-3 text-gray-600">
                    {proxy.type}
                  </td>

                  <td className="break-words px-1 py-3 text-gray-600">
                    {proxy.added}
                  </td>

                  <td className="px-1 py-3">
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-gray-800">
                        ${proxy.price.toFixed(2)}
                      </span>
                      <button
                        onClick={() => buyProxy(proxy.id)}
                        disabled={isInCart}
                        className="rounded bg-[#6B9638] px-1 py-1.5 text-[9px] font-bold text-white hover:bg-green-800 disabled:bg-gray-300"
                      >
                        {isInCart ? "Added" : "Buy"}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {pageProxies.length === 0 && (
              <tr>
                <td
                  colSpan={11}
                  className="bg-white px-4 py-12 text-center text-sm text-gray-500"
                >
                  No proxies found for this location.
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

      <p className="text-[11px] text-gray-400">
        Demo inventory only. IP addresses use reserved documentation ranges
        and are not operational proxy endpoints. Live listings should be
        supplied by verified proxy providers.
      </p>
    </main>
  );
}
