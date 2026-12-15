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
        <svg width="250" height="250" viewBox="0 0 64 64">
          <rect x="19" y="6" width="4" height="52" rx="2" fill="#2E2E2E" />
          <rect x="41" y="6" width="4" height="52" rx="2" fill="#2E2E2E" />
          <rect x="12" y="10" width="18" height="16" rx="3" fill="#E5352B" />
          <rect x="34" y="34" width="18" height="16" rx="3" fill="#F4F4F2" />
        </svg>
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
