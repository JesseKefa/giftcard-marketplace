
"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, Search, ShoppingCart, X } from "lucide-react";

const countryCodes = `
AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ
BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ
CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ
DE DJ DK DM DO DZ
EC EE EG EH ER ES ET
FI FJ FK FM FO FR
GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY
HK HM HN HR HT HU
ID IE IL IM IN IO IQ IR IS IT
JE JM JO JP
KE KG KH KI KM KN KP KR KW KY KZ
LA LB LC LI LK LR LS LT LU LV LY
MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ
NA NC NE NF NG NI NL NO NP NR NU NZ
OM
PA PE PF PG PH PK PL PM PN PR PS PT PW PY
QA
RE RO RS RU RW
SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ
TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ
UA UG UM US UY UZ
VA VC VE VG VI VN VU
WF WS
YE YT
ZA ZM ZW
`.trim().split(/\s+/);

const regionNames = new Intl.DisplayNames(["en"], {
  type: "region",
});

function getFlag(code: string) {
  return String.fromCodePoint(
    ...[...code].map((char) => 127397 + char.charCodeAt(0))
  );
}

const countries = countryCodes
  .map((code, index) => ({
    code,
    name: regionNames.of(code) || code,
    flag: getFlag(code),
    index,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

function getSerial(countryIndex: number, cardIndex: number) {
  const number =
    100000 +
    ((countryIndex * 7919 + cardIndex * 104729) % 900000);

  return String(number);
}

export default function OptionTwoPage() {
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<
    (typeof countries)[number] | null
  >(null);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);

  const filteredCountries = useMemo(() => {
    return countries.filter(
      (country) =>
        country.name.toLowerCase().includes(search.toLowerCase()) ||
        country.code.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const serials = selectedCountry
    ? Array.from({ length: 6 }, (_, index) =>
        getSerial(selectedCountry.index, index)
      )
    : [];

  function openCountry(country: (typeof countries)[number]) {
    setSelectedCountry(country);
    setSelectedCard(null);
    setSearch("");
  }

  function goBack() {
    setSelectedCountry(null);
    setSelectedCard(null);
  }

  return (
    <main className="w-full min-w-0 space-y-6 pb-10">
      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">Gift Cards</p>
          <h1 className="text-2xl font-bold text-gray-800">
            {selectedCountry ? (
              <span>
                {selectedCountry.flag} {selectedCountry.name}
              </span>
            ) : (
              "Gift Cards by Country"
            )}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {selectedCountry
              ? "Select a gift card serial number to view its details."
              : "Choose a country to browse its available gift cards."}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600">
          <ShoppingCart size={17} />
          Cart
          <span className="rounded-full bg-green-100 px-2 py-0.5 font-semibold text-green-700">
            {cartCount}
          </span>
        </div>
      </div>

      {/* COUNTRY CATALOGUE */}
      {!selectedCountry && (
        <>
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country or country code..."
              className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-green-600"
            />
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-600">
              {filteredCountries.length} countries
            </p>
            <p className="text-xs text-gray-400">
              Select a flag to continue
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {filteredCountries.map((country) => (
              <button
                key={country.code}
                onClick={() => openCountry(country)}
                className="group flex min-h-[125px] flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-4 text-center transition hover:-translate-y-1 hover:border-green-600 hover:shadow-md"
              >
                <span className="text-4xl">{country.flag}</span>
                <span className="mt-3 text-sm font-semibold text-gray-800 group-hover:text-green-700">
                  {country.name}
                </span>
                <span className="mt-1 text-xs tracking-widest text-gray-400">
                  {country.code}
                </span>
              </button>
            ))}
          </div>

          {filteredCountries.length === 0 && (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-gray-500">
              No countries found.
            </div>
          )}
        </>
      )}

      {/* COUNTRY GIFT CARDS */}
      {selectedCountry && (
        <section className="space-y-5">
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-sm font-medium text-green-700 hover:text-green-900"
          >
            <ArrowLeft size={17} />
            Back to countries
          </button>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-4">
              <span className="text-5xl">{selectedCountry.flag}</span>
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {selectedCountry.name}
                </h2>
                <p className="text-sm text-gray-500">
                  Country code: {selectedCountry.code}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Available Gift Cards
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Each number represents an individual gift card in stock.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {serials.map((serial) => (
              <button
                key={serial}
                onClick={() => setSelectedCard(serial)}
                className={`rounded-xl border p-5 text-center transition hover:border-green-600 hover:shadow-md ${
                  selectedCard === serial
                    ? "border-green-600 bg-green-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                <span className="block text-xs text-gray-400">
                  SERIAL NUMBER
                </span>
                <span className="mt-2 block text-xl font-bold tracking-wider text-gray-800">
                  {serial}
                </span>
                <span className="mt-2 inline-block rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                  In stock
                </span>
              </button>
            ))}
          </div>

          {/* SELECTED CARD DETAILS */}
          {selectedCard && (
            <div className="rounded-xl border border-green-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-green-700">
                    Gift Card Details
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-wider text-gray-800">
                    {selectedCard}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedCard(null)}
                  className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                  aria-label="Close details"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Country</p>
                  <p className="mt-1 font-semibold text-gray-800">
                    {selectedCountry.flag} {selectedCountry.name}
                  </p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Serial Number</p>
                  <p className="mt-1 font-semibold text-gray-800">
                    {selectedCard}
                  </p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Availability</p>
                  <p className="mt-1 font-semibold text-green-700">
                    In stock
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-gray-400">
                Demo listing. Actual gift card type, value and price will be
                connected to your inventory.
              </p>

              <button
                onClick={() => {
                  setCartCount((count) => count + 1);
                  setSelectedCard(null);
                }}
                className="mt-5 rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
              >
                Add to Cart
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
