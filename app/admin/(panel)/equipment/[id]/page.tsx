import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { ConfirmSubmit } from "@/components/admin/ui";
import { deleteEquipment } from "../../../actions";
import { EquipmentForm, type EquipmentFormValues } from "../EquipmentForm";

const EMPTY: EquipmentFormValues = {
  category_id: "", brand: null, model: null, badge: "", name_ka: "", specs: [], description_ka: "",
  image_url: null, price_from: null, quantity: 1, is_active: true,
};

export default async function EditEquipment({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { sb } = await requireAdmin();
  const isNew = id === "new";
  const [{ data: categories }, itemRes] = await Promise.all([
    sb.from("categories").select("id, name_ka").order("sort"),
    isNew ? Promise.resolve({ data: EMPTY }) : sb.from("equipment").select("*").eq("id", id).maybeSingle(),
  ]);
  if (!itemRes.data) notFound();

  return (
    <div className="grid gap-6 max-w-3xl">
      <Link href="/admin/equipment" className="text-steel text-sm">← ტექნიკა</Link>
      <h1 className="text-3xl font-extrabold m-0">{isNew ? "ახალი ტექნიკა" : itemRes.data.name_ka}</h1>
      <EquipmentForm item={itemRes.data as EquipmentFormValues} categories={categories ?? []} />
      {!isNew && (
        <form action={deleteEquipment} className="flex items-center gap-3">
          <input type="hidden" name="id" value={id} />
          <ConfirmSubmit message="წავშალო ეს ტექნიკა სამუდამოდ?" className="btn ghost !border-red !text-red">წაშლა</ConfirmSubmit>
          <span className="text-xs text-steel">ჯობია „დამალვა“ — წაშლა შეუქცევადია.</span>
        </form>
      )}
    </div>
  );
}
