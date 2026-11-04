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
  /** hero appliance cards: black label under the orange price, and the line under the row */
  heroKind: string;
  heroFoot: string;
  more: string;
  chip: string;
  call: { h: string; p: string; waMsg: string };
  page: { h2: string; sub: string; stepsH2: string; steps: { t: string; d: string }[]; book: string };
  offerDesc: string;
  waFee: string;
  /** the full pricing page */
  pg: {
    cardsH2: string;
    cardsSub: string;
    coversH2: string;
    covers: string[];
    whyH2: string;
    why: string[];
    stepsH2: string;
    steps: { t: string; d: string }[];
    trust: string[];
    faqH2: string;
  };
}

export const pricingCopy: Record<Lang, PricingCopy> = {
  ar: {
    label: "الأسعار",
    h2: "أسعار واضحة.",
    sub: "الزيارة والفحص الشامل برسوم ثابتة. أما سعر الإصلاح فنتفق عليه معك بمكالمة سريعة أو واتساب، قبل ما نبدأ أي شغل.",
    names: { washer: "غسالات", fridge: "ثلاجات", ac: "مكيفات" },
    kind: "زيارة وفحص شامل",
    points: ["الفني يجيك لين باب بيتك", "فحص شامل ونشرح لك العطل", "سعر الإصلاح يتأكد معك قبل أي شغل"],
    book: "احجز الفحص",
    heroKind: "زيارة وفحص شامل",
    heroFoot: "وسعر الإصلاح الأفضل نحدده معك بمكالمة سريعة أو واتساب قبل الزيارة.",
    more: "شوف كل الأسعار",
    chip: "زيارة وفحص شامل {fee} · وسعر الإصلاح بمكالمة سريعة",
    call: {
      h: "السعر يشغلك؟ كلّمنا.",
      p: "سعر الإصلاح يعتمد على العطل، وأفضل نحدده بمكالمة سريعة أو واتساب. اسأل عن أي شي، والقرار دايماً لك.",
      waMsg: "السلام عليكم، أبغى أعرف سعر الإصلاح",
    },
    page: {
      h2: "كيف تمشي الأمور.",
      sub: "ثلاث خطوات، وكل خطوة واضحة.",
      stepsH2: "كيف تمشي الأمور.",
      steps: [
        { t: "تتصل أو تحجز", d: "مكالمة أو واتساب، ونحدد لك وقت الزيارة." },
        { t: "زيارة وفحص شامل: {fee}", d: "الفني يوصلك، يفحص الجهاز ويشرح لك العطل." },
        { t: "سعر الإصلاح، بمكالمة سريعة", d: "نقول لك السعر بوضوح قبل أي شغل، وتقرر أنت." },
      ],
      book: "احجز الفحص",
    },
    offerDesc: "زيارة وفحص شامل",
    waFee: "رسوم الزيارة والفحص الشامل",
    pg: {
      cardsH2: "كم تكلف الزيارة؟",
      cardsSub: "رسوم ثابتة لكل جهاز، تعرفها قبل ما تحجز.",
      coversH2: "وش يشمل الفحص؟",
      covers: ["الفني يجيك لين باب بيتك", "فحص شامل للجهاز", "نحدد العطل ونشرحه لك بكلام بسيط", "سعر الإصلاح بوضوح قبل أي شغل"],
      whyH2: "ليش السعر بعد الفحص؟",
      why: [
        "كل عطل له سعره. غسالتين من نفس الماركة ممكن يكون عطلهم مختلف تماماً: إحداهما فلتر مسدود، والثانية لوحة إلكترونية. عشان كذا ما نرمي لك رقم من بعيد ونتمنى يطلع صح.",
        "اللي نسويه: الفني يفحص الجهاز أول، ونقول لك سعر الإصلاح بوضوح، وتقرر أنت.",
        "تبي فكرة قبل الزيارة؟ كلّمنا أو راسلنا واتساب ووصف لنا المشكلة، ونشرح لك وش المتوقع.",
      ],
      stepsH2: "كيف تمشي الأمور.",
      steps: [
        { t: "تتصل أو تحجز", d: "مكالمة أو واتساب، ونحدد لك وقت الزيارة." },
        { t: "زيارة وفحص شامل", d: "الفني يوصلك، يفحص الجهاز ويشرح لك العطل." },
        { t: "سعر الإصلاح، بمكالمة سريعة", d: "نقول لك السعر بوضوح قبل أي شغل، وتقرر أنت." },
      ],
      trust: ["ضمان على الإصلاح", "كاش، مدى أو تحويل بنكي", "خدمة ٢٤ ساعة، ٧ أيام"],
      faqH2: "أسئلة عن الأسعار.",
    },
  },
  en: {
    label: "Prices",
    h2: "Straight prices.",
    sub: "The visit and full check has a fixed fee. The repair price is settled with you on a quick call or WhatsApp, before any work starts.",
    names: { washer: "Washers", fridge: "Fridges", ac: "ACs" },
    kind: "Visit and full check",
    points: ["The technician comes to your door", "A full check, and we explain the fault", "Repair price confirmed with you before any work"],
    book: "Book the check",
    heroKind: "Visit and full check",
    heroFoot: "The repair price is best settled on a quick call or WhatsApp, before the visit.",
    more: "See all prices",
    chip: "Visit and full check {fee} · repair price on a quick call",
    call: {
      h: "Worried about the price? Call us.",
      p: "The repair price depends on the fault, so it's best settled on a quick call or WhatsApp. Ask anything. The decision is always yours.",
      waMsg: "Hello, I'd like to know the repair price",
    },
    page: {
      h2: "How it works.",
      sub: "Three steps, each one clear.",
      stepsH2: "How it works.",
      steps: [
        { t: "Call or book", d: "A call or WhatsApp, and we set a time for the visit." },
        { t: "Visit and full check: {fee}", d: "The technician arrives, checks the appliance and explains the fault." },
        { t: "Repair price, on a quick call", d: "We tell you the price clearly before any work, and you decide." },
      ],
      book: "Book the check",
    },
    offerDesc: "Visit and full check",
    waFee: "Visit and full check fee",
    pg: {
      cardsH2: "What a visit costs.",
      cardsSub: "A fixed fee per appliance, known before you book.",
      coversH2: "What the check covers.",
      covers: ["A technician at your door", "A full check of the appliance", "The fault found and explained in plain words", "The repair price told clearly before any work"],
      whyH2: "Why the repair price comes after the check.",
      why: [
        "Every fault is different. Two machines of the same brand can fail for very different reasons: one a blocked filter, the other a control board. That's why we don't throw out a number from a distance and hope it's right.",
        "What we do instead: the technician checks the appliance first, we tell you the repair price clearly, and you decide.",
        "Want an idea before the visit? Call or WhatsApp us and describe the problem, and we'll tell you what to expect.",
      ],
      stepsH2: "How it works.",
      steps: [
        { t: "Call or book", d: "A call or WhatsApp, and we set a time for the visit." },
        { t: "Visit and full check", d: "The technician arrives, checks the appliance and explains the fault." },
        { t: "Repair price, on a quick call", d: "We tell you the price clearly before any work, and you decide." },
      ],
      trust: ["A guarantee on repairs", "Cash, Mada or bank transfer", "24/7 service, every day"],
      faqH2: "Price questions.",
    },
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
        a: `الزيارة والفحص الشامل ${fee}. بعدها سعر الإصلاح يعتمد على العطل، والفني يقول لك السعر بوضوح قبل أي شغل، بدون رسوم مخفية. وتقدر تتصل وتسأل قبل ما نجيك.`,
      }
    : {
        q: `How much does it cost to repair ${NOUN[a].en}?`,
        a: `The visit and full check is ${fee}. After that the repair price depends on the fault, and the technician tells you the price clearly before any work, with no hidden fees. You can also call and ask before we come.`,
      };
}

