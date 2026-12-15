import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { Submit } from "@/components/admin/ui";
import { moveEquipment, toggleEquipment } from "../../actions";

type Row = {
  id: string; name_ka: string; badge: string; image_url: string | null; is_active: boolean;
  quantity: number; price_from: number | null; sort: number; categories: { name_ka: string } | null;
};

export default async function EquipmentPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { sb } = await requireAdmin();
  const sp = await searchParams;
  const { data, error } = await sb
    .from("equipment")
    .select("id, name_ka, badge, image_url, is_active, quantity, price_from, sort, categories(name_ka)")
    .order("sort")
    .order("name_ka");
  const rows = (data ?? []) as unknown as Row[];

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-extrabold m-0">ტექნიკა <span className="text-steel text-lg">({rows.length})</span></h1>
        <Link href="/admin/equipment/new" className="btn">+ დამატება</Link>
      </div>
      {sp.saved && <p role="status" className="m-0 text-[#7fd48a]">შენახულია ✓</p>}
      {error && <p role="alert" className="text-[#ff8a80]">შეცდომა: {error.message}</p>}
      <ol className="grid gap-2 list-none p-0 m-0">
        {rows.map((r, i) => (
          <li key={r.id} className={`flex items-center gap-3 bg-console border border-line rounded-card p-3 ${r.is_active ? "" : "opacity-50"}`}>
            <div className="relative w-16 h-12 shrink-0 rounded-btn overflow-hidden bg-[#1c1c1c] grid place-items-center">
              {r.image_url ? (
                <Image src={r.image_url} alt="" fill sizes="64px" style={{ objectFit: "cover" }} />
              ) : (
                <span className="font-display text-[10px] tracking-widest text-[#cfcfcf]">{r.badge}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <Link href={`/admin/equipment/${r.id}`} className="font-bold hover:text-red">{r.name_ka}</Link>
              <div className="text-xs text-steel">
                {r.categories?.name_ka} · {r.quantity} ც.{r.price_from != null ? ` · ${r.price_from} ₾-დან` : ""}
              </div>
            </div>
            <form action={moveEquipment} className="flex gap-1">
              <input type="hidden" name="id" value={r.id} />
              <button type="submit" name="dir" value="up" disabled={i === 0} aria-label={`${r.name_ka} — ზემოთ`} className="btn ghost !min-h-11 !min-w-11 !p-0">↑</button>
              <button type="submit" name="dir" value="down" disabled={i === rows.length - 1} aria-label={`${r.name_ka} — ქვემოთ`} className="btn ghost !min-h-11 !min-w-11 !p-0">↓</button>
            </form>
            <form action={toggleEquipment}>
              <input type="hidden" name="id" value={r.id} />
              <input type="hidden" name="active" value={r.is_active ? "0" : "1"} />
              <Submit className="btn ghost !min-h-11 !px-3 !text-sm">{r.is_active ? "დამალვა" : "ჩვენება"}</Submit>
            </form>
          </li>
        ))}
      </ol>
    </div>
  );
}
