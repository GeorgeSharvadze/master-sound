"use client";

import { useActionState } from "react";
import { saveSet, type FormState } from "../../actions";
import { Notice, Submit } from "@/components/admin/ui";
import type { EventSet } from "@/lib/types";

const FIELDS = [
  ["audience_ka", "ვისთვის"],
  ["screen_ka", "ეკრანი"],
  ["stage_ka", "სცენა"],
  ["roof_ka", "გადახურვა"],
  ["light_ka", "განათება"],
  ["sound_ka", "ხმა"],
] as const;

export function SetForm({ set }: { set: EventSet }) {
  const [state, action] = useActionState<FormState, FormData>(saveSet, {});
  return (
    <form action={action} className="grid gap-4 bg-console border border-line rounded-card p-6">
      <input type="hidden" name="id" value={set.id} />
      <div className="flex flex-wrap items-end gap-4">
        <span className="font-display text-xl tracking-widest">SET {set.code}</span>
        <label className="flex-1 min-w-40">სახელი<input name="name" required defaultValue={set.name} /></label>
      </div>
      {FIELDS.map(([k, label]) => (
        <label key={k}>{label}<input name={k} defaultValue={set[k]} /></label>
      ))}
      <label>ფასი ₾-დან (ცარიელი = არ ჩანს)<input name="price_from" inputMode="decimal" defaultValue={set.price_from ?? ""} /></label>
      <label className="!flex items-center gap-2">
        <input type="checkbox" name="is_featured" defaultChecked={set.is_featured} className="!min-h-0 w-5 h-5" />
        POPULAR (გამოკვეთილი)
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Submit>შენახვა</Submit>
        <Notice ok={state.ok} error={state.error} />
      </div>
    </form>
  );
}
