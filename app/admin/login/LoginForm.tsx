"use client";

import { useActionState } from "react";
import { sendMagicLink, type FormState } from "../actions";
import { Notice, Submit } from "@/components/admin/ui";

export function LoginForm({ linkError }: { linkError: boolean }) {
  const [state, action] = useActionState<FormState, FormData>(sendMagicLink, {});
  return (
    <form action={action} className="grid gap-4">
      <label>
        ელფოსტა
        <input name="email" type="email" autoComplete="email" required placeholder="name@example.com" />
      </label>
      <Submit>შესვლის ბმულის მიღება</Submit>
      <Notice ok={state.ok} error={state.error ?? (linkError ? "ბმული ვადაგასულია ან არასწორია. სცადეთ თავიდან." : undefined)} />
    </form>
  );
}
