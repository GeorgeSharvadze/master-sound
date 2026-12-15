import type { Metadata } from "next";
import { Suspense } from "react";
import { FaderIcon } from "@/components/site/Logo";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "ადმინისტრატორი — შესვლა", robots: { index: false } };

async function Form({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const sp = await searchParams;
  return <LoginForm linkError={sp.error === "link"} />;
}

export default function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  return (
    <main className="min-h-dvh grid place-items-center px-4">
      <div className="w-full max-w-sm grid gap-6 bg-console border border-line rounded-card p-8">
        <div className="logo">
          <FaderIcon />
          <span>MASTER<br />SOUND</span>
        </div>
        <div className="grid gap-1">
          <h1 className="text-2xl font-extrabold m-0">ადმინ პანელი</h1>
          <p className="m-0 text-sm text-[#B5B5B5]">შესვლის ბმული მოგივათ ელფოსტაზე.</p>
        </div>
        <Suspense fallback={null}>
          <Form searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
