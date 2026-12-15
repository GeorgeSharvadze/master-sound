"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const K = "#0E0E0E";
const R = "#E5352B";

const ART = {
  sound: (
    <svg viewBox="0 0 120 96"><g fill="none" stroke={K} strokeWidth="2.5"><rect x="8" y="8" width="34" height="80" rx="3" /><circle cx="25" cy="62" r="12" /><circle cx="25" cy="27" r="6" /><rect x="50" y="40" width="40" height="48" rx="3" /><circle cx="70" cy="64" r="14" /></g><path d="M98 52q8 12 0 24M106 46q12 18 0 36" fill="none" stroke={R} strokeWidth="2.5" /></svg>
  ),
  light: (
    <svg viewBox="0 0 120 96"><path d="M8 6h104" stroke={K} strokeWidth="3" /><g fill={K}><rect x="22" y="10" width="16" height="10" rx="2" /><rect x="52" y="10" width="16" height="10" rx="2" /><rect x="82" y="10" width="16" height="10" rx="2" /></g><path d="M30 22L16 92h28z" fill="none" stroke={K} strokeWidth="2" /><path d="M60 22L44 92h32z" fill={R} /><path d="M90 22L76 92h28z" fill="none" stroke={K} strokeWidth="2" /></svg>
  ),
  stage: (
    <svg viewBox="0 0 120 96"><g fill="none" stroke={K} strokeWidth="2.5"><rect x="6" y="54" width="94" height="34" /><path d="M37 54v34M68 54v34" /><path d="M100 64h8v8h6v16h-14" /></g><rect x="6" y="48" width="94" height="6" fill={K} /><path d="M6 54h94" stroke={R} strokeWidth="3" /></svg>
  ),
  screen: (
    <svg viewBox="0 0 120 96"><g fill="none" stroke={K} strokeWidth="2.5"><rect x="10" y="8" width="100" height="58" rx="2" /><path d="M60 66v16M40 88h40" /><path d="M35 8v58M60 8v58M85 8v58M10 37h100" strokeWidth="1" /></g><rect x="35" y="8" width="25" height="29" fill={R} /></svg>
  ),
  roof: (
    <svg viewBox="0 0 120 96"><path d="M4 26L60 6l56 20" fill="none" stroke={R} strokeWidth="3" /><g fill="none" stroke={K} strokeWidth="2.5"><rect x="12" y="26" width="96" height="10" /><rect x="12" y="36" width="10" height="56" /><rect x="98" y="36" width="10" height="56" /><path d="M12 26l10 10M22 26l10 10M32 26l10 10M42 26l10 10M52 26l10 10M62 26l10 10M72 26l10 10M82 26l10 10M92 26l10 10" strokeWidth="1.2" /></g></svg>
  ),
};

const SERVICES: { k: keyof typeof ART; t: string; d: string; l: string[] }[] = [
  { k: "sound", t: "ხმა", d: "JBL-ის აკუსტიკა და ინჟინერი, რომელიც ხმას სივრცეს მოარგებს.", l: ["Line array და აქტიური დინამიკები", "საბვუფერები და სცენის მონიტორები", "ციფრული პულტი, უსადენო მიკროფონები"] },
  { k: "light", t: "განათება", d: "მოძრავი თავები, აფლაითები და LED ბარები, ოპერატორით.", l: ["Wash, beam და spot moving head", "უსადენო აფლაითები და მეტრიანი ბარები", "DMX პულტი და სცენარი"] },
  { k: "stage", t: "სცენა", d: "მოდულური ალუმინის სცენა იმ ზომასა და სიმაღლეზე, რაც გჭირდება.", l: ["პლატფორმები 0,4-დან 1,2 მ-მდე", "კიბეები, მოაჯირები, skirt", "DJ და ბენდის რაიზერები"] },
  { k: "screen", t: "LED ეკრანი", d: "სცენის ფონი ვიდეოსთვის, ლოგოსთვის და ტრანსლაციისთვის.", l: ["მოდულური ეკრანი სასურველი ზომით", "გვერდითი ეკრანები", "ვიდეო პროცესორი და ოპერატორი"] },
  { k: "roof", t: "გადახურვა", d: "Box truss სახურავი, რომელიც სცენას წვიმისა და მზისგან იცავს.", l: ["შავი და ვერცხლისფერი ტრასი", "წყალგაუმტარი საფარი, ბალასტი", "განათებისა და ხმის ჩამოსაკიდი"] },
];

export function ServicesCarousel() {
  const grid = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const pad = (el: HTMLElement) => parseFloat(getComputedStyle(el).paddingLeft);

  const current = useCallback(() => {
    const sg = grid.current;
    if (!sg) return 0;
    let idx = 0;
    let best = 1e9;
    Array.from(sg.children).forEach((c, j) => {
      const d = Math.abs((c as HTMLElement).offsetLeft - sg.offsetLeft - sg.scrollLeft - pad(sg));
      if (d < best) {
        best = d;
        idx = j;
      }
    });
    return idx;
  }, []);

  const go = (i: number) => {
    const sg = grid.current;
    if (!sg) return;
    const cards = sg.children;
    const k = Math.max(0, Math.min(cards.length - 1, i));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sg.scrollTo({
      left: (cards[k] as HTMLElement).offsetLeft - sg.offsetLeft - pad(sg),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const update = useCallback(() => {
    const sg = grid.current;
    if (!sg) return;
    setCur(current());
    setAtStart(sg.scrollLeft < 4);
    setAtEnd(sg.scrollLeft + sg.clientWidth >= sg.scrollWidth - 4);
  }, [current]);

  useEffect(() => {
    const sg = grid.current;
    if (!sg) return;
    let t: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      clearTimeout(t);
      t = setTimeout(update, 60);
    };
    sg.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(sg);
    return () => {
      clearTimeout(t);
      sg.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [update]);

  return (
    <section className="light" id="services">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>რას ვაკეთებთ</h2>
            <p>ხუთი მიმართულება ერთ გუნდში: ტექნიკა, მიტანა, მონტაჟი და ინჟინერი ღონისძიების ბოლომდე.</p>
          </div>
          <div className="arrows">
            <button type="button" aria-label="წინა სერვისი" disabled={atStart} onClick={() => go(current() - 1)}>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 4l-6 6 6 6" /></svg>
            </button>
            <button type="button" aria-label="შემდეგი სერვისი" disabled={atEnd} onClick={() => go(current() + 1)}>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 4l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
        <div
          className="svc-grid"
          ref={grid}
          tabIndex={0}
          aria-label="სერვისები, გადაფურცლე მარცხნივ ან მარჯვნივ"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              go(current() + 1);
            }
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(current() - 1);
            }
          }}
        >
          {SERVICES.map((s) => (
            <article className="svc" key={s.k}>
              <div className="art">{ART[s.k]}</div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <ul>
                {s.l.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="track">
          {SERVICES.map((s, i) => (
            <button key={s.k} type="button" aria-label={s.t} aria-current={i === cur} onClick={() => go(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
