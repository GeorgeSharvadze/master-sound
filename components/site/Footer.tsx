import type { Settings } from "@/lib/types";
import { FaderIcon } from "./Logo";

export function Footer({ settings, year }: { settings: Settings; year: number }) {
  const social = [
    ["Instagram", settings.instagram],
    ["Facebook", settings.facebook],
    ["TikTok", settings.tiktok],
  ] as const;
  return (
    <footer>
      <div className="wrap">
        <a className="logo" href="#">
          <FaderIcon />
          <span style={{ color: "#F4F4F2" }}>MASTER<br />SOUND</span>
        </a>
        <span>© {year} Master Sound, თბილისი</span>
        <nav style={{ display: "flex", gap: 20 }}>
          {social.map(([name, url]) => (
            <a key={name} href={url || "#"} {...(url ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {name}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
