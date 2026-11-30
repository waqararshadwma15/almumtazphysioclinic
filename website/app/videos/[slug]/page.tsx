import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer, WaButton } from "@/components/Chrome";
import { clinic, serviceBySlug, serviceUrl } from "@/lib/site";
import { videoDetails, videoBySlug, videoUrl } from "@/lib/videos";
import { videoGraph, ldJson } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return videoDetails.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = videoBySlug((await params).slug);
  if (!v) return {};
  const title = `${v.en}: Urdu video`;
  const description = `${v.description} Urdu video with transcript from ${clinic.name}, Malir, Karachi.`;
  return {
    title,
    description,
    alternates: { canonical: videoUrl(v) },
    openGraph: {
      type: "video.other", url: videoUrl(v), siteName: clinic.name, locale: "en_PK",
      title: `${title} | ${clinic.name}`, description,
      images: [{ url: `/videos/${v.id}.webp`, width: 540, height: 960, alt: v.en }],
      videos: [{ url: `/videos/${v.id}.mp4`, type: "video/mp4", width: 1080, height: 1920 }],
    },
  };
}

export default async function WatchPage({ params }: Props) {
  const v = videoBySlug((await params).slug);
  if (!v) notFound();
  const svc = serviceBySlug(v.service);
  const others = videoDetails.filter((o) => o.id !== v.id);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(videoGraph(v)) }} />
      <Header />
      <main id="main">
        <section className="svc-hero">
          <div className="wrap">
            <nav aria-label="Breadcrumb" className="crumbs">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/videos">Videos</Link></li>
                <li aria-current="page">{v.en}</li>
              </ol>
            </nav>
            <h1>{v.en}</h1>
            <p className="svc-roman" lang="ur" dir="rtl">{v.ur}</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap watch">
            <video className="watch-video" controls playsInline preload="metadata" poster={`/videos/${v.id}.webp`} width={540} height={960}>
              <source src={`/videos/${v.id}.mp4`} type="video/mp4" />
            </video>
            <div>
              <p className="watch-desc">{v.description}</p>
              <h2>{v.transcriptLabel}</h2>
              <ol className="transcript">
                {v.transcript.map((l, i) => (
                  <li key={i}>
                    {l.ur && <p lang="ur" dir="rtl" className="tr-ur">{l.ur}</p>}
                    <p lang="ur-Latn" className="tr-roman">{l.roman}</p>
                  </li>
                ))}
              </ol>
              <p className="muted">General information only, not a diagnosis. Please consult a physiotherapist about your condition.</p>
              <div className="cta-row">
                <WaButton label={svc ? `Ask about ${svc.name}` : "Book on WhatsApp"} service={svc?.name} className="btn-lg" />
                {svc && <Link className="btn btn-outline btn-lg" href={serviceUrl(svc)}>{svc.heading}</Link>}
              </div>
            </div>
          </div>
        </section>

        <section className="section section-mint">
          <div className="wrap">
            <h2>More videos</h2>
            <ul className="svc-links">
              {others.map((o) => (
                <li key={o.id}><Link href={videoUrl(o)}>{o.en}</Link></li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
