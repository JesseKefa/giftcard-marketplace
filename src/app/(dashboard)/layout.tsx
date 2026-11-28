
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { supabaseAdmin } from "@/lib/supabaseAdmin";
import {
  ADMIN_SESSION_COOKIE,
  USER_SESSION_COOKIE,
  hashToken,
  verifyAdminSessionToken,
} from "@/lib/auth";

import DashboardShell from "./DashboardShell";

// Allow this authenticated route to use request-time data.
export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();

  // Admins use their separate dashboard.
  const adminToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (adminToken && verifyAdminSessionToken(adminToken)) {
    redirect("/admin");
  }

  // Regular users must have a valid session.
  const sessionToken = cookieStore.get(USER_SESSION_COOKIE)?.value;

  if (!sessionToken) {
    redirect("/login");
  }

  const { data: session, error } = await supabaseAdmin
    .from("sessions")
    .select("user_id, expires_at")
    .eq("token_hash", hashToken(sessionToken))
    .maybeSingle();

  if (error) {
    console.error("Session verification failed:", error);
    throw new Error("Unable to verify your session. Please try again.");
  }

  if (!session || new Date(session.expires_at).getTime() <= Date.now()) {
    redirect("/login");
  }

  const { data: user, error: userError } = await supabaseAdmin
    .from("users")
    .select("id")
    .eq("id", session.user_id)
    .maybeSingle();

  if (userError) {
    console.error("User verification failed:", userError);
    throw new Error("Unable to verify your account. Please try again.");
  }

  if (!user) {
    redirect("/login");
  }

  return <DashboardShell>{children}</DashboardShell>;
}
