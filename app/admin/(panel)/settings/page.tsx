import { requireAdmin } from "@/lib/admin";
import { FALLBACK_SETTINGS } from "@/lib/fallback";
import type { Settings } from "@/lib/types";
import { SettingsForm } from "./SettingsForm";

export default async function SettingsPage() {
  const { sb } = await requireAdmin();
  const { data } = await sb.from("settings").select("key, value");
  const settings = { ...FALLBACK_SETTINGS, ...Object.fromEntries((data ?? []).map((r) => [r.key, r.value])) } as Settings;
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-extrabold m-0">პარამეტრები</h1>
      <p className="m-0 text-steel text-sm">ნომრები და სოციალური ბმულები საიტზე ჩანს კონტაქტისა და footer-ის სექციებში.</p>
      <SettingsForm settings={settings} />
    </div>
  );
}
