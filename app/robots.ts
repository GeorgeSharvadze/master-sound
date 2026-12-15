import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/auth"] },
    sitemap: "https://mastersound.ge/sitemap.xml",
    host: "https://mastersound.ge",
  };
}
