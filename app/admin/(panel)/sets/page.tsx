import { requireAdmin } from "@/lib/admin";
import type { EventSet } from "@/lib/types";
import { SetForm } from "./SetForm";

export default async function SetsPage() {
  const { sb } = await requireAdmin();
  const { data, error } = await sb.from("sets").select("*").order("sort");
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-extrabold m-0">სეტები</h1>
      {error && <p role="alert" className="text-[#ff8a80]">შეცდომა: {error.message}</p>}
      <div className="grid gap-6 lg:grid-cols-3">
        {((data ?? []) as EventSet[]).map((s) => (
          <SetForm key={s.id} set={s} />
        ))}
      </div>
    </div>
  );
}
