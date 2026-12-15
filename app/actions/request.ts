"use server";

import { after } from "next/server";
import { publicClient } from "@/lib/supabase/public";
import { sendTelegram } from "@/lib/telegram";
import { requestSchema, type RequestInput, type RequestState } from "@/lib/request-schema";

function telegramText(r: RequestInput) {
  return [
    "🔴 ახალი მოთხოვნა — Master Sound",
    `ღონისძიება: ${r.event_type}`,
    r.event_date && `თარიღი: ${r.event_date}`,
    r.place && `ადგილი: ${r.place}`,
    r.guests && `სტუმრები: ${r.guests}`,
    r.services.length && `მჭირდება: ${r.services.join(", ")}`,
    r.set_code && `სეტი: SET ${r.set_code}`,
    r.equipment.length && `ტექნიკა: ${r.equipment.join(", ")}`,
    r.name && `სახელი: ${r.name}`,
    `ტელეფონი: ${r.phone}`,
    r.note && `დამატებით: ${r.note}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function submitRequest(_prev: RequestState, form: FormData): Promise<RequestState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(form.get("website") ?? "").trim()) return { status: "ok", saved: true };

  const parsed = requestSchema.safeParse({
    event_type: form.get("event_type"),
    event_date: form.get("event_date") || undefined,
    place: form.get("place") || undefined,
    guests: form.get("guests") || undefined,
    services: form.getAll("services"),
    set_code: form.get("set_code") || undefined,
    equipment: form.getAll("equipment"),
    name: form.get("name") || undefined,
    phone: form.get("phone") ?? "",
    note: form.get("note") || undefined,
  });
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) fields[String(issue.path[0])] ??= issue.message;
    return { status: "error", message: "შეამოწმეთ მონიშნული ველები.", fields };
  }

  const r = parsed.data;
  const db = publicClient();
  let saved = false;
  if (db) {
    // No .select() after insert: the public role may insert but not read requests.
    const { error } = await db.from("requests").insert({ ...r, status: "new" });
    if (error) {
      console.error("requests insert", error);
      return { status: "error", message: "მოთხოვნა ვერ შეინახა. სცადეთ თავიდან ან მოგვწერეთ WhatsApp-ით." };
    }
    saved = true;
  }

  after(() => sendTelegram(telegramText(r)));
  return { status: "ok", saved };
}
