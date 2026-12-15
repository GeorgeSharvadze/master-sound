"use client";

import { useActionState, useEffect, useRef, useState } from "react";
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
        setEquipment((list) => (list.includes(d.name) ? list : [...list, d.name]));
        setNote((n) => `ტექნიკა: ${d.name}\n` + n.replace(/^ტექნიკა: .*\n?/, ""));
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
          <ul className="info">
            {phones.filter(Boolean).length > 0 && (
              <li>
                <b>TEL / WHATSAPP</b>
                {phones.filter(Boolean).map((p) => (
                  <span key={p} style={{ display: "block" }}>
                    <a href={`tel:+${p.replace(/\D/g, "")}`}>{formatPhone(p)}</a>
                  </span>
                ))}
              </li>
            )}
            <li><b>WEB</b>mastersound.ge</li>
            <li><b>CITY</b>თბილისი, საქართველო</li>
          </ul>
        </div>
        <form
          noValidate
          action={(fd) => {
            setMsg(buildMessage(fd));
            setCopied("");
            formAction(fd);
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
          <label>ადგილი / ქალაქი<input name="place" placeholder="მაგ. თბილისი, ღია სივრცე" /></label>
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
              placeholder="სცენის ზომა, დრო, განსაკუთრებული მოთხოვნები…"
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
              {pending ? "იგზავნება…" : "მოთხოვნის გაგზავნა"}
            </button>
            {state.status === "error" && (
              <p role="alert" style={{ margin: "12px 0 0", color: "#ff8a80" }}>{state.message}</p>
            )}
          </div>
          <div className={`out full${state.status === "ok" ? " show" : ""}`} ref={out} aria-live="polite">
            <b>{state.status === "ok" && state.saved ? "მოთხოვნა მიღებულია ✓ მალე დაგიკავშირდებით." : "თქვენი მოთხოვნა"}</b>
            <pre>{msg}</pre>
            <div className="row">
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
                {copied === "ok" ? "დაკოპირდა ✓" : copied === "fail" ? "მონიშნეთ ტექსტი ხელით" : "კოპირება"}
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
