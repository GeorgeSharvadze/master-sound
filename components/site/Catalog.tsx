"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { prefill } from "@/lib/prefill";
import type { Category, Equipment } from "@/lib/types";

export function Catalog({ categories, equipment }: { categories: Category[]; equipment: Equipment[] }) {
  const [cat, setCat] = useState<string>("all");
  const [more, setMore] = useState(false);

  const cats: [string, string][] = [["all", "ყველა"], ...categories.map((c) => [c.slug, c.name_ka] as [string, string])];
  const catName = (slug: string) => categories.find((c) => c.slug === slug)?.name_ka ?? slug;

  const list = useMemo(() => {
    if (cat !== "all") return equipment.filter((g) => g.category === cat);
    // "All": interleave categories round-robin, as on the original site.
    const queues = categories.map((c) => equipment.filter((g) => g.category === c.slug));
    const out: Equipment[] = [];
    while (queues.some((q) => q.length)) queues.forEach((q) => q.length && out.push(q.shift()!));
    return out;
  }, [cat, categories, equipment]);

  const shown = cat === "all" && !more ? list.slice(0, 8) : list;

  return (
    <section id="gear">
      <div className="wrap">
        <div className="gear-top">
          <div className="head">
            <div className="eye">03 — Equipment</div>
            <h2>ტექნიკის კატალოგი</h2>
          </div>
          <div className="filt" role="group" aria-label="კატეგორია">
            {cats.map(([k, t]) => (
              <button
                key={k}
                type="button"
                aria-pressed={k === cat}
                onClick={() => {
                  setCat(k);
                  setMore(false);
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="gear">
          {shown.map((g) => (
            <article className="g" key={g.id}>
              {g.image_url ? (
                <div className="ph" style={{ position: "relative", padding: 0 }}>
                  <Image
                    src={g.image_url}
                    alt={g.name_ka}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              ) : (
                <div className={`ph${g.badge === "JBL" ? " jbl" : ""}`}>
                  <span>{g.badge}</span>
                  <small>{catName(g.category)}</small>
                </div>
              )}
              <div className="bd">
                <h3>{g.name_ka}</h3>
                <div className="sp">
                  {g.specs.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
                <p>{g.description_ka}</p>
                <div className="ft">
                  <span>
                    {g.price_from != null ? `${g.price_from.toLocaleString("ka-GE")} ₾-დან` : "ფასი მოთხოვნით"}
                  </span>
                  <a href="#contact" onClick={() => prefill({ kind: "equipment", name: g.name_ka })}>
                    დაჯავშნა →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        {shown.length !== list.length && (
          <div className="gear-more">
            <button type="button" className="btn ghost" onClick={() => setMore(true)}>
              ყველას ნახვა ({list.length})
            </button>
          </div>
        )}
        <p className="gear-note">კატალოგი სანიმუშოა — მოდელები და რაოდენობა დაზუსტდება.</p>
      </div>
    </section>
  );
}
