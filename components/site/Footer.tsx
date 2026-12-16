import type { Settings } from "@/lib/types";
import { FaderIcon } from "./Logo";

export function Footer({ settings, year }: { settings: Settings; year: number }) {
  const social = [
    ["Instagram", settings.instagram],
    ["Facebook", settings.facebook],
    ["TikTok", settings.tiktok],
  ].filter(([, url]) => Boolean(url));
  return (
    <footer>
      <div className="wrap">
        <a className="logo" href="#">
          <FaderIcon />
          <span style={{ color: "#F4F4F2" }}>MASTER<br />SOUND</span>
        </a>
        <span>© {year} Master Sound, თბილისი</span>
        {social.length > 0 && (
          <nav style={{ display: "flex", gap: 20 }} aria-label="სოციალური ქსელები">
            {social.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                {name}
              </a>
            ))}
          </nav>
        )}
      </div>
    </footer>
  );
}
