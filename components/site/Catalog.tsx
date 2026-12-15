"use client";

import { useEffect, useRef, useState } from "react";
import { prefill } from "@/lib/prefill";
import type { Category, Equipment } from "@/lib/types";

export function Catalog({ categories, equipment }: { categories: Category[]; equipment: Equipment[] }) {
  const [tab, setTab] = useState<string>("all");
  const [picked, setPicked] = useState<string[]>([]);
  const [away, setAway] = useState(false);
  const first = useRef(true);

  const tabs: [string, string, number][] = [
    ["all", "ყველა", equipment.length],
    ...categories.map((c) => [c.slug, c.name_ka, equipment.filter((g) => g.category === c.slug).length] as [string, string, number]),
  ];
  const groups = categories.filter((c) => tab === "all" || c.slug === tab);

  // The rider list is written into the request form.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    prefill({ kind: "equipment", names: picked });
  }, [picked]);

  // Hide the floating bag while the request form is on screen.
  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => setAway(e.isIntersecting)));
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  const toggle = (m: string) => setPicked((p) => (p.includes(m) ? p.filter((x) => x !== m) : [...p, m]));

  return (
    <>
      <section className="dark" id="gear">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>ტექნიკის რაიდერი</h2>
              <p>დაამატე სიაში, რაც გჭირდება. სია ავტომატურად ჩაიწერება მოთხოვნის ფორმაში.</p>
            </div>
          </div>
          <div className="tabs" role="group" aria-label="კატეგორია">
            {tabs.map(([k, t, n]) => (
              <button key={k} type="button" aria-pressed={k === tab} onClick={() => setTab(k)}>
                {t}
                <span>{n}</span>
              </button>
            ))}
          </div>
          <div>
            {groups.map((c) => (
              <div className="grp" key={c.slug}>
                {tab === "all" && <h3>{c.name_ka}</h3>}
                {equipment
                  .filter((g) => g.category === c.slug)
                  .map((g) => {
                    const m = g.badge || g.name_ka;
                    const on = picked.includes(m);
                    return (
                      <div className="row" key={g.id}>
                        <div className="md">
                          {m}
                          <small>{g.name_ka}</small>
                        </div>
                        <p>{g.description_ka}</p>
                        <div className="sp">
                          {g.specs.map((x) => (
                            <span key={x}>{x}</span>
                          ))}
                        </div>
                        <button type="button" className="add" aria-pressed={on} onClick={() => toggle(m)}>
                          {on ? "სიაშია" : "დამატება"}
                        </button>
                      </div>
                    );
                  })}
              </div>
            ))}
          </div>
          <p className="cnote">კატალოგი სანიმუშოა. მოდელები და რაოდენობა დაზუსტდება.</p>
        </div>
      </section>
      <div className={`bag${picked.length ? " show" : ""}${away ? " away" : ""}`} aria-live="polite">
        <b>სიაში {picked.length} პოზიცია</b>
        <a className="btn" href="#contact">მოთხოვნის გაგზავნა</a>
      </div>
    </>
  );
}
