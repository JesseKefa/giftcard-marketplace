
import dns from "node:dns";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

// Prefer IPv4 because the Supabase connection's IPv6
// addresses are timing out on this network.
dns.setDefaultResultOrder("ipv4first");

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is missing from .env.local");
}

const client = postgres(connectionString, {
  ssl: "require",
  connect_timeout: 15,
  max: 5,
});

export const db = drizzle(client);
