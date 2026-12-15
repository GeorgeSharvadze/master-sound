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

const SHORT = ["ეკრანი", "სცენა", "გადახურვა", "განათება", "ხმა"];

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
      <fieldset className="grid gap-2">
        <legend className="text-sm font-medium">მოკლე მნიშვნელობები ფეიდერებზე</legend>
        <div className="grid grid-cols-5 gap-2">
          {SHORT.map((label, i) => (
            <label key={label} className="text-xs">{label}<input name={`short_${i}`} maxLength={12} defaultValue={set.short_ka?.[i] ?? ""} /></label>
          ))}
        </div>
      </fieldset>
      <label>ფასი ₾-დან (ცარიელი = არ ჩანს საიტზე)<input name="price_from" inputMode="decimal" defaultValue={set.price_from ?? ""} /></label>
      <div className="flex flex-wrap items-center gap-4">
        <Submit>შენახვა</Submit>
        <Notice ok={state.ok} error={state.error} />
      </div>
    </form>
  );
}
