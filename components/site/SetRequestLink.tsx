"use client";

import { prefill } from "@/lib/prefill";

export function SetRequestLink({ code, line, children }: { code: string; line: string; children: React.ReactNode }) {
  return (
    <a className="btn" href="#contact" onClick={() => prefill({ kind: "set", code, line })}>
      {children}
    </a>
  );
}
