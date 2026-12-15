import type { EventSet, SetCode } from "@/lib/types";
import { SetRequestLink } from "./SetRequestLink";

// Drawing geometry per set size (from the original illustration code).
const GEOMETRY: Record<SetCode, { w: number; lt: number; sp: number }> = {
  S: { w: 150, lt: 4, sp: 1 },
  M: { w: 210, lt: 6, sp: 2 },
  L: { w: 250, lt: 8, sp: 3 },
};

const LBL = [
  ["screen", "ეკრანი"],
  ["stage", "სცენა"],
  ["roof", "გადახურვა"],
  ["light", "განათება"],
  ["sound", "ხმა"],
] as const;
type Key = (typeof LBL)[number][0];

const IC: Record<Key, React.ReactNode> = {
  screen: (
    <svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3" y="5" width="22" height="14" rx="1.5" fill="none" stroke="#F4F4F2" strokeWidth="2" /><path d="M10 23h8M14 19v4" stroke="#F4F4F2" strokeWidth="2" /></svg>
  ),
  stage: (
    <svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3" y="12" width="22" height="4" fill="#F4F4F2" /><rect x="3" y="16" width="22" height="8" fill="none" stroke="#F4F4F2" strokeWidth="2" /></svg>
  ),
  roof: (
    <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M2 10L14 3l12 7" fill="none" stroke="#F4F4F2" strokeWidth="2" /><path d="M5 10v15M23 10v15M5 10h18" fill="none" stroke="#F4F4F2" strokeWidth="2" /></svg>
  ),
  light: (
    <svg viewBox="0 0 28 28" aria-hidden="true"><rect x="10" y="3" width="8" height="6" rx="1" fill="#F4F4F2" /><path d="M14 10l-7 15h14z" fill="#E5352B" /></svg>
  ),
  sound: (
    <svg viewBox="0 0 28 28" aria-hidden="true"><rect x="7" y="3" width="14" height="22" rx="2" fill="none" stroke="#F4F4F2" strokeWidth="2" /><circle cx="14" cy="17" r="4" fill="none" stroke="#E5352B" strokeWidth="2" /><circle cx="14" cy="8" r="1.8" fill="#F4F4F2" /></svg>
  ),
};

const items = (s: EventSet): Record<Key, string> => ({
  screen: s.screen_ka,
  stage: s.stage_ka,
  roof: s.roof_ka,
  light: s.light_ka,
  sound: s.sound_ka,
});

