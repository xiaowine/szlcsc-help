import { existsSync, readFileSync, writeFileSync } from "node:fs";
import type { CouponSnapshot } from "../src/types";

const siteUrl = (process.env.SITE_URL ?? "").replace(/\/+$/, "");
if (!siteUrl) throw new Error("SITE_URL is required");
const dataPath = "data/coupon_details.json";
const snapshot: CouponSnapshot | null = existsSync(dataPath)
  ? JSON.parse(readFileSync(dataPath, "utf8"))
  : null;
const categories = new Set<string>();
for (const coupon of snapshot?.coupons ?? []) {
  for (const category of coupon.catalog_groups) categories.add(category);
}
const lastmod = snapshot?.updated_at.split(" ", 1)[0];

const urls = [
  `${siteUrl}/`,
  ...[...categories].sort().map(
    (category) => `${siteUrl}/?category=${encodeURIComponent(category)}`,
  ),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) =>
      `  <url>\n    <loc>${url}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""}\n  </url>`,
  )
  .join("\n")}
</urlset>
`;

writeFileSync("public/sitemap.xml", sitemap);
writeFileSync(
  "public/robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
);
console.log(`Generated sitemap with ${urls.length} URLs${lastmod ? ` (${lastmod})` : ""}`);
