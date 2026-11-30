// Markdown versions of every public page, for people and AI assistants that
// prefer plain text. Built from the same data as the HTML pages (lib/site.ts,
// lib/faq.ts, lib/i18n.ts, lib/videos.ts), so the two never drift apart.
// Served at /index.md, /ur.md, /services/<slug>.md, /videos.md,
// /videos/<slug>.md, with /sitemap.md as the map (see app/md and next.config.ts).

import { SITE_URL, clinic, fullAddress, services, serviceUrl, serviceBySlug, waLink, mapsLink, type Service } from "@/lib/site";
import { homeFaqs, serviceFaqs, inSentence, type Faq } from "@/lib/faq";
import { dict } from "@/lib/i18n";
import { videoDetails, videoUrl, videosForService, type VideoDetail } from "@/lib/videos";

const note = "Information here is general and is not a diagnosis. Please consult the physiotherapist about your condition.";

const faqMd = (faqs: Faq[]) =>
  faqs.map((f) => `### ${f.q}\n\n${f.a}${f.roman ? `\n\n_${f.roman}_` : ""}`).join("\n\n");

const contactMd = () => `## Contact and booking

- Book on WhatsApp: [${clinic.phoneDisplay}](${waLink()})
- Phone: ${clinic.phoneIntl}
- Email: ${clinic.email}
- Address: ${fullAddress} (building signed "Al Mumtaz Medical Complex")
- Hours: open daily, Monday to Sunday, 11 AM to 9 PM
- Directions: ${mapsLink}
- Facebook: ${clinic.facebook}
- Instagram: ${clinic.instagram}
- TikTok: ${clinic.tiktok}`;

const header = (title: string, htmlPath: string, lang = "en-PK") =>
  `---\ntitle: ${JSON.stringify(title)}\nurl: ${SITE_URL}${htmlPath}\nlanguage: ${lang}\n---\n\n`;

export function homeMd() {
  const t = dict.en;
  return `${header(`${clinic.name} | Physiotherapy in Malir, Karachi`, "/")}# ${clinic.name}: ${t.h1a} ${t.h1b}

${t.lead}

The clinic is inside Al Mumtaz Hospital, ${clinic.address.street}, ${clinic.address.area}, ${clinic.address.city}. Open every day, 11 AM to 9 PM. Book on WhatsApp at ${clinic.phoneDisplay}.

## Services

${services.map((s) => `- [${s.heading}](${SITE_URL}${serviceUrl(s)}.md) (${s.roman}): ${s.summary}`).join("\n")}

## How to book

${t.steps.map((s, i) => `${i + 1}. **${s.t}.** ${s.p}`).join("\n")}

## Your physiotherapist

${clinic.doctor.name}, ${clinic.doctor.title}, ${clinic.name}, Al Mumtaz Hospital.

## Why patients choose us

${t.why.map((w) => `- **${w.t}.** ${w.p}`).join("\n")}

## Health-tip videos (Urdu)

${videoDetails.map((v) => `- [${v.en}](${SITE_URL}${videoUrl(v)}.md)`).join("\n")}

## Frequently asked questions

${faqMd(homeFaqs)}

${contactMd()}

---

${note} Urdu version: ${SITE_URL}/ur.md
`;
}

export function urduMd() {
  const t = dict.ur;
  return `${header("الممتاز فزیوتھراپی کلینک | ملیر، کراچی میں فزیوتھراپی", "/ur", "ur-PK")}# ${t.footName}: ${t.h1a} ${t.h1b}

${t.lead}

**${t.addrTitle}:** ${t.addrLine}
**${t.hoursTitle}** (${t.hoursSub})
**واٹس ایپ / فون:** ${clinic.phoneDisplay}

## ${t.svcTitle}

${services.map((s) => `- ${t.serviceName(s.name)} (${s.name}): ${SITE_URL}${serviceUrl(s)}.md`).join("\n")}

## ${t.stepsTitle}

${t.steps.map((s, i) => `${i + 1}. **${s.t}۔** ${s.p}`).join("\n")}

## ${t.docKicker}

${t.docName}، ${t.docTitle}، ${t.docPlace}

## ${t.whyTitle}

${t.why.map((w) => `- **${w.t}۔** ${w.p}`).join("\n")}

## ${t.contactTitle}

${t.contactText}

- واٹس ایپ: ${waLink()}
- فیس بک: ${clinic.facebook}
- انسٹاگرام: ${clinic.instagram}
- ٹک ٹاک: ${clinic.tiktok}

---

${t.footNote} English version: ${SITE_URL}/index.md
`;
}

