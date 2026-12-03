
"use client";

import { useMemo, useState } from "react";

type Proxy = {
  id: string;
  protocol: string;
  type: string;
  country: string;
  code: string;
  region: string;
  city: string;
  ip: string;
  port: number;
  speed: number;
  uptime: number;
  price: number;
  status: "Available" | "Reserved" | "Offline";
};

const countries = [
  { country: "United States", code: "US", region: "North America", city: "New York" },
  { country: "United States", code: "US", region: "North America", city: "Los Angeles" },
  { country: "United Kingdom", code: "GB", region: "Europe", city: "London" },
  { country: "Germany", code: "DE", region: "Europe", city: "Berlin" },
  { country: "France", code: "FR", region: "Europe", city: "Paris" },
  { country: "Netherlands", code: "NL", region: "Europe", city: "Amsterdam" },
  { country: "Kenya", code: "KE", region: "Africa", city: "Nairobi" },
  { country: "South Africa", code: "ZA", region: "Africa", city: "Cape Town" },
  { country: "Nigeria", code: "NG", region: "Africa", city: "Lagos" },
  { country: "Japan", code: "JP", region: "Asia", city: "Tokyo" },
  { country: "Singapore", code: "SG", region: "Asia", city: "Singapore" },
  { country: "India", code: "IN", region: "Asia", city: "Mumbai" },
  { country: "Australia", code: "AU", region: "Oceania", city: "Sydney" },
  { country: "Brazil", code: "BR", region: "South America", city: "Sao Paulo" },
  { country: "Canada", code: "CA", region: "North America", city: "Toronto" },
];

const protocols = ["SOCKS5", "SOCKS4", "HTTP", "HTTPS"];

const proxies: Proxy[] = Array.from({ length: 90 }, (_, i) => {
  const location = countries[i % countries.length];
  const protocol = protocols[i % protocols.length];

  const statuses: Proxy["status"][] = [
    "Available",
    "Available",
    "Reserved",
    "Offline",
  ];

  return {
    id: String(100000 + ((i * 7919 + 2345) % 900000)),
    protocol,
    type: i % 3 === 0 ? "Residential" : i % 3 === 1 ? "Datacenter" : "Mobile",
    country: location.country,
    code: location.code,
    region: location.region,
    city: location.city,
    // Documentation-only IP addresses, not working endpoints.
    ip: [
      `192.0.2.${(i % 250) + 1}`,
      `198.51.100.${(i % 250) + 1}`,
      `203.0.113.${(i % 250) + 1}`,
    ][i % 3],
    port: 10000 + i,
    speed: [45, 68, 92, 120, 150][i % 5],
    uptime: [99, 98, 97, 96, 95][i % 5],
    price: [2.5, 3, 4, 5, 6][i % 5],
    status: statuses[i % statuses.length],
  };
});

const columns = [
  { label: "Serial", width: "7%" },
  { label: "Protocol", width: "7%" },
  { label: "Type", width: "8%" },
  { label: "Country", width: "8%" },
  { label: "Code", width: "5%" },
  { label: "Region", width: "8%" },
  { label: "City", width: "8%" },
  { label: "IP Address", width: "10%" },
  { label: "Port", width: "5%" },
  { label: "Speed", width: "6%" },
  { label: "Uptime", width: "6%" },
  { label: "Price", width: "7%" },
  { label: "Status", width: "7%" },
  { label: "Select", width: "5%" },
];

const PAGE_SIZE = 30;

