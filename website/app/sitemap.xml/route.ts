import { SITE_URL, LAST_UPDATED, services, serviceUrl } from "@/lib/site";
import { videoDetails, videoUrl } from "@/lib/videos";

// XML sitemap with hreflang for the two home pages and video entries for the
// watch pages. Written by hand (not app/sitemap.ts) for the video tags and the
// Markdown comment. <lastmod> comes from LAST_UPDATED in lib/site.ts.
export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export function GET() {
  const lang = `
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/"/>
    <xhtml:link rel="alternate" hreflang="ur" href="${SITE_URL}/ur"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/"/>`;
  const url = (loc: string, extra = "", lastmod = LAST_UPDATED) =>
    `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>${extra}\n  </url>`;

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Every page is also available as Markdown: ${SITE_URL}/sitemap.md -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${[
  url(`${SITE_URL}/`, lang),
  url(`${SITE_URL}/ur`, lang),
  ...services.map((s) => url(`${SITE_URL}${serviceUrl(s)}`)),
  url(`${SITE_URL}/videos`),
  ...videoDetails.map((v) => url(`${SITE_URL}${videoUrl(v)}`, `
    <video:video>
      <video:thumbnail_loc>${SITE_URL}/videos/${v.id}.webp</video:thumbnail_loc>
      <video:title>${esc(v.en)}</video:title>
      <video:description>${esc(v.description)}</video:description>
      <video:content_loc>${SITE_URL}/videos/${v.id}.mp4</video:content_loc>
      <video:duration>${Math.round(v.seconds)}</video:duration>
      <video:publication_date>${v.uploadDate}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>`, v.uploadDate.slice(0, 10))),
].join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
