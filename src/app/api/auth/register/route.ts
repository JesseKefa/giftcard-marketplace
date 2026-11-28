
import { NextRequest, NextResponse } from "next/server";
import { randomBytes, createHash } from "crypto";
import argon2 from "argon2";
import { z } from "zod";

import { supabaseAdmin } from "@/lib/supabaseAdmin";

const registrationSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters.")
    .max(30, "Username cannot exceed 30 characters.")
    .regex(/^[a-zA-Z0-9_]+$/, "Use only letters, numbers and underscores."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password is too long."),
  telegramUsername: z
    .string()
    .trim()
    .min(2, "Enter your Telegram username.")
    .max(50, "Telegram username is too long."),
});

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function POST(request: NextRequest) {
  let createdUserId: number | null = null;

  try {
    const body = await request.json();
    const parsed = registrationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid information.",
        },
        { status: 400 }
      );
    }

    const username = parsed.data.username;
    const normalizedUsername = username.toLowerCase();
    
    if (
  normalizedUsername ===
  process.env.ADMIN_USERNAME?.toLowerCase()
) {
  return NextResponse.json(
    { error: "That username is reserved." },
    { status: 409 }
  );
}
    
    
    const telegramUsername = parsed.data.telegramUsername.replace(/^@/, "");

    if (!/^[a-zA-Z0-9_]{5,32}$/.test(telegramUsername)) {
      return NextResponse.json(
        { error: "Enter a valid Telegram username." },
        { status: 400 }
      );
    }

    // Hash the password before storing it.
    const passwordHash = await argon2.hash(parsed.data.password, {
      type: argon2.argon2id,
    });

    // Create the user through Supabase's HTTPS API.
    const { data: newUser, error: userError } = await supabaseAdmin
      .from("users")
      .insert({
        username,
        normalized_username: normalizedUsername,
        password_hash: passwordHash,
        telegram_username: telegramUsername,
      })
      .select("id, username")
      .single();

    if (userError) {
      if (userError.code === "23505") {
        return NextResponse.json(
          { error: "That username is already taken." },
          { status: 409 }
        );
      }

      console.error("User creation failed:", userError);

      return NextResponse.json(
        { error: "Could not create your account. Please try again." },
        { status: 500 }
      );
    }

    createdUserId = newUser.id;

    // Generate a random session token.
    const sessionToken = randomBytes(32).toString("hex");
    const tokenHash = hashToken(sessionToken);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    // Store only the hashed session token.
    const { error: sessionError } = await supabaseAdmin
      .from("sessions")
      .insert({
        user_id: newUser.id,
        token_hash: tokenHash,
        expires_at: expiresAt.toISOString(),
      });

    if (sessionError) {
      console.error("Session creation failed:", sessionError);

      // Avoid leaving an account without its initial session.
      await supabaseAdmin
        .from("users")
        .delete()
        .eq("id", newUser.id);

      return NextResponse.json(
        { error: "Could not start your session. Please try again." },
        { status: 500 }
      );
    }

    const response = NextResponse.json({
      success: true,
      username: newUser.username,
    });

    response.cookies.set("patrick_stash_session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      expires: expiresAt,
    });

    return response;
  } catch (error) {
    console.error("Registration error:", error);

    return NextResponse.json(
      { error: "Something went wrong while creating your account." },
      { status: 500 }
    );
  }
}
