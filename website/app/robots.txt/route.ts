import { SITE_URL } from "@/lib/site";

// robots.txt. Search engines and AI assistants are all welcome: being quoted
// by ChatGPT, Gemini, Perplexity or Claude is part of the plan (GEO).
// Written by hand (not app/robots.ts) so it can carry the # comments below.
export const dynamic = "force-static";

const aiBots = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "Google-Extended", "PerplexityBot",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "Applebot-Extended", "Bingbot",
];

export function GET() {
  const body = `# Al Mumtaz Physiotherapy Clinic, Malir, Karachi
# Every page is also available as Markdown. Map: ${SITE_URL}/sitemap.md
# Short summary for AI assistants: ${SITE_URL}/llms.txt

User-agent: *
Allow: /
Disallow: /md/

${aiBots.map((b) => `User-agent: ${b}`).join("\n")}
Allow: /
Disallow: /md/

Sitemap: ${SITE_URL}/sitemap.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
