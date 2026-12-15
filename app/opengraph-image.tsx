import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "MASTER SOUND — ხმა, განათება, სცენა";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const michroma = await readFile(join(process.cwd(), "assets/Michroma-Regular.ttf"));

// Black card, fader logo and "MASTER SOUND" set in Michroma (brandbook).
export default async function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: "0 110px", background: "#0E0E0E", color: "#F4F4F2", fontFamily: "Michroma" }}>
        <svg width="250" height="262" viewBox="40 820 900 940"><rect x="330" y="840" width="40" height="900" rx="20" fill="#F4F4F2"/><rect x="205" y="919" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="417" y="919" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="205" y="1012" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="417" y="1012" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="205" y="1105" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="417" y="1105" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="205" y="1198" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="417" y="1198" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="205" y="1291" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="417" y="1291" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="205" y="1574" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="417" y="1574" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="205" y="1665" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="417" y="1665" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="223" y="1360" width="254" height="160" rx="30" fill="#F4F4F2"/><rect x="245" y="1428" width="212" height="22" fill="#0E0E0E"/><rect x="757" y="840" width="40" height="900" rx="20" fill="#F4F4F2"/><rect x="632" y="919" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="844" y="919" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="632" y="1012" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="844" y="1012" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="632" y="1105" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="844" y="1105" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="632" y="1198" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="844" y="1198" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="632" y="1291" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="844" y="1291" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="632" y="1574" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="844" y="1574" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="632" y="1665" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="844" y="1665" width="78" height="14" rx="7" fill="#F4F4F2"/><rect x="650" y="1360" width="254" height="160" rx="30" fill="#F4F4F2"/><rect x="672" y="1428" width="212" height="22" fill="#0E0E0E"/></svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.05, letterSpacing: 8 }}>
            <span>MASTER</span>
            <span>SOUND</span>
          </div>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, color: "#A3A3A3" }}>
            SOUND · LIGHT · STAGE — TBILISI
          </div>
          <div style={{ display: "flex", width: 96, height: 6, background: "#E5352B" }} />
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Michroma", data: michroma, weight: 400, style: "normal" }] },
  );
}
