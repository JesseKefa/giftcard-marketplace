export const instant = false;

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionToken,
} from "@/lib/auth";


export default async function AdminDashboard() {
  const cookieStore = await cookies();
  const adminToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (!adminToken) {
    redirect("/login");
  }

  const admin = verifyAdminSessionToken(adminToken);

  if (!admin) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#f4f5f7] text-[#252a32]">
      <header className="bg-[#1f3825] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-xl font-bold tracking-wide">
              PATRICK STASH
            </h1>
            <p className="mt-1 text-sm text-white/70">
              Administration Panel
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-white/80 sm:block">
              Signed in as {admin.username}
            </span>

            <form action="/api/auth/logout" method="POST">
              <button
                type="submit"
                className="rounded-md border border-white/30 px-4 py-2 text-sm hover:bg-white/10"
              >
                Logout
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold">Dashboard Overview</h2>
          <p className="mt-2 text-sm text-gray-500">
            Manage your marketplace from one place.
          </p>
        </div>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Total Users",
              value: "—",
              description: "User records will appear here",
            },
            {
              title: "Pending Deposits",
              value: "—",
              description: "Deposit feature not connected yet",
            },
            {
              title: "Completed Deposits",
              value: "—",
              description: "Awaiting deposit integration",
            },
            {
              title: "Marketplace Orders",
              value: "—",
              description: "Order management coming next",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-gray-500">
                {item.title}
              </p>
              <p className="mt-3 text-3xl font-bold">{item.value}</p>
              <p className="mt-2 text-xs text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">User Management</h3>
            <p className="mt-2 text-sm text-gray-500">
              View registered users, account details and account status.
            </p>
            <div className="mt-5 rounded-md bg-gray-50 p-4 text-sm text-gray-500">
              User management will be connected to the database next.
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Deposit Management</h3>
            <p className="mt-2 text-sm text-gray-500">
              Review incoming deposits and manage their confirmation status.
            </p>
            <div className="mt-5 rounded-md bg-gray-50 p-4 text-sm text-gray-500">
              TRC20 and BEP20 deposit management will be added in the next
              stage.
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Marketplace Management</h3>
            <p className="mt-2 text-sm text-gray-500">
              Manage legitimate gift-card listings, products and orders.
            </p>
            <div className="mt-5 rounded-md bg-gray-50 p-4 text-sm text-gray-500">
              Marketplace controls are not connected yet.
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Admin Account</h3>
            <p className="mt-2 text-sm text-gray-500">
              Your administrator session is authenticated independently of
              the user database.
            </p>
            <div className="mt-5 flex items-center gap-2 rounded-md bg-green-50 p-4 text-sm text-green-800">
              <span className="h-2 w-2 rounded-full bg-green-600" />
              Admin authentication active
            </div>
          </div>
        </section>

        <p className="mt-8 text-center text-xs text-gray-400">
          Patrick Stash Administration · Initial dashboard
        </p>
      </div>
    </main>
  );
}
