
"use client";

import { useEffect, useState } from "react";
import {
  Wallet as WalletIcon,
  ArrowDownToLine,
  History,
  Info,
  Copy,
  Check,
  ExternalLink,
  RefreshCw,
} from "lucide-react";

type Network = "USDT_TRC20" | "USDT_BEP20";

type Deposit = {
  id: string;
  network: Network;
  amount: number;
  tx_hash: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
};

const addresses: Record<Network, string> = {
  USDT_TRC20: "TCqZD5z6y1E4qZtFfxAZKK19NmhkaGduU3",
  USDT_BEP20: "0xf884440823e2e38dde013cf4afa22fee4595a4ab",
};

const levels = [
  ["Level 0", "After registration", "-", "-", "No refund available"],
  ["Level 1", "After $150", "-$0.10", "-", "Trust 95%, if lower - no refund available"],
  ["Level 2", "After $350", "-$0.20", "-", "Trust 90%, if lower - no refund available"],
  ["Level 3", "After $700", "-$0.30", "-", "Trust 85%, if lower - no refund available"],
  ["Level 4", "After $1,200", "-$0.40", "-", "Trust 75%, if lower - no refund available"],
  ["Level 5", "After $2,000", "-$0.50", "-", "Trust 70%, if lower - no refund available"],
  ["Level 6", "After $5,000", "-$0.60", "-", "Trust 68%, if lower - no refund available"],
  ["EXCELLENT BUYER", "After $10,000", "-$1.00", "EXCELLENT BUYER", "Trust 68%, if lower - no refund available"],
  ["Level 7", "After $12,000", "-$1.00", "EXCELLENT BUYER", "Trust 65%, if lower - no refund available"],
  ["MAJOR BUYER", "After $20,000", "-$1.50", "MAJOR BUYER", "Trust 65%, if lower - no refund available"],
  ["Level 8", "After $25,000", "-$1.50", "MAJOR BUYER", "Trust 63%, if lower - no refund available"],
  ["Level 9", "After $35,000", "-$1.50", "MAJOR BUYER", "Trust 61%, if lower - no refund available"],
  ["Level 10", "After $50,000", "-$1.50", "MAJOR BUYER", "Trust 60%, if lower - no refund available"],
];

