# SEO, AEO and GEO pass: almumtazphysio.vercel.app

**Date:** 30 Nov 2026 · **Status:** implemented locally, PR open, not yet live · **Owner:** Waqar (merge, Search Console, Google Business Profile)

## 1. Where the site stands (evidence, 30 Nov 2026)

| Check | Finding | Source |
|---|---|---|
| Google index | Only the home page is indexed. The 12 service pages and /ur are not yet. | `site:almumtazphysio.vercel.app` on google.com (gl=pk) |
| Site name in results | Google shows **"Vercel"** as the site name, not the clinic name. | same search |
| Favicon | `/favicon.ico` returned 404 (only `/icon.svg`). Older crawlers and Bing look for the .ico. | live fetch |
| Title / description | Good: "Al Mumtaz Physiotherapy Clinic \| Physiotherapy in Malir, Karachi", description has area, hours and WhatsApp. | live page |
| Structured data | Home: WebSite, MedicalClinic, Person, MedicalWebPage, FAQPage. Services: MedicalWebPage + FAQ + breadcrumb. **/ur had none.** Address had no "Malir". No VideoObject anywhere. | live page + code |
| Videos | 8 reels on the home page, only inside a pop-up player. Google indexes video only when a video is the main content of a page, so none are eligible for video results. | code |
| Sitemap | `lastmod` was the build time on every deploy (tells Google everything changed every time). | `app/sitemap.ts` |
| Search Console | Property is verified, sitemap submitted, but under a different Google account: the account signed in to the browser (Waqar's) has no access. No query data could be read. | search.google.com |

## 2. Who ranks today for "physiotherapy clinic in Malir Karachi"

1. **Map pack (top 3):** Life Cure Physiotherapy (4.9, 48 reviews), Subhani Physiotherapy Center (4.8, 162 reviews), Subhani Branch 2 (5.0, 82 reviews). All are verified Google Business Profiles with many reviews.
2. **Web results:** Marham (directory, 2 pages), Facebook page of Life Cure, drrizwanphysio.pk (home physio, area page for Malir), Zaki Clinic (area page), subhaniphysio.com, InstaCare (directory).
3. "People also ask": *How much does physiotherapy cost in Karachi?*

**What this means:** for local searches, the map pack and directories win. The website helps, but the biggest single lever is a **verified Google Business Profile with reviews**, then listings on Marham / InstaCare / Oladoc.

## 3. Keyword map (one page owns each search)

| Search family | Owner page | Track |
|---|---|---|
| physiotherapy clinic Malir, physiotherapist Malir, physio Darakhshan Society / Kala Board | `/` (and `/ur`) | Near-term: low competition, local intent |
| physiotherapist in Karachi, best physiotherapy clinic Karachi | `/` | Head term: needs GBP + reviews + directories + backlinks; months, not weeks |
| back / neck / knee pain physiotherapy Karachi, frozen shoulder treatment Karachi, tennis elbow, ankle, joint pain | `/services/<slug>` | Near-term once indexed |
| stroke / paralysis rehab Karachi, facial palsy (laqwa), CP child physiotherapy, Erb's palsy | `/services/<slug>` | Near-term, fewer competitors |
| Urdu searches (فزیوتھراپی ملیر کراچی, کمر کا درد) | `/ur` | Near-term |
| bell's palsy vs ramsay hunt, gardan dard mobile, sardi mein joron ka dard | `/videos/<slug>` (new) | Video + informational |
| physiotherapy fees Karachi | home FAQ (fees "ask on WhatsApp") | Blocked: no fee published |

## 4. What this PR changes

1. **8 video watch pages** (`/videos/<slug>`) + a `/videos` index, each with the video, the approved Urdu transcript (Urdu + Roman Urdu), a link to the matching service, `VideoObject` schema and a **video sitemap** entry. Service pages now link to their related videos. "Videos" added to the menu.
2. **Schema fixes:** Urdu page now has its own JSON-LD (clinic + Urdu WebPage); clinic address now includes "Malir"; videos get `VideoObject`, index gets `ItemList`.
3. **Sitemap:** fixed `lastmod` from one constant (`LAST_UPDATED` in `lib/site.ts`), video tags, hreflang kept for home pages.
4. **favicon.ico** added (48/32/16 px from the logo).
5. **Markdown copies of every page** (`/index.md`, `/ur.md`, `/services/<slug>.md`, `/videos.md`, `/videos/<slug>.md`) and a map at `/sitemap.md`, all built from the same data as the HTML. Each .md sends `Link: rel=canonical` to its web page so Google keeps the HTML as the main version. `robots.txt` and `sitemap.xml` carry short comments pointing to the map; `llms.txt` points to the Markdown pages and lists the videos.

No new medical claims: transcripts are the already approved reel scripts, and the Bell's palsy points are the caption that is already published.

**Local checks passed:** production build (56 pages), every page and .md returns 200 with UTF-8, unknown .md returns 404, sitemap.xml is valid XML, all JSON-LD parses, no horizontal scroll at 390 px, links in sitemap.md / llms.txt resolve.

## 5. Actions only Waqar / the clinic can do (in order of impact)

1. **Verify the Google Business Profile** (video verification) and keep hours 11 AM to 9 PM, website = almumtazphysio.vercel.app. Then ask every satisfied patient for a Google review (QR code at reception). This is what puts the clinic in the map pack.
2. **Search Console:** sign in with the account that owns the property (likely physioammhospital@gmail.com), add wfhwaqararshad@gmail.com as a user, then after merge: resubmit `sitemap.xml` and use *URL inspection → Request indexing* for `/ur`, the 12 service pages and `/videos`.
3. **Own domain** (e.g. almumtazphysio.com or .pk, about PKR 3,000–6,000 a year). Fixes "Vercel" as the site name and builds long-term authority. Change `NEXT_PUBLIC_SITE_URL` in Vercel and add a redirect; everything else updates itself.
4. **Directory listings** for Dr. Arshad Khan: Marham, InstaCare, Oladoc, with the same name, address, phone and website.
5. **Bing Webmaster Tools:** import the site from Search Console (one click), covers Bing, Copilot and ChatGPT search.
6. **Dr. Arshad review** of the 12 service summaries, then expand each service page with symptoms, what treatment involves and when to seek urgent care (drafts can be prepared once he agrees to review).
7. Publish a fee range or "first consultation from PKR X" if the clinic is comfortable: it answers the top "People also ask" question.

## 6. Not done and why

- **Rankings, AI citations or traffic are not guaranteed** by any of this; the PR makes the pages eligible and easier to understand.
- **No first-party baseline:** Search Console data is under another account. Re-check `site:` and Search Console 2–3 weeks after merge.
- **AI-answer monitoring** (ChatGPT, Gemini, Perplexity) not run: no query corpus yet; worth a baseline after the domain and GBP are settled.
- **Urdu page `<html lang>`** is switched to `ur` by a small script rather than in the server HTML. Google renders it correctly; a fuller fix (separate root layout) is backlog.
