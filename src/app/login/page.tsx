
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    // Simple visual CAPTCHA check.
    if (captcha.trim() !== "11") {
      setError("Incorrect CAPTCHA. Please try again.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
          rememberMe,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to sign in.");
        return;
      }

      if (data.role === "admin") {
        router.replace("/admin");
      } else {
        router.replace("/news");
      }

      router.refresh();
    } catch {
      setError("Unable to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-[#f4f5f7]">

      <div className="text-center mb-8"></div>

      <div className="w-full max-w-[420px] bg-white border border-gray-200 rounded-md shadow-lg">
        <div className="p-8">

          <h2 className="text-center text-2xl font-semibold text-gray-800 mb-8">
            Login
          </h2>

          <form onSubmit={handleLogin} className="space-y-5">

            <input
              type="text"
              placeholder="Username"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full h-12 px-4 bg-white border border-gray-300 rounded-sm text-gray-800 outline-none focus:border-[#8FBD56]"
            />

            <input
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 px-4 bg-white border border-gray-300 rounded-sm text-gray-800 outline-none focus:border-[#8FBD56]"
            />

            <div className="flex gap-2">

              <input
                type="text"
                placeholder="Captcha"
                required
                value={captcha}
                onChange={(e) => setCaptcha(e.target.value)}
                className="flex-1 min-w-0 h-12 px-4 border border-gray-300 rounded-sm text-gray-800 outline-none focus:border-[#8FBD56]"
              />

              <div className="w-[110px] h-12 flex items-center justify-center bg-[#edf2e7] border border-gray-300 text-[#638b37] font-bold tracking-widest">
                7 + 4
              </div>

            </div>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-sm p-3">
                {error}
              </div>
            )}

            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-[#8FBD56]"
              />
              Remember Me
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-[#8FBD56] hover:bg-[#7da94a] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-sm transition"
            >
              {loading ? "Signing in..." : "Login"}
            </button>

          </form>

          <div className="text-center text-sm text-gray-600 mt-6">
            Not a member?
            <Link
              href="/register"
              className="text-[#78a641] font-semibold ml-1 hover:underline"
            >
              Create an Account
            </Link>
          </div>

        </div>
      </div>

    </main>
  );
}
