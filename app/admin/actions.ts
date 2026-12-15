"use server";

import { refresh, updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { CATALOG_TAG } from "@/lib/data";
import { isAllowedEmail, requireAdmin } from "@/lib/admin";
import { serverClient } from "@/lib/supabase/server";
import { hasSupabase } from "@/lib/supabase/env";
import { REQUEST_STATUSES } from "@/lib/types";

export type FormState = { ok?: string; error?: string };

// ---------- Auth ----------
export async function sendMagicLink(_prev: FormState, fd: FormData): Promise<FormState> {
  if (!hasSupabase) return { error: "Supabase ჯერ არ არის დაკავშირებული." };
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  if (!z.email().safeParse(email).success) return { error: "ელფოსტა არასწორია." };
  // Same answer for unknown emails, so the allow-list can't be probed.
  const sent: FormState = { ok: "თუ ეს ელფოსტა ადმინისტრატორისაა, შესვლის ბმული გამოგზავნილია." };
  if (!isAllowedEmail(email)) return sent;

  const h = await headers();
  const origin = `${h.get("x-forwarded-proto") ?? "https"}://${h.get("host")}`;
  const sb = await serverClient();
  const { error } = await sb.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${origin}/auth/callback?next=/admin`, shouldCreateUser: true },
  });
  if (error) {
    console.error("signInWithOtp", error);
    return { error: "ბმული ვერ გაიგზავნა. სცადეთ ცოტა ხანში." };
  }
  return sent;
}

export async function signOut() {
  const sb = await serverClient();
  await sb.auth.signOut();
  redirect("/admin/login");
}

// ---------- Requests ----------
export async function setRequestStatus(fd: FormData) {
  const { sb } = await requireAdmin();
  const id = z.uuid().parse(fd.get("id"));
  const status = z.enum(REQUEST_STATUSES).parse(fd.get("status"));
  const { error } = await sb.from("requests").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  refresh();
}

// ---------- Equipment ----------
const lines = (v: FormDataEntryValue | null) =>
  String(v ?? "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
const optNum = z
  .string()
  .trim()
  .transform((v) => (v === "" ? null : Number(v.replace(",", "."))))
  .refine((v) => v === null || (Number.isFinite(v) && v >= 0), "ფასი არასწორია");

const equipmentSchema = z.object({
  category_id: z.uuid("აირჩიეთ კატეგორია"),
  brand: z.string().trim().max(60).transform((v) => v || null),
  model: z.string().trim().max(80).transform((v) => v || null),
  badge: z.string().trim().min(1, "რაიდერის სახელი სავალდებულოა").max(40),
  name_ka: z.string().trim().min(1, "სახელი სავალდებულოა").max(120),
  description_ka: z.string().trim().max(1000),
  price_from: optNum,
  quantity: z.coerce.number().int().min(0).max(100000),
  is_active: z.boolean(),
});

async function uploadPhoto(sb: Awaited<ReturnType<typeof serverClient>>, file: File) {
  if (!file.type.startsWith("image/")) throw new Error("ფაილი სურათი არ არის.");
  if (file.size > 4 * 1024 * 1024) throw new Error("ფოტო 4 MB-ზე დიდია.");
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await sb.storage.from("equipment").upload(path, file, { contentType: file.type });
  if (error) throw new Error(error.message);
  return sb.storage.from("equipment").getPublicUrl(path).data.publicUrl;
}

async function removePhoto(sb: Awaited<ReturnType<typeof serverClient>>, url: string | null) {
  const path = url?.split("/storage/v1/object/public/equipment/")[1];
  if (path) await sb.storage.from("equipment").remove([decodeURIComponent(path)]);
}

export async function saveEquipment(_prev: FormState, fd: FormData): Promise<FormState> {
  const { sb } = await requireAdmin();
  const id = String(fd.get("id") ?? "");
  const parsed = equipmentSchema.safeParse({
    category_id: fd.get("category_id"),
    brand: fd.get("brand") ?? "",
    model: fd.get("model") ?? "",
    badge: fd.get("badge") ?? "",
    name_ka: fd.get("name_ka") ?? "",
    description_ka: fd.get("description_ka") ?? "",
    price_from: fd.get("price_from") ?? "",
    quantity: fd.get("quantity") ?? "1",
    is_active: fd.get("is_active") === "on",
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "შეამოწმეთ ველები." };
  const row: Record<string, unknown> = { ...parsed.data, specs: lines(fd.get("specs")) };

  try {
    const current = id
      ? (await sb.from("equipment").select("image_url").eq("id", id).single()).data
      : null;
    const file = fd.get("photo");
    if (file instanceof File && file.size > 0) {
      row.image_url = await uploadPhoto(sb, file);
      await removePhoto(sb, current?.image_url ?? null);
    } else if (fd.get("remove_photo") === "on") {
      row.image_url = null;
      await removePhoto(sb, current?.image_url ?? null);
    }
  } catch (e) {
    return { error: (e as Error).message };
  }

  if (id) {
    const { error } = await sb.from("equipment").update(row).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { data: last } = await sb.from("equipment").select("sort").order("sort", { ascending: false }).limit(1).maybeSingle();
    const { error } = await sb.from("equipment").insert({ ...row, sort: (last?.sort ?? 0) + 1 });
    if (error) return { error: error.message };
  }
  updateTag(CATALOG_TAG);
  redirect("/admin/equipment?saved=1");
}

export async function toggleEquipment(fd: FormData) {
  const { sb } = await requireAdmin();
  const id = z.uuid().parse(fd.get("id"));
  const { error } = await sb.from("equipment").update({ is_active: fd.get("active") === "1" }).eq("id", id);
  if (error) throw new Error(error.message);
  updateTag(CATALOG_TAG);
}

/** Swap sort with the neighbouring item (dir = -1 up, 1 down). */
export async function moveEquipment(fd: FormData) {
  const { sb } = await requireAdmin();
  const id = z.uuid().parse(fd.get("id"));
  const dir = fd.get("dir") === "up" ? -1 : 1;
  const { data: all, error } = await sb.from("equipment").select("id, sort").order("sort").order("name_ka");
  if (error || !all) throw new Error(error?.message);
  const i = all.findIndex((r) => r.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= all.length) return;
  // Renumber everything to keep sort values unique and contiguous.
  [all[i], all[j]] = [all[j], all[i]];
  await Promise.all(all.map((r, k) => (r.sort === k + 1 ? null : sb.from("equipment").update({ sort: k + 1 }).eq("id", r.id))));
  updateTag(CATALOG_TAG);
}

export async function deleteEquipment(fd: FormData) {
  const { sb } = await requireAdmin();
  const id = z.uuid().parse(fd.get("id"));
  const { data } = await sb.from("equipment").select("image_url").eq("id", id).single();
  const { error } = await sb.from("equipment").delete().eq("id", id);
  if (error) throw new Error(error.message);
  await removePhoto(sb, data?.image_url ?? null);
  updateTag(CATALOG_TAG);
  redirect("/admin/equipment");
}

// ---------- Sets ----------
const setSchema = z.object({
  id: z.uuid(),
  name: z.string().trim().min(1).max(40),
  audience_ka: z.string().trim().max(200),
  screen_ka: z.string().trim().max(200),
  stage_ka: z.string().trim().max(200),
  roof_ka: z.string().trim().max(200),
  light_ka: z.string().trim().max(200),
  sound_ka: z.string().trim().max(200),
  short_ka: z.array(z.string().max(12, "მოკლე მნიშვნელობა მაქს. 12 სიმბოლო")).length(5),
  price_from: optNum,
});

export async function saveSet(_prev: FormState, fd: FormData): Promise<FormState> {
  const { sb } = await requireAdmin();
  const keys = ["id", "name", "audience_ka", "screen_ka", "stage_ka", "roof_ka", "light_ka", "sound_ka", "price_from"] as const;
  const parsed = setSchema.safeParse({
    ...Object.fromEntries(keys.map((k) => [k, String(fd.get(k) ?? "")])),
    short_ka: Array.from({ length: 5 }, (_, i) => String(fd.get(`short_${i}`) ?? "").trim()),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "შეამოწმეთ ველები." };
  const { id, ...row } = parsed.data;
  const { error } = await sb.from("sets").update(row).eq("id", id);
  if (error) return { error: error.message };
  updateTag(CATALOG_TAG);
  return { ok: "შენახულია ✓" };
}

// ---------- Settings ----------
const SETTING_KEYS = ["whatsapp", "phone2", "instagram", "facebook", "tiktok"] as const;
const settingsSchema = z.object({
  whatsapp: z.string().transform((v) => v.replace(/\D/g, "")).refine((v) => v === "" || v.length >= 11, "WhatsApp ნომერი ქვეყნის კოდით: 995…"),
  phone2: z.string().transform((v) => v.replace(/\D/g, "")).refine((v) => v === "" || v.length >= 11, "მეორე ნომერი ქვეყნის კოდით: 995…"),
  instagram: z.union([z.literal(""), z.url("Instagram ბმული არასწორია")]),
  facebook: z.union([z.literal(""), z.url("Facebook ბმული არასწორია")]),
  tiktok: z.union([z.literal(""), z.url("TikTok ბმული არასწორია")]),
});

export async function saveSettings(_prev: FormState, fd: FormData): Promise<FormState> {
  const { sb } = await requireAdmin();
  const parsed = settingsSchema.safeParse(Object.fromEntries(SETTING_KEYS.map((k) => [k, String(fd.get(k) ?? "").trim()])));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "შეამოწმეთ ველები." };
  const rows = Object.entries(parsed.data).map(([key, value]) => ({ key, value }));
  const { error } = await sb.from("settings").upsert(rows);
  if (error) return { error: error.message };
  updateTag(CATALOG_TAG);
  return { ok: "შენახულია ✓" };
}