function SetDrawing({ s, i }: { s: EventSet; i: number }) {
  const { w: sw, lt, sp } = GEOMETRY[s.code] ?? GEOMETRY.M;
  const G = 196, cx = 180, rw = sw + 30, top = 40, x0 = cx - rw / 2, sx = cx - sw / 2, sy = G - 10 - sp * 4;
  const scW = sw * 0.62, scH = scW * 0.5, scY = sy - scH - 28;
  const lights = Array.from({ length: lt }, (_, j) => x0 + 24 + ((rw - 48) * j) / (lt - 1));
  const speakers = [x0 - 24, x0 + rw + 4].flatMap((x) => Array.from({ length: sp }, (_, j) => [x, j] as const));

  return (
    <svg viewBox="0 0 360 220" role="img" aria-label={`${s.name}: ეკრანი, სცენა, გადახურვა, განათება და ხმა`}>
      <defs>
        <linearGradient id={`sb${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe7c4" stopOpacity=".7" /><stop offset="1" stopColor="#E5352B" stopOpacity="0" /></linearGradient>
        <linearGradient id={`sc${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E5352B" /><stop offset=".55" stopColor="#5a1410" /><stop offset="1" stopColor="#161616" /></linearGradient>
        <pattern id={`sl${i}`} width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0L8 8M8 0L0 8" stroke="#8A8A8A" strokeWidth=".8" /></pattern>
      </defs>
      <rect x="0" y={G} width="360" height="24" fill="#0b0b0b" />
      <polygon points={`${x0 - 6},${top} ${cx},${top - 18} ${x0 + rw + 6},${top}`} fill="#1c1c1c" stroke="#E5352B" strokeWidth="1.5" />
      <rect x={x0} y={top} width={rw} height="9" fill={`url(#sl${i})`} stroke="#9a9a9a" />
      <rect x={x0} y={top} width="9" height={G - top} fill={`url(#sl${i})`} stroke="#9a9a9a" />
      <rect x={x0 + rw - 9} y={top} width="9" height={G - top} fill={`url(#sl${i})`} stroke="#9a9a9a" />
      <rect x={cx - scW / 2} y={scY} width={scW} height={scH} fill={`url(#sc${i})`} stroke="#3a3a3a" />
      <text x={cx} y={scY + scH / 2 + 4} textAnchor="middle" style={{ fontFamily: "var(--font-michroma),sans-serif" }} fontSize={Math.max(8, scW / 14)} fill="#F4F4F2" letterSpacing="2">MASTER SOUND</text>
      {s.code === "L" && (
        <>
          <rect x={x0 + 14} y={scY + 6} width={scW * 0.22} height={scH * 0.7} fill={`url(#sc${i})`} stroke="#3a3a3a" />
          <rect x={x0 + rw - 14 - scW * 0.22} y={scY + 6} width={scW * 0.22} height={scH * 0.7} fill={`url(#sc${i})`} stroke="#3a3a3a" />
        </>
      )}
      {lights.map((x) => (
        <g key={x}>
          <polygon className="beam" points={`${x},${top + 12} ${x - 16},${sy} ${x + 16},${sy}`} fill={`url(#sb${i})`} />
          <rect x={x - 5} y={top + 9} width="10" height="5" rx="1" fill="#2a2a2a" stroke="#9a9a9a" strokeWidth=".8" />
        </g>
      ))}
      <rect x={sx} y={sy} width={sw} height={G - sy} fill="#202020" />
      <path d={`M${sx} ${sy}h${sw}`} stroke="#E5352B" strokeWidth="2" />
      {speakers.map(([x, j]) => (
        <g key={`${x}-${j}`}>
          <rect x={x} y={G - 16 * (j + 1)} width="20" height="15" rx="1.5" fill="#1a1a1a" stroke="#777" />
          <circle cx={x + 10} cy={G - 16 * (j + 0.5)} r="4.5" fill="#0E0E0E" stroke="#E5352B" />
        </g>
      ))}
    </svg>
  );
}

export function Sets({ sets }: { sets: EventSet[] }) {
  return (
    <section id="sets">
      <div className="wrap">
        <div className="head">
          <div className="eye">02 — Sets</div>
          <h2>მზა სეტები</h2>
          <p className="lead">ეკრანი, სცენა, გადახურვა, განათება და ხმა — ერთ კომპლექტად, მონტაჟით და ტექნიკური გუნდით.</p>
        </div>
        <div className="sets">
          {sets.map((s, i) => {
            const it = items(s);
            return (
              <article className={`set${s.is_featured ? " hot" : ""}`} key={s.id}>
                <div className="pic">
                  {s.is_featured && <span className="tag">POPULAR</span>}
                  <SetDrawing s={s} i={i} />
                </div>
                <div className="bd">
                  <div className="nm">{s.name}</div>
                  <p className="for">{s.audience_ka}</p>
                  <ul>
                    {LBL.map(([k, label]) => (
                      <li key={k}>
                        {IC[k]}
                        <div><b>{label}</b><span>{it[k]}</span></div>
                      </li>
                    ))}
                  </ul>
                  {s.price_from != null && (
                    <p className="for" style={{ margin: 0 }}>ფასი {s.price_from.toLocaleString("ka-GE")} ₾-დან</p>
                  )}
                  <SetRequestLink code={s.code} line={`${s.name} (${Object.values(it).join("; ")})`}>
                    {s.name} — მოთხოვნა
                  </SetRequestLink>
                </div>
              </article>
            );
          })}
        </div>
        <p className="sets-note">სეტების შემადგენლობა სანიმუშოა — ზუსტ კომპლექტს ადგილისა და სტუმრების რაოდენობის მიხედვით შევარჩევთ.</p>
      </div>
    </section>
  );
}
