"use client";

import Image from "next/image";
import { useActionState } from "react";
import { saveEquipment, type FormState } from "../../actions";
import { Notice, Submit } from "@/components/admin/ui";

export type EquipmentFormValues = {
  id?: string; category_id: string; brand: string | null; model: string | null; badge: string; name_ka: string;
  specs: string[]; description_ka: string; image_url: string | null; price_from: number | null; quantity: number; is_active: boolean;
};

export function EquipmentForm({ item, categories }: { item: EquipmentFormValues; categories: { id: string; name_ka: string }[] }) {
  const [state, action] = useActionState<FormState, FormData>(saveEquipment, {});
  return (
    <form action={action} className="grid gap-4 md:grid-cols-2 bg-console border border-line rounded-card p-6">
      {item.id && <input type="hidden" name="id" value={item.id} />}
      <label className="md:col-span-2">სახელი (ქართულად)<input name="name_ka" required defaultValue={item.name_ka} /></label>
      <label>
        კატეგორია
        <select name="category_id" required defaultValue={item.category_id}>
          <option value="" disabled>აირჩიეთ…</option>
          {categories.map((c) => (<option key={c.id} value={c.id}>{c.name_ka}</option>))}
        </select>
      </label>
      <label>სახელი რაიდერში (ლათინურად)<input name="badge" required maxLength={40} defaultValue={item.badge} placeholder="JBL VTX A12, Wash MH…" /></label>
      <label>ბრენდი<input name="brand" defaultValue={item.brand ?? ""} placeholder="JBL" /></label>
      <label>მოდელი<input name="model" defaultValue={item.model ?? ""} placeholder="VTX A12" /></label>
      <label className="md:col-span-2">
        მახასიათებლები (თითო ხაზზე ერთი)
        <textarea name="specs" rows={3} defaultValue={item.specs.join("\n")} />
      </label>
      <label className="md:col-span-2">აღწერა<textarea name="description_ka" rows={3} defaultValue={item.description_ka} /></label>
      <label>ფასი ₾-დან (ცარიელი = „ფასი მოთხოვნით“)<input name="price_from" inputMode="decimal" defaultValue={item.price_from ?? ""} /></label>
      <label>რაოდენობა<input name="quantity" type="number" min={0} defaultValue={item.quantity} /></label>
      <div className="md:col-span-2 grid gap-3">
        <span className="text-sm font-medium">ფოტო</span>
        {item.image_url && (
          <div className="flex items-center gap-4">
            <div className="relative w-40 h-28 rounded-btn overflow-hidden">
              <Image src={item.image_url} alt={item.name_ka} fill sizes="160px" style={{ objectFit: "cover" }} />
            </div>
            <label className="!flex items-center gap-2 !text-sm"><input type="checkbox" name="remove_photo" className="!min-h-0 w-5 h-5" />ფოტოს წაშლა</label>
          </div>
        )}
        <input type="file" name="photo" accept="image/jpeg,image/png,image/webp,image/avif" />
        <small className="text-steel">JPG / PNG / WebP, მაქს. 4 MB</small>
      </div>
      <label className="!flex items-center gap-2 md:col-span-2">
        <input type="checkbox" name="is_active" defaultChecked={item.is_active} className="!min-h-0 w-5 h-5" />
        საიტზე ჩანს
      </label>
      <div className="md:col-span-2 flex flex-wrap items-center gap-4">
        <Submit>შენახვა</Submit>
        <Notice error={state.error} />
      </div>
    </form>
  );
}
