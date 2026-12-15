import { cacheLife, cacheTag } from "next/cache";
import { publicClient } from "./supabase/public";
import {
  FALLBACK_CATEGORIES,
  FALLBACK_EQUIPMENT,
  FALLBACK_SETS,
  FALLBACK_SETTINGS,
} from "./fallback";
import type { Category, Equipment, EventSet, Settings } from "./types";

export const CATALOG_TAG = "catalog";

type EquipmentDbRow = Omit<Equipment, "category"> & {
  categories: { slug: Equipment["category"] } | null;
};

/** Public catalog, refreshed every 60 s or on demand via updateTag(CATALOG_TAG). */
export async function getCatalog(): Promise<{
  categories: Category[];
  equipment: Equipment[];
}> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CATALOG_TAG);

  const db = publicClient();
  if (!db) return { categories: FALLBACK_CATEGORIES, equipment: FALLBACK_EQUIPMENT };

  const [cats, eq] = await Promise.all([
    db.from("categories").select("id, slug, name_ka, sort").order("sort"),
    db
      .from("equipment")
      .select(
        "id, brand, model, badge, name_ka, specs, description_ka, image_url, price_from, quantity, is_active, sort, categories(slug)",
      )
      .eq("is_active", true)
      .order("sort"),
  ]);
  if (cats.error || eq.error || !cats.data?.length) {
    console.error("getCatalog fallback", cats.error ?? eq.error);
    return { categories: FALLBACK_CATEGORIES, equipment: FALLBACK_EQUIPMENT };
  }
  const equipment = (eq.data as unknown as EquipmentDbRow[])
    .filter((r) => r.categories)
    .map(({ categories, ...r }) => ({ ...r, category: categories!.slug, specs: r.specs ?? [] }));
  return { categories: cats.data as Category[], equipment };
}

export async function getSets(): Promise<EventSet[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CATALOG_TAG);

  const db = publicClient();
  if (!db) return FALLBACK_SETS;
  const { data, error } = await db.from("sets").select("*").order("sort");
  if (error || !data?.length) {
    console.error("getSets fallback", error);
    return FALLBACK_SETS;
  }
  return (data as EventSet[]).map((s) => ({ ...s, short_ka: s.short_ka ?? [] }));
}

export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CATALOG_TAG);

  const db = publicClient();
  if (!db) return FALLBACK_SETTINGS;
  const { data, error } = await db.from("settings").select("key, value");
  if (error || !data) return FALLBACK_SETTINGS;
  const map = Object.fromEntries(data.map((r) => [r.key, r.value ?? ""]));
  return { ...FALLBACK_SETTINGS, ...map } as Settings;
}

/** "995555215115" -> "+995 555 21 51 15" */
export function formatPhone(digits: string) {
  const d = digits.replace(/\D/g, "");
  const m = d.match(/^(995)(\d{3})(\d{2})(\d{2})(\d{2})$/);
  return m ? `+${m[1]} ${m[2]} ${m[3]} ${m[4]} ${m[5]}` : d ? `+${d}` : "";
}
