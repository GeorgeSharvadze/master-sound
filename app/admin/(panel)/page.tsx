import Link from "next/link";
import { requireAdmin, waDigits } from "@/lib/admin";
import { REQUEST_STATUSES, STATUS_KA, type RequestRow, type RequestStatus } from "@/lib/types";
import { AutoSelect } from "@/components/admin/ui";
import { setRequestStatus } from "../actions";

const STATUS_COLOR: Record<RequestStatus, string> = {
  new: "bg-red text-white",
  contacted: "bg-[#3a3a3a] text-paper",
  confirmed: "bg-paper text-black",
  done: "bg-[#1f3b24] text-[#9fe3a8]",
  cancelled: "bg-[#222] text-steel line-through",
};

const fmt = new Intl.DateTimeFormat("ka-GE", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Tbilisi" });

export default async function RequestsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { sb } = await requireAdmin();
  const sp = await searchParams;
  const filter = REQUEST_STATUSES.includes(sp.status as RequestStatus) ? (sp.status as RequestStatus) : null;

  let q = sb.from("requests").select("*").order("created_at", { ascending: false }).limit(200);
  if (filter) q = q.eq("status", filter);
  const [{ data, error }, counts] = await Promise.all([
    q,
    sb.from("requests").select("status"),
  ]);
  const rows = (data ?? []) as RequestRow[];
  const count = (s: RequestStatus) => (counts.data ?? []).filter((r) => r.status === s).length;

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-extrabold m-0">მოთხოვნები</h1>
        <nav className="flex flex-wrap gap-2" aria-label="სტატუსის ფილტრი">
          <Link href="/admin" className={`chip ${!filter ? "!border-red" : ""}`} aria-current={!filter ? "page" : undefined}>
            ყველა ({counts.data?.length ?? 0})
          </Link>
          {REQUEST_STATUSES.map((s) => (
            <Link key={s} href={`/admin?status=${s}`} className={`chip ${filter === s ? "!border-red" : ""}`} aria-current={filter === s ? "page" : undefined}>
              {STATUS_KA[s]} ({count(s)})
            </Link>
          ))}
        </nav>
      </div>

      {error && <p role="alert" className="text-[#ff8a80]">შეცდომა: {error.message}</p>}
      {!error && rows.length === 0 && <p className="text-steel">მოთხოვნები ჯერ არ არის.</p>}

      <div className="grid gap-4">
        {rows.map((r) => {
          const wa = waDigits(r.phone);
          return (
            <article key={r.id} className="bg-console border border-line rounded-card p-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
              <div className="grid gap-2 min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded-btn ${STATUS_COLOR[r.status]}`}>{STATUS_KA[r.status]}</span>
                  <b className="text-lg">{r.event_type}</b>
                  {r.event_date && <span className="font-display text-sm tracking-widest">{r.event_date}</span>}
                  <span className="text-xs text-steel">{fmt.format(new Date(r.created_at))}</span>
                </div>
                <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 m-0 text-sm">
                  {r.name && (<><dt className="text-steel">სახელი</dt><dd className="m-0">{r.name}</dd></>)}
                  {r.place && (<><dt className="text-steel">ადგილი</dt><dd className="m-0">{r.place}</dd></>)}
                  {r.guests && (<><dt className="text-steel">სტუმრები</dt><dd className="m-0">{r.guests}</dd></>)}
                  {r.services?.length > 0 && (<><dt className="text-steel">სერვისები</dt><dd className="m-0">{r.services.join(", ")}</dd></>)}
                  {r.set_code && (<><dt className="text-steel">სეტი</dt><dd className="m-0">SET {r.set_code}</dd></>)}
                  {r.equipment?.length > 0 && (<><dt className="text-steel">ტექნიკა</dt><dd className="m-0">{r.equipment.join(", ")}</dd></>)}
                  {r.note && (<><dt className="text-steel">შენიშვნა</dt><dd className="m-0 whitespace-pre-wrap">{r.note}</dd></>)}
                </dl>
              </div>
              <div className="grid gap-2 content-start">
                {r.phone && (
                  <>
                    <a className="btn !min-h-11 !text-sm" href={`tel:+${wa}`}>📞 {r.phone}</a>
                    <a className="btn ghost !min-h-11 !text-sm" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                  </>
                )}
                <form action={setRequestStatus}>
                  <input type="hidden" name="id" value={r.id} />
                  <label className="!text-xs text-steel">
                    სტატუსი
                    <AutoSelect name="status" defaultValue={r.status} aria-label="სტატუსის შეცვლა">
                      {REQUEST_STATUSES.map((s) => (
                        <option key={s} value={s}>{STATUS_KA[s]}</option>
                      ))}
                    </AutoSelect>
                  </label>
                  <noscript><button type="submit" className="btn ghost">შენახვა</button></noscript>
                </form>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
