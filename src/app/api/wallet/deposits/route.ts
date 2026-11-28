
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { supabaseAdmin } from "@/lib/supabaseAdmin";
import {
  USER_SESSION_COOKIE,
  hashToken,
} from "@/lib/auth";

async function getAuthenticatedUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(USER_SESSION_COOKIE)?.value;

  if (!token) return null;

  const { data: session, error } = await supabaseAdmin
    .from("sessions")
    .select("user_id, expires_at")
    .eq("token_hash", hashToken(token))
    .maybeSingle();

  if (
    error ||
    !session ||
    new Date(session.expires_at).getTime() <= Date.now()
  ) {
    return null;
  }

  return session.user_id;
}

export async function GET() {
  const userId = await getAuthenticatedUser();

  if (!userId) {
    return NextResponse.json(
      { error: "Please sign in again." },
      { status: 401 }
    );
  }

  const { data, error } = await supabaseAdmin
    .from("deposits")
    .select("id, network, amount, tx_hash, status, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Deposit history error:", error);
    return NextResponse.json(
      { error: "Unable to load deposit history." },
      { status: 500 }
    );
  }

  return NextResponse.json({ deposits: data });
}

export async function POST(request: NextRequest) {
  const userId = await getAuthenticatedUser();

  if (!userId) {
    return NextResponse.json(
      { error: "Please sign in again." },
      { status: 401 }
    );
  }

  let body: {
    network?: string;
    amount?: number;
    txHash?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }

  const network = body.network;
  const amount = Number(body.amount);
  const txHash =
    typeof body.txHash === "string" ? body.txHash.trim() : "";

  if (!["USDT_TRC20", "USDT_BEP20"].includes(network ?? "")) {
    return NextResponse.json(
      { error: "Select a valid USDT network." },
      { status: 400 }
    );
  }

  if (!Number.isFinite(amount) || amount < 15 || amount > 1000000) {
    return NextResponse.json(
      { error: "Deposit amount must be between $15 and $1,000,000." },
      { status: 400 }
    );
  }

  const validHash =
    network === "USDT_BEP20"
      ? /^0x[a-fA-F0-9]{64}$/.test(txHash)
      : /^[a-fA-F0-9]{64}$/.test(txHash);

  if (!validHash) {
    return NextResponse.json(
      { error: "Enter a valid transaction hash for the selected network." },
      { status: 400 }
    );
  }

  const { data, error } = await supabaseAdmin
    .from("deposits")
    .insert({
      user_id: userId,
      network,
      amount,
      tx_hash: txHash,
      status: "pending",
    })
    .select("id, network, amount, tx_hash, status, created_at")
    .single();

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json(
        { error: "This transaction has already been submitted." },
        { status: 409 }
      );
    }

    console.error("Deposit submission error:", error);

    return NextResponse.json(
      { error: "Unable to submit your deposit. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      message: "Deposit submitted for review.",
      deposit: data,
    },
    { status: 201 }
  );
}
