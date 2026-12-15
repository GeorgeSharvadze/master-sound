"use client";

import { useEffect, useRef, useState } from "react";
import { prefill } from "@/lib/prefill";
import { FALLBACK_SETS } from "@/lib/fallback";
import type { EventSet, SetCode } from "@/lib/types";

const PARTS = [
  ["screen", "ეკრანი"],
  ["stage", "სცენა"],
  ["roof", "გადახურვა"],
  ["light", "განათება"],
  ["sound", "ხმა"],
] as const;
type Part = (typeof PARTS)[number][0];

const FI: Record<Part, React.ReactNode> = {
  screen: <svg viewBox="0 0 20 20" fill="none" stroke="#8A8A8A" strokeWidth="1.6"><rect x="2" y="3" width="16" height="10" rx="1" /><path d="M7 17h6M10 13v4" /></svg>,
  stage: <svg viewBox="0 0 20 20" fill="none" stroke="#8A8A8A" strokeWidth="1.6"><path d="M2 9h16" /><rect x="2" y="9" width="16" height="8" /></svg>,
  roof: <svg viewBox="0 0 20 20" fill="none" stroke="#8A8A8A" strokeWidth="1.6"><path d="M1 7l9-5 9 5M3 7v11M17 7v11M3 7h14" /></svg>,
  light: <svg viewBox="0 0 20 20" fill="none" stroke="#8A8A8A" strokeWidth="1.6"><rect x="7" y="2" width="6" height="4" /><path d="M10 7l-5 11h10z" /></svg>,
  sound: <svg viewBox="0 0 20 20" fill="none" stroke="#8A8A8A" strokeWidth="1.6"><rect x="5" y="2" width="10" height="16" rx="1.5" /><circle cx="10" cy="12" r="3" /><circle cx="10" cy="6" r="1" /></svg>,
};

const CODES: SetCode[] = ["S", "M", "L"];
/** Fader levels (0 bottom … 1 top) for screen, stage, roof, light, sound per set. */
const LEVELS: Record<SetCode, number[]> = {
  S: [0.22, 0.2, 0.22, 0.3, 0.28],
  M: [0.55, 0.58, 0.56, 0.6, 0.62],
  L: [0.9, 0.94, 0.92, 0.88, 0.96],
};
/** Master fader positions for S, M, L (0 bottom, 1 top). */
const MP = [0.12, 0.5, 0.88];
const SNAP = "bottom .5s cubic-bezier(.2,.8,.2,1)";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const levelsAt = (p: number) => {
  const lv = CODES.map((c) => LEVELS[c]);
  if (p <= MP[0]) return lv[0].map((l) => (l * p) / MP[0]);
  for (let i = 0; i < 2; i++)
    if (p <= MP[i + 1]) {
      const t = (p - MP[i]) / (MP[i + 1] - MP[i]);
      return lv[i].map((l, j) => lerp(l, lv[i + 1][j], t));
    }
  return lv[2];
};
const nearest = (p: number) => MP.reduce((b, m, i) => (Math.abs(m - p) < Math.abs(MP[b] - p) ? i : b), 0);
const text = (s: EventSet): Record<Part, string> => ({
  screen: s.screen_ka,
  stage: s.stage_ka,
  roof: s.roof_ka,
  light: s.light_ka,
  sound: s.sound_ka,
});

