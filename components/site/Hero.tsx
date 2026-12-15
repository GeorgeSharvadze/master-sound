"use client";

import { useState } from "react";

type Part = "sound" | "light" | "stage" | "roof";
const CHIPS: [Part, string][] = [
  ["sound", "ხმა"],
  ["light", "განათება"],
  ["stage", "სცენა"],
  ["roof", "გადახურვა"],
];

export function Hero() {
  const [active, setActive] = useState<Part | null>(null);
  const part = (p: Part) => `part${active === p ? " on" : ""}`;

  return (
    <section className="hero" aria-label="მთავარი">
      <div className="wrap">
        <div>
          <div className="eye">Sound · Light · Stage — Tbilisi</div>
          <h1>ხმა, რომელიც ღონისძიებას ქმნის</h1>
          <p className="lead">
            ხმის, განათების, სცენისა და გადახურვის ტექნიკა — მიტანით, მონტაჟით, ინჟინრით და
            ტექნიკური მხარდაჭერით, დასაწყისიდან ბოლომდე.
          </p>
          <div className="cta">
            <a className="btn" href="#contact">მოითხოვე შეთავაზება</a>
            <a className="btn ghost" href="#sets">სეტების ნახვა</a>
          </div>
          <div className="chips" role="group" aria-label="აჩვენე სცენაზე">
            {CHIPS.map(([p, label]) => (
              <button
                key={p}
                type="button"
                className="chip"
                aria-pressed={active === p}
                onClick={() => setActive(active === p ? null : p)}
              >
                <span />
                {label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <svg
            className={`stage${active ? " focus" : ""}`}
            viewBox="0 0 640 400"
            role="img"
            aria-label="სცენის ილუსტრაცია: გადახურვა, განათება, ხმა და სცენის პლატფორმა"
          >
            <defs>
              <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffe7c4" stopOpacity=".85" />
                <stop offset="1" stopColor="#E5352B" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1a1a1a" />
                <stop offset="1" stopColor="#0E0E0E" />
              </linearGradient>
              <pattern id="lat" width="14" height="14" patternUnits="userSpaceOnUse">
                <path d="M0 0L14 14M14 0L0 14" stroke="#8A8A8A" strokeWidth="1.2" />
              </pattern>
              <radialGradient id="glow" cx=".5" cy=".5" r=".5">
                <stop offset="0" stopColor="#E5352B" stopOpacity=".35" />
                <stop offset="1" stopColor="#E5352B" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="320" cy="330" rx="300" ry="40" fill="url(#glow)" />
            <rect x="0" y="352" width="640" height="48" fill="url(#fl)" />
            <g className={part("roof")}>
              <polygon points="88,70 320,22 552,70" fill="#1c1c1c" stroke="#5E5E5E" strokeWidth="2" />
              <polyline points="88,70 320,22 552,70" fill="none" stroke="#E5352B" strokeWidth="2" opacity=".8" />
              <rect x="98" y="70" width="444" height="18" fill="url(#lat)" stroke="#9a9a9a" strokeWidth="2" />
              <rect x="98" y="70" width="18" height="282" fill="url(#lat)" stroke="#9a9a9a" strokeWidth="2" />
              <rect x="524" y="70" width="18" height="282" fill="url(#lat)" stroke="#9a9a9a" strokeWidth="2" />
              <rect x="88" y="346" width="38" height="8" fill="#5E5E5E" />
              <rect x="514" y="346" width="38" height="8" fill="#5E5E5E" />
            </g>
            <g className={part("stage")}>
              <rect x="128" y="290" width="384" height="14" fill="#3a3a3a" />
              <rect x="128" y="304" width="384" height="48" fill="#202020" />
              <path d="M128 304h384" stroke="#E5352B" strokeWidth="2" />
              <g fill="#2a2a2a">
                <rect x="504" y="318" width="40" height="8" />
                <rect x="514" y="330" width="40" height="8" />
                <rect x="524" y="342" width="40" height="10" />
              </g>
              <g stroke="#2c2c2c" strokeWidth="1">
                <path d="M192 304v48M256 304v48M320 304v48M384 304v48M448 304v48" />
              </g>
              <rect x="300" y="262" width="40" height="28" rx="3" fill="#2c2c2c" />
              <rect x="296" y="256" width="48" height="8" rx="2" fill="#444" />
              <path d="M240 290v-40M236 250h8" stroke="#777" strokeWidth="3" />
              <path d="M400 290v-40M396 250h8" stroke="#777" strokeWidth="3" />
            </g>
            <g className={part("light")}>
              <g>
                <polygon className="beam" points="170,96 130,330 210,330" fill="url(#bm)" />
                <polygon className="beam" points="245,96 205,330 285,330" fill="url(#bm)" />
                <polygon className="beam" points="320,96 280,330 360,330" fill="url(#bm)" />
                <polygon className="beam" points="395,96 355,330 435,330" fill="url(#bm)" />
                <polygon className="beam" points="470,96 430,330 510,330" fill="url(#bm)" />
              </g>
              <g fill="#2a2a2a" stroke="#9a9a9a" strokeWidth="1.5">
                <rect x="160" y="88" width="20" height="10" rx="2" />
                <rect x="235" y="88" width="20" height="10" rx="2" />
                <rect x="310" y="88" width="20" height="10" rx="2" />
                <rect x="385" y="88" width="20" height="10" rx="2" />
                <rect x="460" y="88" width="20" height="10" rx="2" />
              </g>
              <g fill="#ffe7c4">
                <circle cx="170" cy="98" r="4" />
                <circle cx="245" cy="98" r="4" />
                <circle cx="320" cy="98" r="4" />
                <circle cx="395" cy="98" r="4" />
                <circle cx="470" cy="98" r="4" />
              </g>
            </g>
            <g className={part("sound")}>
              <g fill="#1a1a1a" stroke="#777" strokeWidth="2">
                <rect x="28" y="260" width="56" height="92" rx="4" />
                <rect x="28" y="206" width="56" height="50" rx="4" />
                <rect x="556" y="260" width="56" height="92" rx="4" />
                <rect x="556" y="206" width="56" height="50" rx="4" />
              </g>
              <g fill="#0E0E0E" stroke="#E5352B" strokeWidth="2">
                <circle cx="56" cy="306" r="22" />
                <circle cx="56" cy="231" r="12" />
                <circle cx="584" cy="306" r="22" />
                <circle cx="584" cy="231" r="12" />
              </g>
              <g>
                <path className="wave" d="M92 280q14 26 0 52" />
                <path className="wave" d="M92 270q22 36 0 72" />
                <path className="wave" d="M92 260q30 46 0 92" />
              </g>
              <g transform="translate(640 0) scale(-1 1)">
                <path className="wave" d="M92 280q14 26 0 52" />
                <path className="wave" d="M92 270q22 36 0 72" />
                <path className="wave" d="M92 260q30 46 0 92" />
              </g>
              <g fill="#2a2a2a" stroke="#9a9a9a" strokeWidth="1.5">
                <path d="M150 290l18-12 18 12z" />
                <path d="M454 290l18-12 18 12z" />
              </g>
            </g>
          </svg>
          <div className="legend">
            <span>ხაზოვანი აკუსტიკა</span>
            <span>Moving head</span>
            <span>მოდულური სცენა</span>
            <span>ტრასის გადახურვა</span>
          </div>
        </div>
      </div>
    </section>
  );
}
