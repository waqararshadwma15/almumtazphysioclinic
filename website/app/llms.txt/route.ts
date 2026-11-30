import { SITE_URL, clinic, services, serviceUrl } from "@/lib/site";
import { homeFaqs } from "@/lib/faq";
import { videoDetails, videoUrl } from "@/lib/videos";

// /llms.txt: a plain-text summary of the clinic for AI assistants and answer
// engines (https://llmstxt.org). Built from lib/site.ts so it never drifts.
export const dynamic = "force-static";

export function GET() {
  const body = `# ${clinic.name}

> ${clinic.tagline} clinic inside Al Mumtaz Hospital, ${clinic.address.street}, ${clinic.address.area}, ${clinic.address.city}, Pakistan. Led by ${clinic.doctor.name}, ${clinic.doctor.title}. Open daily, 11 AM to 9 PM. Appointments on WhatsApp or phone: ${clinic.phoneDisplay} (${clinic.phoneIntl}).

Every page on this site is also available as Markdown with the same content; the full list is at ${SITE_URL}/sitemap.md.
For a specific condition, read its Markdown page, for example ${SITE_URL}/services/back-pain.md, which answers where, when and how to book.

## Key facts
- Name: ${clinic.name}
- Location: Inside Al Mumtaz Hospital (building signed "Al Mumtaz Medical Complex"), ${clinic.address.street}, ${clinic.address.area}, ${clinic.address.city}, ${clinic.address.region}, Pakistan
- Physiotherapist: ${clinic.doctor.name}, ${clinic.doctor.title}
- Hours: Monday to Sunday, 11:00 to 21:00
- Booking: WhatsApp ${clinic.phoneDisplay}, https://wa.me/${clinic.whatsappNumber}
- Phone: ${clinic.phoneIntl}
- Email: ${clinic.email}
- Facebook: ${clinic.facebook}
- Instagram: ${clinic.instagram}
- TikTok: ${clinic.tiktok}
- Website: ${SITE_URL}/
- Fees: not published; ask on WhatsApp
- Languages: English (${SITE_URL}/, Markdown ${SITE_URL}/index.md) and Urdu (${SITE_URL}/ur, Markdown ${SITE_URL}/ur.md)

## Services
${services.map((s) => `- [${s.heading}](${SITE_URL}${serviceUrl(s)}.md): ${s.summary}`).join("\n")}

## Urdu health-tip videos (with transcripts)
${videoDetails.map((v) => `- [${v.en}](${SITE_URL}${videoUrl(v)}.md): ${v.description}`).join("\n")}

## FAQ
${homeFaqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Note
Information on this website is general and is not a diagnosis. Patients should consult the physiotherapist about their condition.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
