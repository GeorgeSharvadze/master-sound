export type CategorySlug = "SOUND" | "LIGHT" | "FX" | "STAGE" | "TRUSS" | "SCREEN";

export type Category = {
  id?: string;
  slug: CategorySlug;
  name_ka: string;
  sort: number;
};

export type Equipment = {
  id: string;
  category: CategorySlug;
  /** Brand, e.g. "JBL". Null for generic items. */
  brand: string | null;
  model: string | null;
  /** Latin label shown in the tech rider (e.g. "JBL VTX A12", "Wash MH"). */
  badge: string;
  name_ka: string;
  specs: string[];
  description_ka: string;
  image_url: string | null;
  price_from: number | null;
  quantity: number;
  is_active: boolean;
  sort: number;
};

export type SetCode = "S" | "M" | "L";

export type EventSet = {
  id: string;
  code: SetCode;
  name: string;
  audience_ka: string;
  screen_ka: string;
  stage_ka: string;
  roof_ka: string;
  light_ka: string;
  sound_ka: string;
  /** Short values under the 5 console faders: screen, stage, roof, light, sound. */
  short_ka: string[];
  price_from: number | null;
  is_featured: boolean;
  sort: number;
};

export type Settings = {
  /** Main phone / WhatsApp, digits only with country code, e.g. 995555215115 */
  whatsapp: string;
  phone2: string;
  instagram: string;
  facebook: string;
  tiktok: string;
};

export const REQUEST_STATUSES = [
  "new",
  "contacted",
  "confirmed",
  "done",
  "cancelled",
] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const STATUS_KA: Record<RequestStatus, string> = {
  new: "ახალი",
  contacted: "დაკავშირებული",
  confirmed: "დადასტურებული",
  done: "შესრულებული",
  cancelled: "გაუქმებული",
};

export type RequestRow = {
  id: string;
  created_at: string;
  event_type: string;
  event_date: string | null;
  place: string | null;
  guests: number | null;
  services: string[];
  set_code: string | null;
  equipment: string[];
  name: string | null;
  phone: string | null;
  note: string | null;
  status: RequestStatus;
};