export default function ProxiesPage() {
  const [search, setSearch] = useState("");
  const [protocolFilter, setProtocolFilter] = useState("All");
  const [countryFilter, setCountryFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);

  const filteredProxies = useMemo(() => {
    const term = search.toLowerCase().trim();

    return proxies.filter((proxy) => {
      const matchesSearch =
        !term ||
        Object.values(proxy).some((value) =>
          String(value).toLowerCase().includes(term)
        );

      const matchesProtocol =
        protocolFilter === "All" || proxy.protocol === protocolFilter;

      const matchesCountry =
        countryFilter === "All" || proxy.country === countryFilter;

      const matchesType =
        typeFilter === "All" || proxy.type === typeFilter;

      const matchesStatus =
        statusFilter === "All" || proxy.status === statusFilter;

      return (
        matchesSearch &&
        matchesProtocol &&
        matchesCountry &&
        matchesType &&
        matchesStatus
      );
    });
  }, [search, protocolFilter, countryFilter, typeFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProxies.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const pageProxies = filteredProxies.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const pageIds = pageProxies.map((proxy) => proxy.id);

  const allPageSelected =
    pageIds.length > 0 &&
    pageIds.every((id) => selected.includes(id));

  function toggleProxy(id: string) {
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
    setProtocolFilter("All");
    setCountryFilter("All");
    setTypeFilter("All");
    setStatusFilter("All");
    setPage(1);
  }

  const statusStyle = (status: Proxy["status"]) => {
    if (status === "Available") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Reserved") {
      return "bg-amber-100 text-amber-700";
    }

    return "bg-gray-100 text-gray-600";
  };

  const available = proxies.filter(
    (proxy) => proxy.status === "Available"
  ).length;

  const reserved = proxies.filter(
    (proxy) => proxy.status === "Reserved"
  ).length;

  const offline = proxies.filter(
    (proxy) => proxy.status === "Offline"
  ).length;

  return (
    <main className="w-full min-w-0 space-y-5 pb-10">

      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500">Network</p>
          <h1 className="text-2xl font-bold text-gray-800">Proxies</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and browse available proxy inventory.
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm">
          <span className="text-gray-500">Total Proxies: </span>
          <span className="font-bold text-gray-800">
            {proxies.length}
          </span>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total Proxies", value: proxies.length },
          { label: "Available", value: available },
          { label: "Reserved", value: reserved },
          { label: "Offline", value: offline },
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
          <h2 className="text-sm font-bold text-gray-800">
            Filter Proxies
          </h2>

          <button
            onClick={resetFilters}
            className="text-xs font-medium text-green-700 hover:underline"
          >
            Reset filters
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">

          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search serial, IP, city..."
            className="min-w-0 rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-green-600"
          />

          <select
            value={protocolFilter}
            onChange={(e) => {
              setProtocolFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
          >
            <option value="All">All Protocols</option>
            {protocols.map((protocol) => (
              <option key={protocol}>{protocol}</option>
            ))}
          </select>

          <select
            value={countryFilter}
            onChange={(e) => {
              setCountryFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
          >
            <option value="All">All Countries</option>
            {Array.from(new Set(countries.map((c) => c.country))).map(
              (country) => (
                <option key={country}>{country}</option>
              )
            )}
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
            <option value="Residential">Residential</option>
            <option value="Datacenter">Datacenter</option>
            <option value="Mobile">Mobile</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Reserved">Reserved</option>
            <option value="Offline">Offline</option>
          </select>

        </div>
      </section>

      {/* TABLE INFORMATION */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-gray-500">
          Showing {filteredProxies.length === 0 ? 0 : startIndex + 1}–
          {Math.min(startIndex + PAGE_SIZE, filteredProxies.length)} of{" "}
          {filteredProxies.length} proxies
        </p>

        <p className="text-xs font-medium text-green-700">
          {selected.length} selected
        </p>
      </div>

      {/* TABLE */}
      <div className="w-full min-w-0 overflow-x-auto">
        <table className="w-full min-w-[1100px] table-fixed border-collapse text-left text-[10px] leading-tight sm:text-[11px]">

          <colgroup>
            {columns.map((column) => (
              <col
                key={column.label}
                style={{ width: column.width }}
              />
            ))}
          </colgroup>

          <thead>
            <tr className="bg-[#6B9638] text-white">
              {columns.map((column) => (
                <th
                  key={column.label}
                  className="px-1 py-3 font-semibold"
                >
                  {column.label === "Select" ? (
                    <input
                      type="checkbox"
                      checked={allPageSelected}
                      onChange={togglePage}
                      className="h-4 w-4 cursor-pointer"
                      aria-label="Select all proxies on this page"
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
            {pageProxies.map((proxy, index) => (
              <tr
                key={proxy.id}
                className={`border-b border-gray-200 ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-green-50`}
              >
                <td className="break-all px-1 py-3 font-semibold text-gray-700">
                  {proxy.id}
                </td>

                <td className="px-1 py-3 font-semibold text-gray-800">
                  {proxy.protocol}
                </td>

                <td className="break-words px-1 py-3 text-gray-600">
                  {proxy.type}
                </td>

                <td className="break-words px-1 py-3 text-gray-600">
                  {proxy.country}
                </td>

                <td className="px-1 py-3 text-gray-600">
                  {proxy.code}
                </td>

                <td className="break-words px-1 py-3 text-gray-600">
                  {proxy.region}
                </td>

                <td className="break-words px-1 py-3 text-gray-600">
                  {proxy.city}
                </td>

                <td className="break-all px-1 py-3 font-mono text-gray-700">
                  {proxy.ip}
                </td>

                <td className="px-1 py-3 text-gray-600">
                  {proxy.port}
                </td>

                <td className="px-1 py-3 text-gray-600">
                  {proxy.speed} ms
                </td>

                <td className="px-1 py-3 text-gray-600">
                  {proxy.uptime}%
                </td>

                <td className="px-1 py-3 text-gray-700">
                  ${proxy.price.toFixed(2)}
                </td>

                <td className="px-1 py-3">
                  <span
                    className={`inline-block rounded px-1 py-1 text-[9px] font-semibold ${statusStyle(
                      proxy.status
                    )}`}
                  >
                    {proxy.status}
                  </span>
                </td>

                <td className="bg-green-50 px-1 py-3 text-center">
                  <input
                    type="checkbox"
                    checked={selected.includes(proxy.id)}
                    onChange={() => toggleProxy(proxy.id)}
                    className="h-5 w-5 cursor-pointer accent-green-700"
                    aria-label={`Select proxy ${proxy.id}`}
                  />
                </td>
              </tr>
            ))}

            {pageProxies.length === 0 && (
              <tr>
                <td
                  colSpan={14}
                  className="bg-white px-4 py-12 text-center text-sm text-gray-500"
                >
                  No proxies match your filters.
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
            {selected.length} proxies selected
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