export function Sets({ sets }: { sets: EventSet[] }) {
  const ordered = CODES.map((c) => sets.find((s) => s.code === c) ?? FALLBACK_SETS.find((s) => s.code === c)!);
  const [pos, setPos] = useState(0);
  const [drag, setDrag] = useState(false);
  const [capTransition, setCapTransition] = useState<string | undefined>(undefined);
  const con = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const idx = nearest(pos);
  const s = ordered[idx];
  const it = text(s);

  const render = (p: number) => setPos(Math.max(0, Math.min(1, p)));
  const snap = (i: number) => {
    setDrag(false);
    setCapTransition(SNAP);
    render(MP[i]);
  };
  const fromY = (y: number) => {
    const r = rail.current!.getBoundingClientRect();
    return 1 - (y - r.top - 17) / (r.height - 34);
  };

  // Intro: once the console scrolls into view, the master fader rises to SET M.
  useEffect(() => {
    const el = con.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      timer = setTimeout(() => setPos(MP[1]), 0);
      return () => clearTimeout(timer);
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          timer = setTimeout(() => {
            setCapTransition(SNAP);
            setPos(MP[1]);
          }, 250);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  const levels = levelsAt(pos);
  const short = s.short_ka?.length === 5 ? s.short_ka : FALLBACK_SETS.find((f) => f.code === s.code)!.short_ka;
  const end = () => {
    if (drag) snap(nearest(pos));
  };

  return (
    <section className="dark" id="sets">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>მზა სეტები</h2>
            <p>ეკრანი, სცენა, გადახურვა, განათება და ხმა ერთ კომპლექტად. აწიე წითელი ფეიდერი და ნახე, როგორ იზრდება სეტი.</p>
          </div>
        </div>
        <div className={`console${drag ? " drag" : ""}`} ref={con}>
          <div className="master">
            <div className="mlabel">MASTER</div>
            <div
              ref={rail}
              className={`mrail${drag ? " drag" : ""}`}
              role="slider"
              tabIndex={0}
              aria-label="სეტის ზომა"
              aria-valuemin={0}
              aria-valuemax={2}
              aria-valuenow={idx}
              aria-valuetext={s.name}
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                e.currentTarget.focus();
                setDrag(true);
                setCapTransition("none");
                render(fromY(e.clientY));
              }}
              onPointerMove={(e) => {
                if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
                render(fromY(e.clientY));
              }}
              onPointerUp={end}
              onPointerCancel={end}
              onKeyDown={(e) => {
                const k = e.key;
                let i = idx;
                if (k === "ArrowUp" || k === "ArrowRight" || k === "PageUp") i++;
                else if (k === "ArrowDown" || k === "ArrowLeft" || k === "PageDown") i--;
                else if (k === "Home") i = 0;
                else if (k === "End") i = 2;
                else return;
                e.preventDefault();
                snap(Math.max(0, Math.min(2, i)));
              }}
            >
              <span
                className="mcap"
                style={{ bottom: `calc(${pos} * (100% - 34px) + 0px)`, transform: "none", transition: capTransition }}
              />
            </div>
            <div className="marks">
              {ordered.map((set, i) => (
                <button
                  key={set.code}
                  type="button"
                  aria-current={i === idx}
                  style={{ bottom: `calc(${MP[i]} * (100% - 34px) + 17px)` }}
                  onClick={() => snap(i)}
                >
                  {set.code}
                </button>
              ))}
            </div>
          </div>
          <div className="bank" aria-hidden="true">
            {PARTS.map(([k, t], j) => (
              <div className="fd" key={k}>
                <div className="rail">
                  <span className="cap" style={{ bottom: `calc(${levels[j]} * (100% - 20px))` }} />
                </div>
                <b>{short[j]}</b>
                <i title={t}>{FI[k]}</i>
              </div>
            ))}
          </div>
          <div className="info" aria-live="polite">
            <div className="nm">{s.name}</div>
            <p className="aud">{s.audience_ka}</p>
            <dl>
              {PARTS.map(([k, t]) => (
                <div key={k}>
                  <dt>{t}</dt>
                  <dd>{it[k]}</dd>
                </div>
              ))}
              {s.price_from != null && (
                <div>
                  <dt>ფასი</dt>
                  <dd>{s.price_from.toLocaleString("ka-GE")} ₾-დან</dd>
                </div>
              )}
            </dl>
            <p className="hint">გადაათრიე წითელი ფეიდერი ან დააჭირე S, M, L</p>
            <a
              className="btn"
              href="#contact"
              onClick={() =>
                prefill({ kind: "set", code: s.code, line: `${s.name} (${PARTS.map(([k, t]) => `${t}: ${it[k]}`).join("; ")})` })
              }
            >
              {s.name}-ის მოთხოვნა
            </a>
          </div>
        </div>
        <p className="cnote">შემადგენლობა სანიმუშოა. ზუსტ კომპლექტს ადგილისა და სტუმრების რაოდენობის მიხედვით შევარჩევთ.</p>
      </div>
    </section>
  );
}