export default function WalletPage() {
  const [amount, setAmount] = useState("");
  const [network, setNetwork] = useState<Network>("USDT_TRC20");
  const [txHash, setTxHash] = useState("");
  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState<"error" | "success">("error");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [deposits, setDeposits] = useState<Deposit[]>([]);

  const address = addresses[network];

  async function loadHistory() {
    setLoadingHistory(true);

    try {
      const response = await fetch("/api/wallet/deposits");
      const result = await response.json();

      if (response.ok) {
        setDeposits(result.deposits ?? []);
      }
    } catch {
      console.error("Unable to load deposit history.");
    } finally {
      setLoadingHistory(false);
    }
  }

  useEffect(() => {
    loadHistory();
  }, []);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setNotice("Unable to copy address. Please copy it manually.");
      setNoticeType("error");
    }
  }

  async function handleDeposit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice("");

    const value = Number(amount);

    if (!Number.isFinite(value) || value < 15) {
      setNotice("Minimum deposit amount is $15.");
      setNoticeType("error");
      return;
    }

    if (!txHash.trim()) {
      setNotice("Please enter your transaction hash.");
      setNoticeType("error");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/wallet/deposits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          network,
          amount: value,
          txHash: txHash.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Deposit submission failed.");
      }

      setNotice("Your deposit has been submitted and is awaiting verification.");
      setNoticeType("success");
      setAmount("");
      setTxHash("");

      await loadHistory();
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
      setNoticeType("error");
    } finally {
      setSubmitting(false);
    }
  }

  function statusStyle(status: Deposit["status"]) {
    if (status === "approved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-amber-100 text-amber-700";
  }

  return (
    <main className="min-h-screen bg-[#f4f5f7] p-5 text-[#252a32]">
      <div className="w-full max-w-5xl space-y-5">

        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span>Home</span>
          <span>/</span>
          <span className="text-gray-600">Wallet</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#eaf1e2]">
            <WalletIcon size={25} className="text-[#6B9638]" />
          </div>

          <div>
            <h1 className="text-xl font-semibold">USDT Wallet</h1>
            <p className="mt-1 text-xs text-gray-500">
              Deposit USDT to replenish your marketplace balance.
            </p>
          </div>
        </div>

        {/* Deposit information */}
        <section className="rounded-lg bg-white p-4">
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">Minimum deposit</span>
              <span className="font-semibold">$15 USD</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">Supported asset</span>
              <span className="font-semibold">USDT</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-gray-500">Supported networks</span>
              <span className="font-semibold">TRC20 and BEP20</span>
            </div>

            <div className="border-t border-gray-100 pt-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-gray-500">Next level</span>
                <span className="font-semibold text-[#6B9638]">$150</span>
              </div>

              <a
                href="#level"
                className="mt-2 inline-block text-[#6B9638] hover:underline"
              >
                What is the level bonus?
              </a>
            </div>
          </div>
        </section>

        {/* Deposit form */}
        <section className="rounded-lg bg-white p-4">
          <div className="mb-4 flex items-center gap-2">
            <ArrowDownToLine size={18} className="text-[#6B9638]" />
            <h2 className="text-sm font-semibold">Wallet replenishment</h2>
          </div>

          <form onSubmit={handleDeposit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium">
                Select network
              </label>

              <select
                value={network}
                onChange={(e) => {
                  setNetwork(e.target.value as Network);
                  setCopied(false);
                  setNotice("");
                }}
                className="w-full rounded-md bg-[#f4f5f7] px-3 py-3 text-xs outline-none focus:ring-1 focus:ring-[#6B9638] sm:max-w-sm"
              >
                <option value="USDT_TRC20">USDT — TRC20 (Tron)</option>
                <option value="USDT_BEP20">USDT — BEP20 (BNB Smart Chain)</option>
              </select>
            </div>

            <div className="rounded-lg border border-[#e5eadf] bg-[#f8faf6] p-4">
              <p className="mb-2 text-xs font-semibold text-gray-700">
                Your deposit address
              </p>

              <div className="break-all rounded-md border border-gray-200 bg-white p-3 font-mono text-xs leading-6 text-gray-700">
                {address}
              </div>

              <button
                type="button"
                onClick={copyAddress}
                className="mt-3 inline-flex items-center gap-2 rounded-md bg-[#6B9638] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#5b812f]"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy address"}
              </button>

              <p className="mt-3 text-[11px] leading-5 text-amber-700">
                Only send USDT using the selected network. Sending another
                asset or using the wrong network may result in permanent
                loss of funds. Check the address carefully before sending.
              </p>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium">
                Deposit amount (USDT)
              </label>

              <input
                type="number"
                min="15"
                max="1000000"
                step="0.000001"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Minimum 15 USDT"
                className="w-full rounded-md bg-[#f4f5f7] px-3 py-3 text-xs outline-none focus:ring-1 focus:ring-[#6B9638] sm:max-w-sm"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium">
                Transaction hash / TxID
              </label>

              <input
                type="text"
                value={txHash}
                onChange={(e) => setTxHash(e.target.value)}
                placeholder={
                  network === "USDT_BEP20"
                    ? "Enter BEP20 transaction hash"
                    : "Enter TRC20 transaction ID"
                }
                className="w-full rounded-md bg-[#f4f5f7] px-3 py-3 text-xs outline-none focus:ring-1 focus:ring-[#6B9638]"
                required
              />

              <p className="mt-1.5 text-[10px] text-gray-400">
                Find the transaction hash in your sending wallet after
                completing the transfer.
              </p>
            </div>

            {notice && (
              <div
                className={`rounded-md p-3 text-xs ${
                  noticeType === "success"
                    ? "bg-green-50 text-green-800"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {notice}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#6B9638] px-5 py-3 text-xs font-medium text-white hover:bg-[#5b812f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting && <RefreshCw size={14} className="animate-spin" />}
              {submitting ? "Submitting..." : "Submit deposit"}
            </button>
          </form>
        </section>

        {/* Transaction history */}
        <section id="history" className="rounded-lg bg-white p-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <History size={17} className="text-[#6B9638]" />
              <h2 className="text-sm font-semibold">Transaction History</h2>
            </div>

            <button
              type="button"
              onClick={loadHistory}
              className="inline-flex items-center gap-1 text-xs text-[#6B9638] hover:underline"
            >
              <RefreshCw size={13} />
              Refresh
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-[11px]">
              <thead className="border-b border-gray-100 text-gray-500">
                <tr>
                  <th className="px-2 py-3">Transaction</th>
                  <th className="px-2 py-3">Network</th>
                  <th className="px-2 py-3">Amount</th>
                  <th className="px-2 py-3">Status</th>
                  <th className="px-2 py-3">Date</th>
                </tr>
              </thead>

              <tbody>
                {loadingHistory ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-gray-400">
                      Loading transactions...
                    </td>
                  </tr>
                ) : deposits.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center">
                      <History
                        size={25}
                        className="mx-auto mb-2 text-gray-300"
                      />
                      <p className="text-xs font-medium text-gray-500">
                        No transactions yet
                      </p>
                      <p className="mt-1 text-[10px] text-gray-400">
                        Your submitted deposits will appear here.
                      </p>
                    </td>
                  </tr>
                ) : (
                  deposits.map((deposit) => (
                    <tr key={deposit.id} className="border-b border-gray-50">
                      <td className="max-w-[180px] px-2 py-3">
                        <a
                          href={
                            deposit.network === "USDT_BEP20"
                              ? `https://bscscan.com/tx/${deposit.tx_hash}`
                              : `https://tronscan.org/#/transaction/${deposit.tx_hash}`
                          }
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[#6B9638] hover:underline"
                        >
                          {deposit.tx_hash.slice(0, 10)}...
                          <ExternalLink size={11} />
                        </a>
                      </td>
                      <td className="whitespace-nowrap px-2 py-3 text-gray-600">
                        {deposit.network === "USDT_TRC20" ? "TRC20" : "BEP20"}
                      </td>
                      <td className="whitespace-nowrap px-2 py-3 font-medium">
                        {Number(deposit.amount).toFixed(2)} USDT
                      </td>
                      <td className="px-2 py-3">
                        <span
                          className={`rounded-full px-2 py-1 text-[10px] font-medium capitalize ${statusStyle(deposit.status)}`}
                        >
                          {deposit.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-2 py-3 text-gray-500">
                        {new Date(deposit.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Level information */}
        <section id="level" className="scroll-mt-5 rounded-lg bg-white p-4">
          <div className="mb-4 flex items-center gap-2">
            <Info size={17} className="text-[#6B9638]" />
            <h2 className="text-sm font-semibold">Level Info</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[11px]">
              <thead className="border-b border-gray-100 text-gray-500">
                <tr>
                  <th className="px-2 py-3">Level</th>
                  <th className="px-2 py-3">Top-up</th>
                  <th className="px-2 py-3">Discount</th>
                  <th className="px-2 py-3">Status</th>
                  <th className="px-2 py-3">Trust score</th>
                </tr>
              </thead>

              <tbody>
                {levels.map((level, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-50 hover:bg-gray-50"
                  >
                    <td className="whitespace-nowrap px-2 py-3 font-medium">
                      {level[0]}
                    </td>
                    <td className="whitespace-nowrap px-2 py-3 text-gray-500">
                      {level[1]}
                    </td>
                    <td className="whitespace-nowrap px-2 py-3">{level[2]}</td>
                    <td className="whitespace-nowrap px-2 py-3">
                      {level[3] === "-" ? (
                        <span className="text-gray-400">-</span>
                      ) : (
                        <span className="font-medium text-[#6B9638]">
                          {level[3]}
                        </span>
                      )}
                    </td>
                    <td className="px-2 py-3 text-gray-500">{level[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <p className="pb-4 text-center text-[10px] text-gray-400">
          Deposits remain pending until independently verified and approved.
          Submitting a transaction does not automatically credit your balance.
        </p>
      </div>
    </main>
  );
}
