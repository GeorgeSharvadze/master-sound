"use client";

export type Prefill =
  | { kind: "set"; code: string; line: string }
  | { kind: "equipment"; names: string[] };

export const PREFILL_EVENT = "ms:prefill";

/** Called by the set console and the tech rider; Contact listens and fills the form. */
export function prefill(detail: Prefill) {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail }));
}