export function serviceMd(s: Service) {
  const vids = videosForService(s.slug);
  return `${header(`${s.heading} in Malir, Karachi`, serviceUrl(s))}# ${s.heading} in Malir, Karachi

_${s.roman}_

${s.summary}

${clinic.name}, inside Al Mumtaz Hospital, Darakhshan Society, Malir, Karachi, offers ${inSentence(s)} with ${clinic.doctor.name}, ${clinic.doctor.title}. Open daily 11 AM to 9 PM. [Ask about ${s.name} on WhatsApp](${waLink(s.name)}).

## What to expect at your visit

1. **Book on WhatsApp.** Send your name and a short note about your problem to ${clinic.phoneDisplay}. The clinic replies with an available time.
2. **Assessment.** ${clinic.doctor.name} asks about your symptoms and history and checks how you move.
3. **Your plan.** The physiotherapist explains a treatment plan suited to you. The number of sessions depends on your condition.
4. **Home advice.** You may be given exercises and advice to continue at home between sessions.

Bring any previous reports, X-rays, MRI scans or prescriptions you have.

## Questions

${faqMd(serviceFaqs(s))}
${vids.length ? `\n## Related Urdu videos\n\n${vids.map((v) => `- [${v.en}](${SITE_URL}${videoUrl(v)}.md)`).join("\n")}\n` : ""}
## Other services

${services.filter((o) => o.slug !== s.slug).map((o) => `- [${o.heading}](${SITE_URL}${serviceUrl(o)}.md)`).join("\n")}

${contactMd()}

---

${note}
`;
}

export function videoMd(v: VideoDetail) {
  const svc = serviceBySlug(v.service);
  return `${header(`${v.en}: Urdu video`, videoUrl(v))}# ${v.en}

${v.ur}

${v.description}

- Video: ${SITE_URL}/videos/${v.id}.mp4 (Urdu, ${Math.round(v.seconds)} seconds)
- Published: ${v.uploadDate.slice(0, 10)}
${svc ? `- Related service: [${svc.heading}](${SITE_URL}${serviceUrl(svc)}.md)\n` : ""}
## ${v.transcriptLabel}

${v.transcript.map((l) => (l.ur ? `- ${l.ur}\n  _${l.roman}_` : `- ${l.roman}`)).join("\n")}

${contactMd()}

---

${note}
`;
}

export function videosIndexMd() {
  return `${header("Urdu physiotherapy health-tip videos", "/videos")}# Urdu health-tip videos

Short videos in Urdu on everyday pain and exercise, from ${clinic.name} in Malir, Karachi. Each page has the transcript.

${videoDetails.map((v) => `- [${v.en}](${SITE_URL}${videoUrl(v)}.md): ${v.description}`).join("\n")}

---

${note}
`;
}

/** Every Markdown page: path (without .md) -> builder. Order = order in /sitemap.md. */
export function markdownPages(): { path: string; html: string; title: string; build: () => string }[] {
  return [
    { path: "index", html: "/", title: `${clinic.name}: home (English)`, build: homeMd },
    { path: "ur", html: "/ur", title: `${clinic.name}: home (Urdu)`, build: urduMd },
    ...services.map((s) => ({ path: `services/${s.slug}`, html: serviceUrl(s), title: `${s.heading} in Malir, Karachi`, build: () => serviceMd(s) })),
    { path: "videos", html: "/videos", title: "Urdu health-tip videos", build: videosIndexMd },
    ...videoDetails.map((v) => ({ path: `videos/${v.slug}`, html: videoUrl(v), title: v.en, build: () => videoMd(v) })),
  ];
}

export function sitemapMd() {
  const pages = markdownPages();
  const line = (p: (typeof pages)[number]) => `- [${p.title}](${SITE_URL}/${p.path}.md) (web page: ${SITE_URL}${p.html})`;
  return `# ${clinic.name}: Markdown site map

Every page of ${SITE_URL} is also available as Markdown. Each Markdown file has the same content as its web page.

## Home

${pages.filter((p) => !p.path.includes("/") && p.path !== "videos").map(line).join("\n")}

## Services

${pages.filter((p) => p.path.startsWith("services/")).map(line).join("\n")}

## Videos

${pages.filter((p) => p.path === "videos" || p.path.startsWith("videos/")).map(line).join("\n")}

## Other files

- [llms.txt](${SITE_URL}/llms.txt): short summary for AI assistants
- [XML sitemap](${SITE_URL}/sitemap.xml): for search engines
`;
}
