
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  UserRound,
  Settings,
  ShieldCheck,
  Wallet,
  ShoppingBag,
  RefreshCcw,
  CreditCard,
  Star,
  LockKeyhole,
  Eye,
  EyeOff,
  ChevronRight,
  CircleHelp,
} from "lucide-react";

const profileStats = [
  { label: "My balance", value: "$0", icon: Wallet },
  { label: "Total deposit", value: "$0", icon: CreditCard },
  { label: "Total orders", value: "0", icon: ShoppingBag },
  { label: "Returned orders", value: "0", icon: RefreshCcw },
  { label: "Total BINs NoVBV", value: "0", icon: CreditCard },
  { label: "Refund requested orders", value: "0", icon: RefreshCcw },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [message, setMessage] = useState("");

  const handlePasswordChange = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (newPassword.length < 8) {
      setMessage("Your new password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("The new passwords do not match.");
      return;
    }

    setMessage(
      "Password settings are not connected yet. A secure account backend is needed to update your password."
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6 text-[#252a32]">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-5">
        <Link href="/news" className="hover:text-[#6B9638]">
          Pages
        </Link>
        <ChevronRight size={13} />
        <span className="text-gray-800">Profile</span>
      </div>

      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Profile</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your account and view your activity.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#edf4e6] text-[#527c2d] px-3 py-2 rounded-lg text-xs font-medium w-fit">
          <ShieldCheck size={16} />
          Verified Member
        </div>
      </div>

      {/* Profile tabs */}
      <div className="flex gap-6 border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab("profile")}
          className={`flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition ${
            activeTab === "profile"
              ? "border-[#6B9638] text-[#527c2d]"
              : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
        >
          <UserRound size={16} />
          Profile
        </button>

        <button
          onClick={() => setActiveTab("settings")}
          className={`flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition ${
            activeTab === "settings"
              ? "border-[#6B9638] text-[#527c2d]"
              : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
        >
          <Settings size={16} />
          Account Settings
        </button>
      </div>

      {activeTab === "profile" ? (
        <div className="space-y-5">
          {/* Member card */}
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#edf4e6] flex items-center justify-center text-[#6B9638]">
                  <UserRound size={27} />
                </div>

                <div>
                  <h2 className="text-lg font-semibold">Kefantos</h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Member Since: 26.11.2026
                  </p>
                </div>
              </div>

              <div className="sm:text-right">
                <p className="text-xs text-gray-500">TrustScore</p>
                <p className="text-2xl font-semibold text-[#6B9638]">
                  100%
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-medium">Level 0</span>
                <span className="text-gray-500">
                  $150 to next level
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                <div className="h-full w-0 bg-[#6B9638] rounded-full" />
              </div>

              <div className="flex justify-end mt-3">
                <Link
                  href="/wallet"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B9638] hover:underline"
                >
                  Finish now
                  <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {profileStats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-gray-500">
                      {item.label}
                    </span>
                    <Icon size={16} className="text-[#6B9638]" />
                  </div>

                  <p className="text-xl font-semibold">{item.value}</p>
                </div>
              );
            })}
          </div>

          {/* Account details */}
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-sm">Profile Overview</h3>
            </div>

            <div className="divide-y divide-gray-100">
              {[
                ["Username", "Kefantos"],
                ["My balance", "$0"],
                ["Total deposit", "$0"],
                ["Total orders", "0"],
                ["Returned orders", "0"],
                ["Total BINs NoVBV", "0"],
                ["Refund requested orders", "0"],
                ["Current level", "Level 0"],
                ["TrustScore", "100%"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 px-4 py-3 text-xs"
                >
                  <span className="text-gray-500">{label}</span>
                  <span className="font-medium text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Refund limit */}
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <RefreshCcw size={17} className="text-[#6B9638]" />
              <h3 className="font-semibold text-sm">Limit refund</h3>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs font-medium">
                  Trust Score Ignores
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Only available for Level 3 or higher.
                </p>
              </div>

              <span className="text-sm font-semibold bg-gray-50 rounded-lg px-3 py-2 w-fit">
                0 / 15
              </span>
            </div>

            <div className="mt-4 bg-[#f7f9f4] rounded-lg p-3 flex gap-2">
              <CircleHelp
                size={16}
                className="text-[#6B9638] shrink-0 mt-0.5"
              />
              <p className="text-xs text-gray-600 leading-5">
                Trust Score Ignores means a purchase and refund for that
                card will be excluded from the TrustScore calculation.
              </p>
            </div>
          </div>

          {/* Points */}
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Star size={17} className="text-[#6B9638]" />
              <h3 className="font-semibold text-sm">Account Points</h3>
            </div>

            <p className="text-xs text-gray-600 leading-5">
              For every <strong>$1,000</strong> deposited,{" "}
              <strong>25 points</strong> will be credited to your account.
            </p>

            <div className="mt-4 flex items-center justify-between bg-gray-50 rounded-lg px-3 py-3">
              <span className="text-xs text-gray-500">Your points</span>
              <span className="font-semibold text-lg">0</span>
            </div>
          </div>

          {/* TrustScore explanation */}
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold text-sm mb-3">
              Refunds and TrustScore
            </h3>

            <p className="text-xs text-gray-600 leading-5">
              If a refund fails, it may mean that your TrustScore is too
              low. Your TrustScore is calculated using the following
              formula:
            </p>

            <div className="my-4 bg-[#f7f9f4] rounded-lg p-4 text-center">
              <p className="text-sm font-semibold text-[#527c2d]">
                TrustScore = ((Total Spent - Total Refunds) / Total Spent)
                × 100
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <p>
                <strong>Total Spent:</strong>{" "}
                Total amount of purchases.
              </p>
              <p>
                <strong>Total Refunds:</strong>{" "}
                Amount of refunded cards.
              </p>
              <p>
                <strong>TrustScore:</strong>{" "}
                Your total TrustScore in percent.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Account Settings */
        <div className="max-w-2xl">
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-[#edf4e6] flex items-center justify-center text-[#6B9638]">
                <LockKeyhole size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-sm">Change Password</h2>
                <p className="text-xs text-gray-500 mt-1">
                  Update your account password.
                </p>
              </div>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-2">
                  Current Password
                </label>
                <input
                  type={showPasswords ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  placeholder="Enter current password"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#6B9638]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-2">
                  New Password
                </label>
                <input
                  type={showPasswords ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                  placeholder="Enter new password"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#6B9638]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-2">
                  Confirm New Password
                </label>
                <input
                  type={showPasswords ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                  placeholder="Confirm new password"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#6B9638]"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowPasswords(!showPasswords)}
                className="flex items-center gap-2 text-xs text-gray-500 hover:text-[#6B9638]"
              >
                {showPasswords ? <EyeOff size={15} /> : <Eye size={15} />}
                {showPasswords ? "Hide passwords" : "Show passwords"}
              </button>

              {message && (
                <div className="bg-[#f7f9f4] border border-[#e2ead9] rounded-lg p-3 text-xs text-gray-700">
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="bg-[#6B9638] hover:bg-[#587e2e] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition"
              >
                Update Password
              </button>
            </form>
          </div>

          <div className="mt-4 bg-[#f7f9f4] rounded-lg p-4 flex gap-2">
            <ShieldCheck size={17} className="text-[#6B9638] shrink-0" />
            <p className="text-xs text-gray-600 leading-5">
              Password changes will need to be connected to the account
              authentication system before they can take effect.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
