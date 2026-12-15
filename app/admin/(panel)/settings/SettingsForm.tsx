"use client";

import { useActionState } from "react";
import { saveSettings, type FormState } from "../../actions";
import { Notice, Submit } from "@/components/admin/ui";
import type { Settings } from "@/lib/types";

export function SettingsForm({ settings }: { settings: Settings }) {
  const [state, action] = useActionState<FormState, FormData>(saveSettings, {});
  return (
    <form action={action} className="grid gap-4 max-w-xl bg-console border border-line rounded-card p-6">
      <label>ტელეფონი / WhatsApp (ქვეყნის კოდით)<input name="whatsapp" inputMode="tel" defaultValue={settings.whatsapp} placeholder="995555215115" /></label>
      <label>მეორე ტელეფონი<input name="phone2" inputMode="tel" defaultValue={settings.phone2} placeholder="995593697007" /></label>
      <label>Instagram<input name="instagram" type="url" defaultValue={settings.instagram} placeholder="https://instagram.com/…" /></label>
      <label>Facebook<input name="facebook" type="url" defaultValue={settings.facebook} placeholder="https://facebook.com/…" /></label>
      <label>TikTok<input name="tiktok" type="url" defaultValue={settings.tiktok} placeholder="https://tiktok.com/@…" /></label>
      <div className="flex flex-wrap items-center gap-4">
        <Submit>შენახვა</Submit>
        <Notice ok={state.ok} error={state.error} />
      </div>
    </form>
  );
}
