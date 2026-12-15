"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { submitRequest } from "@/app/actions/request";
import { EVENT_TYPES, SERVICES, type RequestState } from "@/lib/request-schema";
import { PREFILL_EVENT, type Prefill } from "@/lib/prefill";

const DEFAULT_SERVICES = ["ხმა", "განათება"];

function buildMessage(fd: FormData) {
  const v = (k: string) => String(fd.get(k) ?? "").trim();
  const need = fd.getAll("services").map(String);
  return [
    "გამარჯობა, Master Sound!",
    `ღონისძიება: ${v("event_type")}`,
    v("event_date") && `თარიღი: ${v("event_date")}`,
    v("place") && `ადგილი: ${v("place")}`,
    v("guests") && `სტუმრები: ${v("guests")}`,
    need.length && `მჭირდება: ${need.join(", ")}`,
    v("note") && `დამატებით: ${v("note")}`,
    (v("name") || v("phone")) && `კონტაქტი: ${[v("name"), v("phone")].filter(Boolean).join(", ")}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function Contact({ whatsapp, phones }: { whatsapp: string; phones: string[] }) {
  const [state, formAction, pending] = useActionState<RequestState, FormData>(submitRequest, { status: "idle" });
  const [note, setNote] = useState("");
  const [services, setServices] = useState<string[]>(DEFAULT_SERVICES);
  const [setCode, setSetCode] = useState("");
  const [equipment, setEquipment] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");
  const out = useRef<HTMLDivElement>(null);

  // "Request this set" / "Book" buttons elsewhere on the page prefill the form.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<Prefill>).detail;
      if (d.kind === "set") {
        setSetCode(d.code);
        setServices([...SERVICES]);
        setNote((n) => `სეტი: ${d.line}\n` + n.replace(/^სეტი: .*\n?/, ""));
      } else {
        setEquipment(d.names);
        setNote((n) => (d.names.length ? `ტექნიკა: ${d.names.join(", ")}\n` : "") + n.replace(/^ტექნიკა: .*\n?/, ""));
      }
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  useEffect(() => {
    if (state.status === "ok") {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      out.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    }
  }, [state]);

  const err = state.status === "error" ? state.fields ?? {} : {};
  const fieldErr = (k: string) =>
    err[k] ? <small role="alert" style={{ color: "#ff8a80", fontWeight: 400 }}>{err[k]}</small> : null;

  return (
    <section id="contact">
      <div className="wrap ct">
        <div>
          <h2>დაგეგმე შენი ღონისძიება</h2>
          <p>შეავსე ფორმა და მზა შეტყობინებას WhatsApp-ში გაგვიგზავნი. პასუხს იმავე დღეს მიიღებ.</p>
          <ul className="info">
            {phones.filter(Boolean).length > 0 && (
              <li>
                <small>ტელეფონი და WhatsApp</small>
                {phones.filter(Boolean).map((p) => (
                  <span key={p} style={{ display: "block" }}>
                    <a href={`tel:+${p.replace(/\D/g, "")}`}>{formatPhone(p)}</a>
                  </span>
                ))}
              </li>
            )}
            <li><small>ვებგვერდი</small>mastersound.ge</li>
            <li><small>ქალაქი</small>თბილისი</li>
          </ul>
        </div>
        <form
          noValidate
          onSubmit={(e) => {
            // Submit without React's automatic form reset, so a validation error keeps what was typed.
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            setMsg(buildMessage(fd));
            setCopied("");
            startTransition(() => formAction(fd));
          }}
        >
          <label>
            ღონისძიების ტიპი
            <select name="event_type" defaultValue={EVENT_TYPES[0]}>
              {EVENT_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>თარიღი<input name="event_date" type="date" />{fieldErr("event_date")}</label>
          <label>ადგილი<input name="place" placeholder="მაგ. თბილისი, ღია სივრცე" /></label>
          <label>
            სტუმრების რაოდენობა
            <input name="guests" type="number" min={1} inputMode="numeric" placeholder="მაგ. 300" />
            {fieldErr("guests")}
          </label>
          <fieldset className="full">
            <legend>რა გჭირდებათ</legend>
            {SERVICES.map((s) => (
              <label key={s}>
                <input
                  type="checkbox"
                  name="services"
                  value={s}
                  checked={services.includes(s)}
                  onChange={(e) =>
                    setServices((cur) => (e.target.checked ? [...cur, s] : cur.filter((x) => x !== s)))
                  }
                />
                {s}
              </label>
            ))}
          </fieldset>
          <label>სახელი<input name="name" autoComplete="name" /></label>
          <label>
            ტელეფონი
            <input name="phone" type="tel" autoComplete="tel" placeholder="+995" required aria-invalid={!!err.phone} />
            {fieldErr("phone")}
          </label>
          <label className="full">
            დამატებითი ინფორმაცია
            <textarea
              name="note"
              placeholder="სცენის ზომა, დრო, განსაკუთრებული მოთხოვნები"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </label>
          <input type="hidden" name="set_code" value={setCode} />
          {equipment.map((e) => (
            <input key={e} type="hidden" name="equipment" value={e} />
          ))}
          {/* Honeypot */}
          <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
            <label>ვებსაიტი<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="full">
            <button className="btn" type="submit" disabled={pending}>
              {pending ? "იგზავნება…" : "შეტყობინების მომზადება"}
            </button>
            {state.status === "error" && (
              <p role="alert" style={{ margin: "12px 0 0", color: "#ff8a80" }}>{state.message}</p>
            )}
          </div>
          <div className={`out full${state.status === "ok" ? " show" : ""}`} ref={out} aria-live="polite">
            <b>{state.status === "ok" && state.saved ? "მოთხოვნა მიღებულია ✓ მალე დაგიკავშირდებით." : "შენი მოთხოვნა"}</b>
            <pre>{msg}</pre>
            <div className="row2">
              {whatsapp && (
                <a className="btn" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener">
                  WhatsApp-ით გაგზავნა
                </a>
              )}
              <button
                className="btn ghost"
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(msg);
                    setCopied("ok");
                  } catch {
                    setCopied("fail");
                  }
                }}
              >
                {copied === "ok" ? "დაკოპირდა" : copied === "fail" ? "მონიშნე ტექსტი ხელით" : "ტექსტის კოპირება"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

function formatPhone(digits: string) {
  const d = digits.replace(/\D/g, "");
  const m = d.match(/^(995)(\d{3})(\d{2})(\d{2})(\d{2})$/);
  return m ? `+${m[1]} ${m[2]} ${m[3]} ${m[4]} ${m[5]}` : `+${d}`;
}
