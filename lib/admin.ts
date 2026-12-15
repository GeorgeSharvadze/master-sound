import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { serverClient } from "./supabase/server";
import { hasSupabase } from "./supabase/env";

/** Comma-separated allow-list from env ADMIN_EMAILS (checked in addition to the DB admins table). */
export function isAllowedEmail(email: string | null | undefined) {
  if (!email) return false;
  const list = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(email.toLowerCase());
}

export async function getAdmin() {
  await connection(); // admin pages are always per-request
  if (!hasSupabase) return null;
  const sb = await serverClient();
  const { data } = await sb.auth.getClaims();
  const email = (data?.claims?.email as string | undefined) ?? null;
  if (!isAllowedEmail(email)) return null;
  return { sb, email: email! };
}

/** For pages and server actions: redirects to the login page when not an admin. */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

/** "555 21 51 15" / "+995555215115" -> "995555215115" */
export function waDigits(phone: string | null | undefined) {
  const d = (phone ?? "").replace(/\D/g, "");
  if (d.length === 9 && d.startsWith("5")) return `995${d}`;
  return d;
}
