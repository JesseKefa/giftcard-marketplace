
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [telegramUsername, setTelegramUsername] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
          telegramUsername,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Registration failed.");
        setLoading(false);
        return;
      }

      router.replace("/news");
      router.refresh();
    } catch {
      setError("Unable to connect. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-[#f4f5f7]">
      <div className="text-center mb-8"></div>

      <div className="w-full max-w-[420px] bg-white border border-gray-200 rounded-md shadow-lg">
        <div className="p-8">
          <h2 className="text-center text-2xl font-semibold text-gray-800 mb-8">
            Create Account
          </h2>

          <form onSubmit={handleRegister} className="space-y-5">
            <input
              type="text"
              placeholder="Username"
              autoComplete="username"
              required
              minLength={3}
              maxLength={30}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full h-12 px-4 border border-gray-300 rounded-sm text-gray-800 outline-none focus:border-[#8FBD56]"
            />

            <input
              type="password"
              placeholder="Password"
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={128}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 px-4 border border-gray-300 rounded-sm text-gray-800 outline-none focus:border-[#8FBD56]"
            />

            <input
              type="text"
              placeholder="Telegram Username"
              autoComplete="off"
              required
              value={telegramUsername}
              onChange={(e) => setTelegramUsername(e.target.value)}
              className="w-full h-12 px-4 border border-gray-300 rounded-sm text-gray-800 outline-none focus:border-[#8FBD56]"
            />

            <label className="flex items-start gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                required
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="h-4 w-4 mt-0.5 accent-[#8FBD56]"
              />

              <span>
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="font-medium text-[#6B9638] hover:underline"
                >
                  Terms and Conditions
                </Link>
              </span>
            </label>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-sm p-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !agreed}
              className="w-full h-12 bg-[#8FBD56] hover:bg-[#7da94a] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-sm transition"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="text-center text-sm text-gray-600 mt-6">
            Already a member?
            <Link
              href="/login"
              className="text-[#78a641] font-semibold ml-1 hover:underline"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
