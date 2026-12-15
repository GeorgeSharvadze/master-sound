"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SERVICES = [
  { t: "ხმის სისტემები", d: "აკუსტიკა, მიქშერები, მიკროფონები და მონიტორები ნებისმიერი ზომის სივრცისთვის.", l: ["Line array და აქტიური აკუსტიკა", "საბვუფერები და მონიტორები", "ციფრული პულტები, უსადენო მიკროფონები", "ხმის ინჟინერი ადგილზე"] },
  { t: "განათება", d: "სცენური და დეკორატიული განათება — მოძრავი თავებიდან LED პარებამდე.", l: ["Moving head: beam, spot, wash", "LED PAR და ფონური განათება", "კვამლი და ნისლი", "DMX პულტი და ოპერატორი"] },
  { t: "სცენა", d: "მოდულური ალუმინის სცენა სასურველ ზომასა და სიმაღლეზე.", l: ["მოდულური პლატფორმები", "რეგულირებადი სიმაღლე", "კიბეები და skirt", "მონტაჟი და დემონტაჟი"] },
  { t: "LED ეკრანი", d: "მოდულური LED ეკრანი სცენის ფონად — ვიდეო, ლოგო, ტრანსლაცია.", l: ["სხვადასხვა ზომის მოდულური ეკრანი", "გვერდითი ეკრანები", "ვიდეო პროცესორი და ოპერატორი", "ტრასზე ან სადგამზე მონტაჟი"] },
  { t: "გადახურვა", d: "ალუმინის box truss კონსტრუქცია, რომელიც სცენას წვიმისა და მზისგან იცავს.", l: ["შავი და ვერცხლისფერი box truss", "წყალგაუმტარი საფარი", "განათებისა და ხმის ჩამოსაკიდი", "ბალასტი და უსაფრთხოება"] },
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
        <div className="svc-top">
          <div className="head">
            <div className="eye">01 — Services</div>
            <h2>სერვისები</h2>
          </div>
          <div className="arrows">
            <button type="button" aria-label="წინა" disabled={atStart} onClick={() => go(current() - 1)}>←</button>
            <button type="button" aria-label="შემდეგი" disabled={atEnd} onClick={() => go(current() + 1)}>→</button>
          </div>
        </div>
        <div
          className="svc-grid"
          ref={grid}
          tabIndex={0}
          aria-label="სერვისები — გადაფურცლე მარცხნივ ან მარჯვნივ"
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
            <article className="svc" key={s.t}>
              <i />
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
        <div className="dots">
          {SERVICES.map((s, i) => (
            <button
              key={s.t}
              type="button"
              aria-label={`სერვისი ${i + 1}`}
              aria-current={i === cur}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
