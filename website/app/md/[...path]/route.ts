import { SITE_URL } from "@/lib/site";
import { markdownPages } from "@/lib/markdown";

// Serves the Markdown pages. Public URLs (/index.md, /services/<slug>.md, ...)
// are rewritten here in next.config.ts.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return markdownPages().map((p) => ({ path: p.path.split("/") }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const key = (await params).path.join("/");
  const page = markdownPages().find((p) => p.path === key);
  if (!page) return new Response("Not found", { status: 404 });
  return new Response(page.build(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // The web page is the main version for search results.
      Link: `<${SITE_URL}${page.html}>; rel="canonical"`,
    },
  });
}
