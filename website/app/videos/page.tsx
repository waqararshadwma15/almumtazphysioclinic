import type { Metadata } from "next";
import Link from "next/link";
import { Header, Footer, WaButton } from "@/components/Chrome";
import { clinic, SITE_URL } from "@/lib/site";
import { videoDetails, videoUrl } from "@/lib/videos";
import { ids, ldJson } from "@/lib/schema";

const title = "Urdu physiotherapy health-tip videos";
const description = `Short Urdu videos from ${clinic.name}, Malir, Karachi: neck, back and knee pain, frozen shoulder, winter stiffness and facial palsy. With transcripts. General information, not a diagnosis.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/videos" },
  openGraph: { type: "website", url: "/videos", siteName: clinic.name, locale: "en_PK", title: `${title} | ${clinic.name}`, description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: clinic.name }] },
};

export default function VideosIndex() {
  const graph = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/videos#webpage`,
    url: `${SITE_URL}/videos`,
    name: title,
    isPartOf: { "@id": ids.website },
    inLanguage: "en-PK",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: videoDetails.map((v, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}${videoUrl(v)}`, name: v.en })),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(graph) }} />
      <Header />
      <main id="main">
        <section className="svc-hero">
          <div className="wrap">
            <nav aria-label="Breadcrumb" className="crumbs">
              <ol><li><Link href="/">Home</Link></li><li aria-current="page">Videos</li></ol>
            </nav>
            <h1>Urdu health-tip videos</h1>
            <p className="lead">Short videos in Urdu on everyday pain and exercise, from {clinic.name} in Malir, Karachi. Each page has the full transcript. General information only, not a diagnosis.</p>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <ul className="watch-list">
              {videoDetails.map((v) => (
                <li key={v.id}>
                  <Link href={videoUrl(v)} className="watch-item">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/videos/${v.id}.webp`} alt="" width={540} height={960} loading="lazy" decoding="async" />
                    <span><strong>{v.en}</strong><span className="muted">{v.description}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="cta-row"><WaButton className="btn-lg" /></p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
