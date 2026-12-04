// Watch-page details for the Urdu health-tip reels (lib/site.ts `videos` holds the list and titles).
// Transcripts are the approved Urdu voiceover lines from videos/urdu/urdu-voiceover-scripts.md and
// videos/winter/winter-scripts-and-captions.md (Roman Urdu = spoken line or on-screen text).
// The Bell's palsy video has no line-by-line script, so its key points are the published caption.
import { videos, type Video } from "@/lib/site";

export type VideoDetail = Video & { slug: string; uploadDate: string; seconds: number; service: string; description: string; transcript: { ur?: string; roman: string }[]; transcriptLabel: string };

const details: Record<string, Omit<VideoDetail, keyof Video | "slug">> = {
  "01-neck-pain-mobile": { uploadDate: "2026-11-19T12:00:00+05:00", seconds: 28.5, service: "neck-pain", description: "Why looking down at a phone strains the neck, three simple posture tips, and when to see a physiotherapist.", transcriptLabel: "Transcript (Urdu voiceover with Roman Urdu)",
    transcript: [
      { ur: "موبائل دیکھتے دیکھتے گردن میں درد ہونے لگتا ہے؟", roman: "Mobile dekhte dekhte gardan mein dard hone lagta hai?" },
      { ur: "سر آگے جھکانے سے گردن پر بوجھ بڑھ جاتا ہے۔", roman: "Sar aage jhukane se gardan par bojh barh jata hai." },
      { ur: "پہلی بات، فون کو آنکھوں کی سیدھ میں رکھیں۔", roman: "Pehli baat, phone ko aankhon ki seedh mein rakhein." },
      { ur: "دوسری بات، ہر بیس سے تیس منٹ بعد وقفہ لیں۔", roman: "Doosri baat, har bees se tees minute baad waqfa lein." },
      { ur: "تیسری بات، کندھے ڈھیلے اور کمر سیدھی رکھیں۔", roman: "Teesri baat, kandhay dheelay aur kamar seedhi rakhein." },
      { ur: "درد برقرار رہے یا ہاتھ سن ہوں، تو فزیوتھراپسٹ سے مشورہ کریں۔", roman: "Dard barqarar rahe ya haath sunn hon, to physiotherapist se mashwara karein." },
      { ur: "الممتاز فزیوتھراپی کلینک۔ ابھی واٹس ایپ کریں۔", roman: "Al Mumtaz Physiotherapy Clinic. Abhi WhatsApp karein." },
    ] },
  "02-back-pain-sitting": { uploadDate: "2026-11-19T12:00:00+05:00", seconds: 28.5, service: "back-pain", description: "Why slouching while sitting for hours loads the lower back, three simple tips, and when to see a physiotherapist.", transcriptLabel: "Transcript (Urdu voiceover with Roman Urdu)",
    transcript: [
      { ur: "گھنٹوں بیٹھنے سے کمر میں درد ہوتا ہے؟", roman: "Ghanton baithne se kamar mein dard hota hai?" },
      { ur: "جھک کر بیٹھنے سے کمر پر دباؤ بڑھتا ہے۔", roman: "Jhuk kar baithne se kamar par dabao barhta hai." },
      { ur: "پہلی بات، کمر کو کرسی کی ٹیک سے لگا کر بیٹھیں۔", roman: "Pehli baat, kamar ko kursi ki tek se laga kar baithein." },
      { ur: "دوسری بات، ہر تیس منٹ بعد اٹھ کر تھوڑا چلیں۔", roman: "Doosri baat, har tees minute baad uth kar thora chalein." },
      { ur: "تیسری بات، وزن اٹھاتے وقت گھٹنے موڑیں۔", roman: "Teesri baat, wazan uthate waqt ghutne modein." },
      { ur: "درد ٹانگوں تک جائے یا برقرار رہے، تو فزیوتھراپسٹ سے مشورہ کریں۔", roman: "Dard tangon tak jaye ya barqarar rahe, to physiotherapist se mashwara karein." },
      { ur: "الممتاز فزیوتھراپی کلینک۔ ابھی واٹس ایپ کریں۔", roman: "Al Mumtaz Physiotherapy Clinic. Abhi WhatsApp karein." },
    ] },
  "03-knee-pain-stairs": { uploadDate: "2026-11-19T12:00:00+05:00", seconds: 28.5, service: "knee-pain", description: "Why strong muscles around the knee matter, three simple tips for knee pain on stairs, and when to see a physiotherapist.", transcriptLabel: "Transcript (Urdu voiceover with Roman Urdu)",
    transcript: [
      { ur: "سیڑھیاں چڑھتے وقت گھٹنوں میں درد ہوتا ہے؟", roman: "Seerhiyan chadhte waqt ghutnon mein dard hota hai?" },
      { ur: "گھٹنوں کے اردگرد پٹھوں کا مضبوط ہونا ضروری ہے۔", roman: "Ghutnon ke ird-gird pathon ka mazboot hona zaroori hai." },
      { ur: "پہلی بات، اپنے وزن کو کنٹرول میں رکھیں۔", roman: "Pehli baat, apne wazan ko control mein rakhein." },
      { ur: "دوسری بات، روزانہ ہلکی واک کریں۔", roman: "Doosri baat, rozana halki walk karein." },
      { ur: "تیسری بات، درست ورزشیں فزیوتھراپسٹ سے سیکھیں۔", roman: "Teesri baat, durust warzishein physiotherapist se seekhein." },
      { ur: "گھٹنے میں سوجن ہو یا چلنے میں مشکل، تو دیر نہ کریں، مشورہ کریں۔", roman: "Ghutne mein soojan ho ya chalne mein mushkil, to der na karein, mashwara karein." },
      { ur: "الممتاز فزیوتھراپی کلینک۔ ابھی واٹس ایپ کریں۔", roman: "Al Mumtaz Physiotherapy Clinic. Abhi WhatsApp karein." },
    ] },
  "04-frozen-shoulder": { uploadDate: "2026-11-19T12:00:00+05:00", seconds: 28.5, service: "frozen-shoulder", description: "Signs that shoulder pain and stiffness may be frozen shoulder, three simple tips, and when to see a physiotherapist.", transcriptLabel: "Transcript (Urdu voiceover with Roman Urdu)",
    transcript: [
      { ur: "بازو اوپر اٹھانے میں مشکل؟ کندھے میں اکڑن؟", roman: "Baazu upar uthane mein mushkil? Kandhay mein akran?" },
      { ur: "درد اور اکڑن، فروزن شولڈر کی علامت ہو سکتی ہے۔", roman: "Dard aur akran, frozen shoulder ki alamat ho sakti hai." },
      { ur: "پہلی بات، کندھے کے درد کو نظر انداز نہ کریں۔", roman: "Pehli baat, kandhay ke dard ko nazar-andaz na karein." },
      { ur: "دوسری بات، زبردستی کی ورزش نہ کریں۔", roman: "Doosri baat, zabardasti ki warzish na karein." },
      { ur: "تیسری بات، درست ورزشیں فزیوتھراپسٹ سے سیکھیں۔", roman: "Teesri baat, durust warzishein physiotherapist se seekhein." },
      { ur: "رات کو درد بڑھے یا بازو کمزور لگے، تو فزیوتھراپسٹ سے مشورہ کریں۔", roman: "Raat ko dard barhe ya baazu kamzor lage, to physiotherapist se mashwara karein." },
      { ur: "الممتاز فزیوتھراپی کلینک۔ ابھی واٹس ایپ کریں۔", roman: "Al Mumtaz Physiotherapy Clinic. Abhi WhatsApp karein." },
    ] },
  "05-winter-joint-stiffness": { uploadDate: "2026-11-20T12:00:00+05:00", seconds: 28.5, service: "joint-pain", description: "Why joints can feel stiff in cold weather, three simple tips to keep them warm and moving, and when to see a physiotherapist.", transcriptLabel: "Transcript (Urdu voiceover with on-screen Roman Urdu text)",
    transcript: [
      { ur: "سردی میں جوڑوں میں اکڑن محسوس ہوتی ہے؟", roman: "Sardi mein Jorhon mein akran?" },
      { ur: "ٹھنڈ میں کم حرکت سے جوڑ اکڑے ہوئے لگ سکتے ہیں۔", roman: "Thand mein hum kam harkat karte hain, is liye jorh akre hue lag sakte hain" },
      { ur: "پہلی بات، جوڑوں کو گرم کپڑوں سے ڈھانپ کر رکھیں۔", roman: "Jorhon ko garam kapron se dhaanp kar rakhein" },
      { ur: "دوسری بات، روزانہ ہلکی واک یا حرکت جاری رکھیں۔", roman: "Roz halki walk ya harkat jaari rakhein" },
      { ur: "تیسری بات، صبح ہلکی اسٹریچنگ سے دن شروع کریں۔", roman: "Subah halki stretching se din shuru karein" },
      { ur: "جوڑ میں سوجن، لالی یا درد برقرار رہے، تو فزیوتھراپسٹ سے مشورہ کریں۔", roman: "Jorh mein soojan, laali ya dard barqarar rahe?" },
    ] },
  "06-winter-back-stiffness": { uploadDate: "2026-11-20T12:00:00+05:00", seconds: 28.5, service: "back-pain", description: "Why the back can feel stiff on winter mornings, three simple tips, and when to see a physiotherapist.", transcriptLabel: "Transcript (Urdu voiceover with on-screen Roman Urdu text)",
    transcript: [
      { ur: "سردی کی صبح کمر اکڑی ہوئی لگتی ہے؟", roman: "Sardi ki subah Kamar akri hui?" },
      { ur: "کمبل میں جھک کر دیر تک بیٹھنے سے کمر پر دباؤ بڑھتا ہے۔", roman: "Kambal mein jhuk kar der tak baithne se kamar par dabao barhta hai" },
      { ur: "پہلی بات، بستر سے آہستہ، کروٹ لے کر اٹھیں۔", roman: "Bistar se aahista, karwat le kar uthein" },
      { ur: "دوسری بات، کمر کو گرم رکھیں۔", roman: "Kamar ko garam rakhein" },
      { ur: "تیسری بات، ہر تیس منٹ بعد اٹھ کر تھوڑا چلیں۔", roman: "Har 30 minute baad uth kar chalein" },
      { ur: "درد ٹانگوں تک جائے یا برقرار رہے، تو فزیوتھراپسٹ سے مشورہ کریں۔", roman: "Dard tangon tak jaye ya barqarar rahe?" },
    ] },
  "07-winter-warm-up": { uploadDate: "2026-11-20T12:00:00+05:00", seconds: 28.5, service: "sports-injury", description: "Why to warm up before exercising in the cold, three simple warm-up tips, and when to stop and see a physiotherapist.", transcriptLabel: "Transcript (Urdu voiceover with on-screen Roman Urdu text)",
    transcript: [
      { ur: "ٹھنڈ میں ورزش؟ پہلے وارم اپ کریں۔", roman: "Thand mein exercise? Warm-up pehle karein!" },
      { ur: "ٹھنڈ میں پٹھے اکڑے لگ سکتے ہیں، وارم اپ سے جسم تیار ہوتا ہے۔", roman: "Thand mein pathay akre lag sakte hain, warm-up se jism tayyar hota hai" },
      { ur: "پہلی بات، پہلے پانچ سے دس منٹ آہستہ چلیں۔", roman: "Pehle 5–10 minute aahista chalein" },
      { ur: "دوسری بات، کندھوں اور بازوؤں کو آہستہ گھمائیں۔", roman: "Kandhon aur baazuon ko aahista ghumayein" },
      { ur: "تیسری بات، تیز حرکت اور جھٹکوں سے بچیں۔", roman: "Tez harkat aur jhatkon se bachein" },
      { ur: "ورزش کے دوران تیز درد ہو تو رک جائیں، اور فزیوتھراپسٹ سے مشورہ کریں۔", roman: "Exercise ke dauran tez dard ho to ruk jayein" },
    ] },
  "09-wrist-drop-exercises": { uploadDate: "2026-12-04T16:00:00+05:00", seconds: 8, service: "",
    description: "Two simple exercises shown for wrist drop recovery: wrist extension and finger extension, repeated 10 times a day.",
    transcriptLabel: "On-screen text (Urdu with Roman Urdu)",
    transcript: [
      { ur: "رسٹ ڈراپ ریکوری ایکسرسائز", roman: "Wrist drop recovery exercise" },
      { ur: "1. رسٹ ایکسٹینشن", roman: "1. Wrist extension" },
      { ur: "2. فنگر ایکسٹینشن", roman: "2. Finger extension" },
      { ur: "روزانہ 10 بار دہرائیں", roman: "Rozana 10 baar dohraein" },
    ] },
  "08-bells-palsy-vs-ramsay-hunt": { uploadDate: "2026-11-30T12:00:00+05:00", seconds: 104.3, service: "facial-palsy",
    description: "How Bell's palsy and Ramsay Hunt syndrome differ: both can cause weakness on one side of the face, but Ramsay Hunt also brings painful blisters around the ear.",
    transcriptLabel: "Key points (Roman Urdu, from the published caption)",
    transcript: [
      { roman: "Bell's Palsy ya Ramsay Hunt Syndrome? Dono mein chehre ke aik taraf falij ho sakta hai, lekin farq kya hai?" },
      { roman: "Bell's Palsy: facial nerve ki soozish, aksar HSV-1 virus ke dobara active hone se juri. Aankh poori band na hona, bhaon upar na uth pana." },
      { roman: "Ramsay Hunt Syndrome: Varicella-Zoster virus (VZV) ka dobara active hona, jo geniculate ganglion ko mutasir karta hai. Chehre ke falij ke saath kaan ke ird gird dardnaak chhaale." },
      { roman: "Sirf chehre ka falij, kaan mein chhaale nahi: Bell's Palsy ho sakta hai." },
      { roman: "Falij aur kaan ke ird gird dardnaak chhaale: Ramsay Hunt ka shuba karein." },
      { roman: "Aam maloomat ke liye. Tashkhees ke liye mahir se rujoo karein." },
    ] },
};

export const videoSlug = (id: string) => id.replace(/^\d+-/, "");

export const videoDetails: VideoDetail[] = videos.map((v) => ({ ...v, slug: videoSlug(v.id), ...details[v.id] }));
export const videoBySlug = (slug: string) => videoDetails.find((v) => v.slug === slug);
export const videoUrl = (v: { id: string }) => `/videos/${videoSlug(v.id)}`;
export const videosForService = (serviceSlug: string) => videoDetails.filter((v) => v.service === serviceSlug);

/** ISO 8601 duration, e.g. PT28S or PT1M44S. */
export function isoDuration(seconds: number) {
  const s = Math.round(seconds);
  const m = Math.floor(s / 60);
  return `PT${m ? `${m}M` : ""}${s % 60}S`;
}
