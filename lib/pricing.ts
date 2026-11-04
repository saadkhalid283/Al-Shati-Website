import { ar } from "./digits";
import type { Appliance } from "./landing-copy";
import type { Lang } from "./types";

/* One place for every price on the site. Change a number here and the cards,
   booking sheet, WhatsApp message, FAQs and search data all follow. */
export const APPLIANCE_ORDER: Appliance[] = ["washer", "fridge", "ac"];
export const CHECK_FEE: Record<Appliance, number> = { washer: 100, fridge: 100, ac: 50 };
export const CURRENCY = "SAR";

export function feeParts(a: Appliance, lang: Lang) {
  return lang === "ar" ? { num: ar(CHECK_FEE[a]), cur: "ريال" } : { num: String(CHECK_FEE[a]), cur: CURRENCY };
}

/** "SAR 100" / "١٠٠ ريال" */
export function feeText(a: Appliance, lang: Lang) {
  const p = feeParts(a, lang);
  return lang === "ar" ? `${p.num} ${p.cur}` : `${p.cur} ${p.num}`;
}

export interface PricingCopy {
  label: string;
  h2: string;
  sub: string;
  names: Record<Appliance, string>;
  kind: string;
  points: string[];
  book: string;
  /** small line on the appliance cards in the hero */
  heroCard: string;
  chip: string;
  call: { h: string; p: string; waMsg: string };
  page: { h2: string; sub: string; stepsH2: string; steps: { t: string; d: string }[]; book: string };
  offerDesc: string;
  waFee: string;
}

export const pricingCopy: Record<Lang, PricingCopy> = {
  ar: {
    label: "الأسعار",
    h2: "أسعار واضحة.",
    sub: "الزيارة والفحص برسوم ثابتة. أما سعر الإصلاح فنتفق عليه معك بمكالمة سريعة، قبل ما نبدأ أي شغل.",
    names: { washer: "غسالات", fridge: "ثلاجات", ac: "مكيفات" },
    kind: "زيارة وفحص",
    points: ["الفني يجيك لين باب بيتك", "نحدد العطل ونشرحه لك", "سعر الإصلاح يتأكد معك قبل أي شغل"],
    book: "احجز الفحص",
    heroCard: "الفحص {fee}",
    chip: "زيارة وفحص {fee} · وسعر الإصلاح بمكالمة سريعة",
    call: {
      h: "السعر يشغلك؟ كلّمنا.",
      p: "سعر الإصلاح يعتمد على العطل، وأفضل نحدده بمكالمة سريعة. اسأل عن أي شي، والقرار دايماً لك.",
      waMsg: "السلام عليكم، أبغى أعرف سعر الإصلاح",
    },
    page: {
      h2: "كيف تمشي الأمور.",
      sub: "ثلاث خطوات، وكل خطوة واضحة.",
      stepsH2: "كيف تمشي الأمور.",
      steps: [
        { t: "تتصل أو تحجز", d: "مكالمة أو واتساب، ونحدد لك وقت الزيارة." },
        { t: "زيارة وفحص: {fee}", d: "الفني يوصلك، يحدد العطل ويشرحه لك." },
        { t: "سعر الإصلاح، بمكالمة سريعة", d: "نقول لك السعر بوضوح قبل أي شغل، وتقرر أنت." },
      ],
      book: "احجز الفحص",
    },
    offerDesc: "زيارة وفحص",
    waFee: "رسوم الزيارة والفحص",
  },
  en: {
    label: "Prices",
    h2: "Straight prices.",
    sub: "The visit and check has a fixed fee. The repair price is settled with you on a quick call, before any work starts.",
    names: { washer: "Washers", fridge: "Fridges", ac: "ACs" },
    kind: "Visit and check",
    points: ["The technician comes to your door", "We find the fault and explain it", "Repair price confirmed with you before any work"],
    book: "Book the check",
    heroCard: "Check {fee}",
    chip: "Visit and check {fee} · repair price on a quick call",
    call: {
      h: "Worried about the price? Call us.",
      p: "The repair price depends on the fault, so it's best settled on a quick call. Ask anything. The decision is always yours.",
      waMsg: "Hello, I'd like to know the repair price",
    },
    page: {
      h2: "How it works.",
      sub: "Three steps, each one clear.",
      stepsH2: "How it works.",
      steps: [
        { t: "Call or book", d: "A call or WhatsApp, and we set a time for the visit." },
        { t: "Visit and check: {fee}", d: "The technician arrives, finds the fault and explains it." },
        { t: "Repair price, on a quick call", d: "We tell you the price clearly before any work, and you decide." },
      ],
      book: "Book the check",
    },
    offerDesc: "Visit and check",
    waFee: "Visit and check fee",
  },
};

const NOUN: Record<Appliance, Record<Lang, string>> = {
  washer: { ar: "الغسالة", en: "a washing machine" },
  fridge: { ar: "الثلاجة", en: "a fridge" },
  ac: { ar: "المكيف", en: "an AC" },
};

/** The "how much?" FAQ for one appliance page. */
export function priceFaq(a: Appliance, lang: Lang) {
  const fee = feeText(a, lang);
  return lang === "ar"
    ? {
        q: `كم سعر تصليح ${NOUN[a].ar}؟`,
        a: `الزيارة والفحص ${fee}. بعدها سعر الإصلاح يعتمد على العطل، والفني يقول لك السعر بوضوح قبل أي شغل، بدون رسوم مخفية. وتقدر تتصل وتسأل قبل ما نجيك.`,
      }
    : {
        q: `How much does it cost to repair ${NOUN[a].en}?`,
        a: `The visit and check is ${fee}. After that the repair price depends on the fault, and the technician tells you the price clearly before any work, with no hidden fees. You can also call and ask before we come.`,
      };
}

/** The "how much?" FAQ for the home page and the FAQ page. */
export function homePriceFaq(lang: Lang) {
  return lang === "ar"
    ? {
        q: "كم تكلف الزيارة والفحص؟",
        a: `الزيارة والفحص: ${feeText("washer", "ar")} للغسالات والثلاجات، و${feeText("ac", "ar")} للمكيفات. بعدها سعر الإصلاح يعتمد على العطل، ونتفق عليه معك بمكالمة سريعة قبل أي شغل.`,
      }
    : {
        q: "How much is a visit?",
        a: `A visit and check is ${feeText("washer", "en")} for washers and fridges, and ${feeText("ac", "en")} for ACs. After that the repair price depends on the fault, and we settle it with you on a quick call before any work starts.`,
      };
}

/** Note shown in the booking sheet once an appliance is picked. */
export function sheetNote(a: Appliance, lang: Lang) {
  const fee = feeText(a, lang);
  return lang === "ar"
    ? `زيارة وفحص ${fee}. وسعر الإصلاح يتأكد معك بمكالمة سريعة قبل أي شغل.`
    : `Visit and check: ${fee}. The repair price is confirmed with you on a quick call before any work.`;
}

/** "{fee}" placeholders in copy become the price for that appliance. */
export const withFee = (s: string, a: Appliance, lang: Lang) => s.replace("{fee}", feeText(a, lang));
