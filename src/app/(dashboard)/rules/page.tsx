
import Link from "next/link";
import {
  Home,
  ChevronRight,
  ShieldCheck,
  RefreshCcw,
  Wallet,
  Info,
  Clock,
  Star,
} from "lucide-react";

const levels = [
  { level: 0, deposit: "Registration", trust: "No refunds" },
  { level: 1, deposit: "$150", trust: "95%" },
  { level: 2, deposit: "$350", trust: "90%" },
  { level: 3, deposit: "$700", trust: "85%" },
  { level: 4, deposit: "$1,200", trust: "75%" },
  { level: 5, deposit: "$2,000", trust: "70%" },
  { level: 6, deposit: "$5,000", trust: "68%" },
  { level: 7, deposit: "$12,000", trust: "65%" },
  { level: 8, deposit: "$25,000", trust: "63%" },
  { level: 9, deposit: "$35,000", trust: "61%" },
  { level: 10, deposit: "$50,000", trust: "60%" },
];

const rules = [
  "Store calculations and transactions are processed automatically. We are not responsible for errors caused by incorrect information entered by the user.",
  "Deposited funds that have not been used are non-refundable. Please carefully check all details before making a deposit.",
  "Refund requests for invalid products may be submitted within 15 minutes of purchase, subject to the refund policy.",
  "The store reserves the right to update these Terms and Conditions. Changes should be communicated to users and will apply from the stated effective date.",
  "Each person is permitted to create and use only one account. Multiple accounts are prohibited.",
];

export default function TermsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 text-[#252a32]">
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
        <span className="text-gray-800">Terms</span>
      </div>

      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Terms</h1>
        <p className="text-sm text-gray-500 mt-1">
          Please read our terms and policies carefully.
        </p>
      </div>

      {/* Main terms */}
      <section className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm mb-5">
        <div className="flex items-center gap-2 mb-5">
          <ShieldCheck size={19} className="text-[#6B9638]" />
          <h2 className="font-semibold">Terms and Conditions</h2>
        </div>

        <ol className="list-decimal pl-5 space-y-4 text-sm text-gray-600 leading-6">
          {rules.map((rule, index) => (
            <li key={index} className="pl-1">
              {rule}
            </li>
          ))}
        </ol>
      </section>

      {/* Refund policy */}
      <section className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm mb-5">
        <div className="flex items-center gap-2 mb-4">
          <RefreshCcw size={19} className="text-[#6B9638]" />
          <h2 className="font-semibold">Refunds and TrustScore</h2>
        </div>

        <div className="space-y-4 text-sm text-gray-600 leading-6">
          <div className="flex gap-3">
            <Clock size={17} className="text-[#6B9638] shrink-0 mt-1" />
            <p>
              After a purchase, you have <strong>24 hours</strong> to
              reveal the full product information. Once revealed, you
              have <strong>15 minutes</strong> to submit a refund request
              for an eligible invalid product.
            </p>
          </div>

          <div className="bg-[#f7f9f4] rounded-lg p-4">
            <p className="font-medium text-gray-800 mb-1">
              Refund eligibility
            </p>
            <p className="text-xs leading-5">
              Refund requests are subject to product validity checks,
              account TrustScore requirements and the applicable refund
              window. A request is not automatically guaranteed to be
              approved.
            </p>
          </div>

          <p>
            The original policy mentions Luxchecker and Try2check as
            available checking tools. Any checker integrations and
            supported products should be clearly identified before use.
          </p>
        </div>
      </section>

      {/* TrustScore formula */}
      <section className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm mb-5">
        <h2 className="font-semibold mb-3">How TrustScore Works</h2>

        <p className="text-sm text-gray-600 leading-6">
          TrustScore represents the percentage of purchased value that
          has not been refunded.
        </p>

        <div className="my-4 bg-[#f7f9f4] rounded-lg p-4 text-center">
          <p className="text-sm font-semibold text-[#527c2d] break-words">
            TrustScore = ((Total Spent - Total Refunds) / Total Spent) × 100
          </p>
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <p>
            <strong>Total Spent:</strong> Total amount of purchases.
          </p>
          <p>
            <strong>Total Refunds:</strong> Total value of refunded
            purchases.
          </p>
          <p>
            <strong>TrustScore:</strong> The resulting percentage.
          </p>
        </div>

        <div className="mt-5 border-t border-gray-100 pt-4">
          <p className="text-xs font-semibold text-gray-800 mb-2">
            Example calculation
          </p>
          <p className="text-xs text-gray-600 leading-5">
            If total purchases equal $1,000 and refunds equal $100:
          </p>
          <p className="text-sm font-semibold mt-2">
            (($1,000 - $100) / $1,000) × 100 = 90%
          </p>
          <p className="text-xs text-gray-500 mt-2">
            A new account with no purchases has no calculated TrustScore;
            its initial displayed score is handled separately.
          </p>
        </div>
      </section>

      {/* Levels */}
      <section className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm mb-5">
        <div className="flex items-center gap-2 mb-3">
          <Star size={19} className="text-[#6B9638]" />
          <h2 className="font-semibold">Membership Levels</h2>
        </div>

        <div className="space-y-2 text-sm text-gray-600 mb-5">
          <p>There are 10 paid membership levels, starting from Level 1.</p>
          <p>
            Each level provides a $0.10 reduction in card prices according
            to the original pricing structure.
          </p>
          <p>
            From Level 2 onward, the original policy also specifies an
            additional $10 benefit at each level. Purchases made using
            points do not count towards this benefit.
          </p>
          <p>
            Levels are awarded according to cumulative account deposits.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left min-w-[420px]">
            <thead>
              <tr className="bg-[#f7f9f4] text-gray-600">
                <th className="px-3 py-3 font-semibold rounded-l-lg">
                  Level
                </th>
                <th className="px-3 py-3 font-semibold">
                  Deposit required
                </th>
                <th className="px-3 py-3 font-semibold rounded-r-lg">
                  Minimum TrustScore
                </th>
              </tr>
            </thead>

            <tbody>
              {levels.map((item) => (
                <tr key={item.level} className="border-b border-gray-100">
                  <td className="px-3 py-3 font-medium">
                    Level {item.level}
                  </td>
                  <td className="px-3 py-3">{item.deposit}</td>
                  <td className="px-3 py-3">
                    {item.trust === "No refunds" ? (
                      <span className="text-red-500">No refunds</span>
                    ) : (
                      item.trust
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-start gap-2 bg-[#f7f9f4] rounded-lg p-3">
          <Info size={16} className="text-[#6B9638] shrink-0 mt-0.5" />
          <p className="text-xs text-gray-600 leading-5">
            If your TrustScore falls below the minimum requirement for
            your level, refund access may be restricted. Level 0 does not
            qualify for refunds.
          </p>
        </div>
      </section>

      {/* Points */}
      <section className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Wallet size={19} className="text-[#6B9638]" />
          <h2 className="font-semibold">Points and Rewards</h2>
        </div>

        <p className="text-sm text-gray-600 leading-6">
          For every <strong>$1,000 deposited</strong>, the account
          receives <strong>25 points</strong>. Points may be used to
          redeem eligible rewards in the SHOP points section.
        </p>

        <Link
          href="/market"
          className="inline-flex items-center gap-2 mt-4 text-xs font-semibold text-[#6B9638] hover:underline"
        >
          Visit SHOP points
          <ChevronRight size={14} />
        </Link>
      </section>

      <p className="text-center text-[11px] text-gray-400 mt-6">
        Please review these terms before using the platform.
      </p>
    </div>
  );
}
