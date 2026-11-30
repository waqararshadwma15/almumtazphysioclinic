import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // Markdown copies of each page (built in lib/markdown.ts, served by app/md).
  async rewrites() {
    return [
      { source: "/index.md", destination: "/md/index" },
      { source: "/ur.md", destination: "/md/ur" },
      { source: "/videos.md", destination: "/md/videos" },
      { source: "/services/:slug([a-z0-9-]+).md", destination: "/md/services/:slug" },
      { source: "/videos/:slug([a-z0-9-]+).md", destination: "/md/videos/:slug" },
    ];
  },
  async headers() {
    // /md/* is only the internal address of the Markdown files: keep it out of search.
    return [{ source: "/md/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
};

export default nextConfig;
