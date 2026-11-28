
import {
  createHmac,
  createHash,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";

export const USER_SESSION_COOKIE = "patrick_stash_session";
export const ADMIN_SESSION_COOKIE = "patrick_stash_admin";

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("AUTH_SECRET is missing.");
  }

  return secret;
}

// Hash regular user session tokens before storing them in Supabase.
export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

// Create a signed, database-independent admin session.
export function createAdminSessionToken(
  username: string,
  lifetimeMs = 8 * 60 * 60 * 1000
) {
  const payload = Buffer.from(
    JSON.stringify({
      username,
      role: "admin",
      expiresAt: Date.now() + lifetimeMs,
    })
  ).toString("base64url");

  const signature = createHmac("sha256", getAuthSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

// Verify the admin session signature and expiry.
export function verifyAdminSessionToken(token: string) {
  try {
    const [payload, signature] = token.split(".");

    if (!payload || !signature) return null;

    const expectedSignature = createHmac("sha256", getAuthSecret())
      .update(payload)
      .digest();

    const suppliedSignature = Buffer.from(signature, "base64url");

    if (
      suppliedSignature.length !== expectedSignature.length ||
      !timingSafeEqual(suppliedSignature, expectedSignature)
    ) {
      return null;
    }

    const data = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );

    if (
      data.role !== "admin" ||
      typeof data.username !== "string" ||
      typeof data.expiresAt !== "number" ||
      data.expiresAt <= Date.now()
    ) {
      return null;
    }

    return {
      username: data.username as string,
      role: "admin" as const,
    };
  } catch {
    return null;
  }
}

// Generate an unpredictable token for a regular user session.
export function createUserSessionToken() {
  return randomBytes(32).toString("hex");
}
