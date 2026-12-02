import type { Lang } from "./types";

/* Copy for the /review invitation page.
   Google's review rules: ask every customer the same way, never ask for a particular
   star rating, and never offer anything in return. Keep new wording within that. */
export const reviewInviteCopy: Record<Lang, {
  meta: { title: string; description: string };
  brand: string;
  otherLang: string;
  kicker: string;
  h1: string;
  sub: string;
  button: string;
  buttonNote: string;
  account: string;
  howH2: string;
  steps: string[];
  ideasH: string;
  ideas: string[];
  help: string;
  helpMsg: string;
  footer: string;
  thanks: { kicker: string; h1: string; body: string; wish: string; sign: string; home: string; notYet: string; reopen: string; back: string };
}> = {
  ar: {
    meta: {
      title: "شكراً لك · قيّمنا على جوجل",
      description: "شكراً لاختيارك الشاطئ للتبريد. شاركنا رأيك على جوجل في أقل من دقيقة.",
    },
    brand: "الشاطئ للتبريد",
    otherLang: "English",
    kicker: "من القلب",
    h1: "شكراً إنك اخترتنا.",
    sub: "تشرّفنا بخدمتك في بيتك. كلمتين منك على جوجل تفرق معنا كثير، وتساعد جيرانك يختارون وهم مطمنين.",
    button: "قيّمنا على جوجل",
    buttonNote: "يفتح صفحة التقييم مباشرة · أقل من دقيقة",
    account: "تحتاج بس حساب جوجل، وغالباً جوالك مسجّل فيه.",
    howH2: "ثلاث خطوات وبس.",
    steps: ["اضغط «قيّمنا على جوجل».", "اختر النجوم حسب تجربتك.", "اكتب كلمتين واضغط «نشر»."],
    ideasH: "محتار وش تكتب؟",
    ideas: ["وش الجهاز اللي صلّحناه؟", "متى وصلك الفني؟", "كيف كان تعامله وشغله؟"],
    help: "فيه شي ما ضبط؟ كلّمنا على واتساب ونهتم فيه.",
    helpMsg: "السلام عليكم، عندي ملاحظة على الشغل اللي سويتوه",
    footer: "الشاطئ للتبريد · تصليح غسالات وثلاجات ومكيفات في جدة · من أكثر من ٢٥ سنة",
    thanks: {
      kicker: "الله يعطيك العافية",
      h1: "شكراً من قلوبنا.",
      body: "إذا ضغطت «نشر»، فكلامك صار على جوجل. وقتك اللي عطيتنا إياه غالي علينا، ويفرّح كل واحد في الفريق.",
      wish: "الله يبارك لك في بيتك وأهلك. وإذا احتجتنا، إحنا قريبين منك دايم.",
      sign: "أخوانك في الشاطئ للتبريد 🧡",
      home: "الصفحة الرئيسية",
      notYet: "ما نشرت التقييم؟",
      reopen: "افتح جوجل مرة ثانية",
      back: "رجوع",
    },
  },
  en: {
    meta: {
      title: "Thank you · Review us on Google",
      description: "Thank you for choosing Al-Shati Cooling. Share your experience on Google in under a minute.",
    },
    brand: "Al-Shati Cooling",
    otherLang: "العربية",
    kicker: "From the heart",
    h1: "Thank you for choosing us.",
    sub: "It was an honour to help in your home. A few words from you on Google mean a great deal to us, and help your neighbours choose with confidence.",
    button: "Review us on Google",
    buttonNote: "Opens the review box directly · under a minute",
    account: "You only need a Google account. Your phone is most likely signed in already.",
    howH2: "Three small steps.",
    steps: ["Tap “Review us on Google”.", "Pick the stars that match your experience.", "Write a few words and tap “Post”."],
    ideasH: "Not sure what to write?",
    ideas: ["What did we repair?", "When did the technician arrive?", "How were the work and the manners?"],
    help: "Something not right? Message us on WhatsApp and we'll look after it.",
    helpMsg: "Hello, I have a note about the work you did",
    footer: "Al-Shati Cooling · Washer, fridge and AC repair in Jeddah · 25+ years",
    thanks: {
      kicker: "May you stay well",
      h1: "Thank you, truly.",
      body: "If you tapped “Post”, your words are now on Google. The time you gave us matters, and it makes everyone on the team smile.",
      wish: "Warm wishes to you and your family. Whenever you need us, we're close by.",
      sign: "With love, your friends at Al-Shati Cooling 🧡",
      home: "Visit our home page",
      notYet: "Didn't post it yet?",
      reopen: "Open Google again",
      back: "Go back",
    },
  },
};