/** The "how much?" FAQ for the home page and the FAQ page. */
export function homePriceFaq(lang: Lang) {
  return lang === "ar"
    ? {
        q: "كم تكلف الزيارة والفحص؟",
        a: `الزيارة والفحص الشامل: ${feeText("washer", "ar")} للغسالات والثلاجات، و${feeText("ac", "ar")} للمكيفات. بعدها سعر الإصلاح يعتمد على العطل، ونتفق عليه معك بمكالمة سريعة قبل أي شغل.`,
      }
    : {
        q: "How much is a visit?",
        a: `A visit and full check is ${feeText("washer", "en")} for washers and fridges, and ${feeText("ac", "en")} for ACs. After that the repair price depends on the fault, and we settle it with you on a quick call before any work starts.`,
      };
}

/** Note shown in the booking sheet once an appliance is picked. */
export function sheetNote(a: Appliance, lang: Lang) {
  const fee = feeText(a, lang);
  return lang === "ar"
    ? `زيارة وفحص شامل ${fee}. وسعر الإصلاح يتأكد معك بمكالمة سريعة قبل أي شغل.`
    : `Visit and full check: ${fee}. The repair price is confirmed with you on a quick call before any work.`;
}

/** "{fee}" placeholders in copy become the price for that appliance. */
export const withFee = (s: string, a: Appliance, lang: Lang) => s.replace("{fee}", feeText(a, lang));

