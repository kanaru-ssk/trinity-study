import { defineHandler } from "../factory.ts";
import { BASE_URL } from "../../lib/constants.ts";

export const sitemapHandler = defineHandler((c) => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url>
<loc>${BASE_URL}</loc>
<lastmod>${new Date().toISOString()}</lastmod>
</url>
</urlset>
`;
  return c.body(xml, 200, { "Content-Type": "application/xml" });
});
