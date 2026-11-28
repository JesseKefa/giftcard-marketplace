
import { NextRequest, NextResponse } from "next/server";
import argon2 from "argon2";
import { z } from "zod";

import { supabaseAdmin } from "@/lib/supabaseAdmin";
import {
  ADMIN_SESSION_COOKIE,
  USER_SESSION_COOKIE,
  createAdminSessionToken,
  createUserSessionToken,
  hashToken,
} from "@/lib/auth";

const loginSchema = z.object({
  username: z.string().trim().min(1).max(30),
  password: z.string().min(1).max(128),
  rememberMe: z.boolean().optional().default(false),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Enter your username and password." },
        { status: 400 }
      );
    }

    const { username, password, rememberMe } = parsed.data;
    const normalizedUsername = username.toLowerCase();

    // ADMIN LOGIN: independent of Supabase.
    const adminUsername = process.env.ADMIN_USERNAME;
    const encodedAdminHash = process.env.ADMIN_PASSWORD_HASH_B64;

    const adminPasswordHash = encodedAdminHash
      ? Buffer.from(encodedAdminHash, "base64").toString("utf8")
      : undefined;

    if (
      adminUsername &&
      normalizedUsername === adminUsername.toLowerCase()
    ) {
      if (!adminPasswordHash?.startsWith("$argon2id$")) {
        console.error("Admin password hash is missing or invalid.");

        return NextResponse.json(
          { error: "Admin login is not configured correctly." },
          { status: 500 }
        );
      }

      const validPassword = await argon2.verify(
        adminPasswordHash,
        password
      );

      if (!validPassword) {
        return NextResponse.json(
          { error: "Invalid username or password." },
          { status: 401 }
        );
      }

      const adminLifetime = rememberMe
        ? 30 * 24 * 60 * 60 * 1000
        : 8 * 60 * 60 * 1000;

      const adminToken = createAdminSessionToken(
        adminUsername,
        adminLifetime
      );

      const response = NextResponse.json({
        success: true,
        username: adminUsername,
        role: "admin",
      });

      response.cookies.set(ADMIN_SESSION_COOKIE, adminToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: Math.floor(adminLifetime / 1000),
      });

      response.cookies.delete(USER_SESSION_COOKIE);

      return response;
    }

    // REGULAR USER LOGIN: authenticate through Supabase.
    const { data: user, error: userError } = await supabaseAdmin
      .from("users")
      .select("id, username, password_hash")
      .eq("normalized_username", normalizedUsername)
      .maybeSingle();

    if (userError) {
      console.error("User lookup failed:", userError);

      return NextResponse.json(
        { error: "Unable to reach the account service. Please try again." },
        { status: 503 }
      );
    }

    if (!user) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const validPassword = await argon2.verify(
      user.password_hash,
      password
    );

    if (!validPassword) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    // Create a random session token.
    const sessionToken = createUserSessionToken();
    const tokenHash = hashToken(sessionToken);

    const expiresAt = new Date();

    if (rememberMe) {
      expiresAt.setDate(expiresAt.getDate() + 30);
    } else {
      expiresAt.setDate(expiresAt.getDate() + 1);
    }

    const { error: sessionError } = await supabaseAdmin
      .from("sessions")
      .insert({
        user_id: user.id,
        token_hash: tokenHash,
        expires_at: expiresAt.toISOString(),
      });

    if (sessionError) {
      console.error("Session creation failed:", sessionError);

      return NextResponse.json(
        { error: "Could not start your session. Please try again." },
        { status: 500 }
      );
    }

    const response = NextResponse.json({
      success: true,
      username: user.username,
      role: "user",
    });

    response.cookies.set(USER_SESSION_COOKIE, sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      ...(rememberMe ? { expires: expiresAt } : {}),
    });

    response.cookies.delete(ADMIN_SESSION_COOKIE);

    return response;
  } catch (error) {
    console.error("Login error:", error);

    return NextResponse.json(
      { error: "Something went wrong while signing in." },
      { status: 500 }
    );
  }
}
