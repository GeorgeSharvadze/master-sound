import { z } from "zod";

export const EVENT_TYPES = ["ქორწილი", "კონცერტი", "კორპორატიული", "კონფერენცია", "წვეულება", "ფესტივალი", "სხვა"] as const;
export const SERVICES = ["ხმა", "განათება", "სცენა", "გადახურვა", "ეკრანი"] as const;

const optText = (max: number) =>
  z.string().trim().max(max).optional().transform((v) => (v ? v : null));

export const requestSchema = z.object({
  event_type: z.enum(EVENT_TYPES, { message: "აირჩიეთ ღონისძიების ტიპი" }),
  event_date: z
    .string()
    .optional()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || /^\d{4}-\d{2}-\d{2}$/.test(v), "თარიღი არასწორია"),
  place: optText(200),
  guests: z
    .string()
    .optional()
    .transform((v) => (v ? Number(v) : null))
    .refine((v) => v === null || (Number.isInteger(v) && v > 0 && v < 1_000_000), "სტუმრების რაოდენობა არასწორია"),
  services: z.array(z.enum(SERVICES)).max(SERVICES.length),
  set_code: z
    .string()
    .optional()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || ["S", "M", "L"].includes(v), "სეტი არასწორია"),
  equipment: z.array(z.string().trim().min(1).max(120)).max(30),
  name: optText(120),
  phone: z
    .string()
    .trim()
    .min(1, "მიუთითეთ ტელეფონი")
    .max(40)
    .refine((v) => v.replace(/\D/g, "").length >= 9, "ტელეფონის ნომერი არასწორია"),
  note: optText(2000),
});

export type RequestInput = z.infer<typeof requestSchema>;

export type RequestState =
  | { status: "idle" }
  | { status: "ok"; saved: boolean }
  | { status: "error"; message: string; fields?: Record<string, string> };