/** Questions a nervous customer asks, answered plainly. Used on the pricing page. */
export function pricingFaqs(lang: Lang) {
  return lang === "ar"
    ? [
        homePriceFaq("ar"),
        { q: "الرسوم هذي لوش؟", a: "رسوم الزيارة والفحص الشامل. أما سعر الإصلاح فيعتمد على العطل، ونتفق عليه معك بوضوح قبل أي شغل." },
        { q: "أقدر أعرف سعر الإصلاح قبل ما تجون؟", a: "كلّمنا أو راسلنا واتساب ووصف لنا المشكلة، ونشرح لك وش المتوقع. السعر النهائي يتأكد بعد ما الفني يشوف الجهاز، وقبل أي شغل دايماً." },
        { q: "وإذا الإصلاح طلع أغلى مما توقعت؟", a: "قل لنا. نشرح لك وش العطل وش يحتاج الإصلاح، والقرار دايماً لك. وإذا قررت ما تكمل، تكون دفعت رسوم الزيارة والفحص بس." },
        { q: "فيه رسوم مخفية؟", a: "لا. تعرف رسوم الفحص من البداية، وسعر الإصلاح يكون واضح قبل أي شغل." },
        { q: "كيف أدفع؟", a: "كاش، مدى، أو تحويل بنكي." },
        { q: "فيه ضمان على الإصلاح؟", a: "إيه، على كل إصلاح ضمان. اسأل الفني عن تفاصيل الضمان على شغلك." },
      ]
    : [
        homePriceFaq("en"),
        { q: "What does the check fee cover?", a: "The visit and the full check. The repair price depends on the fault and is agreed with you clearly before any work." },
        { q: "Can I know the repair price before you come?", a: "Call or WhatsApp us and describe the problem, and we'll tell you what to expect. The final price is confirmed once the technician has seen the appliance, and always before any work." },
        { q: "What if the repair costs more than I expected?", a: "Tell us. We explain what's wrong and what the repair involves, and the decision is always yours. If you decide not to go ahead, you've only paid the visit and check fee." },
        { q: "Are there hidden fees?", a: "No. You know the check fee up front, and the repair price is clear before any work." },
        { q: "How can I pay?", a: "Cash, Mada or bank transfer." },
        { q: "Is the repair guaranteed?", a: "Yes, every repair comes with a guarantee. Ask the technician for the terms on your job." },
      ];
}
