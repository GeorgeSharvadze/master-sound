import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FaderIcon } from "@/components/site/Logo";
import { requireAdmin } from "@/lib/admin";
import { signOut } from "../actions";

export const metadata: Metadata = { title: "ადმინ პანელი", robots: { index: false } };

const NAV = [
  ["/admin", "მოთხოვნები"],
  ["/admin/equipment", "ტექნიკა"],
  ["/admin/sets", "სეტები"],
  ["/admin/settings", "პარამეტრები"],
] as const;

async function Gate({ children }: { children: React.ReactNode }) {
  const { email } = await requireAdmin();
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8 text-sm text-[#A3A3A3]">
        <span>{email}</span>
        <form action={signOut}>
          <button type="submit" className="btn ghost !min-h-11 !px-4 !text-sm">გასვლა</button>
        </form>
      </div>
      {children}
    </>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="top">
        <div className="wrap">
          <Link className="logo" href="/admin">
            <FaderIcon />
            <span>MASTER<br />SOUND</span>
          </Link>
          <nav aria-label="ადმინ მენიუ" className="!flex !gap-5 overflow-x-auto">
            {NAV.map(([href, label]) => (
              <Link key={href} href={href} className="whitespace-nowrap">{label}</Link>
            ))}
            <Link href="/" className="whitespace-nowrap text-steel">საიტი ↗</Link>
          </nav>
        </div>
      </header>
      <main className="wrap py-10">
        <Suspense fallback={<p className="text-steel">იტვირთება…</p>}>
          <Gate>{children}</Gate>
        </Suspense>
      </main>
    </div>
  );
}
