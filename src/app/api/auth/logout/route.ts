
import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  USER_SESSION_COOKIE,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  const response = NextResponse.redirect(
    new URL("/login", request.url),
    { status: 303 }
  );

  response.cookies.delete(ADMIN_SESSION_COOKIE);
  response.cookies.delete(USER_SESSION_COOKIE);

  return response;
}
