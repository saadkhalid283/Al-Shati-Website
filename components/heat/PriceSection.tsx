import { RATING, SITE_URL } from "@/lib/constants";
import { ar, heatCopy } from "@/lib/heat-copy";
import type { Appliance } from "@/lib/landing-copy";
import { APPLIANCE_ORDER, CHECK_FEE, CURRENCY, feeParts, feeText, pricingCopy, pricingFaqs, withFee } from "@/lib/pricing";
import { jsonLdHtml } from "@/lib/seo";
import { pageHref } from "@/lib/site-nav";
import type { Lang } from "@/lib/types";
import { BookButton } from "./BookButton";
import { CallButtons } from "./CallButtons";
import { ILLUS } from "./Illus";
import { FaqBlock, faqJsonLd } from "./parts";

/** Big price, currency small: "١٠٠ ريال" in Arabic, "SAR 100" in English. */
function Price({ appliance, lang }: { appliance: Appliance; lang: Lang }) {
  const { num, cur } = feeParts(appliance, lang);
  return (
    <div className="pr__price">
      {lang === "ar" ? (
        <>
          <b>{num}</b>
          <span>{cur}</span>
        </>
      ) : (
        <>
          <span>{cur}</span>
          <b>{num}</b>
        </>
      )}
    </div>
  );
}

/** "Not sure about the price? Call." The safety valve that keeps nervous customers in the funnel. */
function CallStrip({ lang, lead }: { lang: Lang; lead: string }) {
  const p = pricingCopy[lang];
  const c = heatCopy[lang];
  return (
    <div className="pr__call">
      <div className="pr__call-text">
        <h3>{p.call.h}</h3>
        <p>{p.call.p}</p>
      </div>
      <CallButtons call={c.hero.call} waLabel={c.hero.wa} waMsg={p.call.waMsg} lead={lead} />
    </div>
  );
}

/** The three check-fee cards. Used on the home page and the pricing page. */
export function PriceCards({ lang }: { lang: Lang }) {
  const p = pricingCopy[lang];
  return (
    <ul className="pr__grid">
      {APPLIANCE_ORDER.map((k) => {
        const Il = ILLUS[k];
        return (
          <li key={k} className={`pr__card pr__card--${k}`}>
            <Il className="pr__il" />
            <div className="pr__head">
              <h3 className="pr__name">{p.names[k]}</h3>
              <div className="pr__kind">{p.kind}</div>
              <Price appliance={k} lang={lang} />
            </div>
            <ul className="pr__pts">
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <BookButton appliance={k} className="pr__book">
              {p.book}
            </BookButton>
          </li>
        );
      })}
    </ul>
  );
}

/** Home page: the three check fees side by side. */
export function PriceSection({ lang }: { lang: Lang }) {
  const p = pricingCopy[lang];
  return (
    <section id="pricing" className="h-ice pr">
      <div className="h-label">{p.label}</div>
      <h2 className="h-h2">{p.h2}</h2>
      <p className="h-lede">{p.sub}</p>

      <PriceCards lang={lang} />
      <a href={pageHref("pricing", lang)} className="h-link pr__more">
        {p.more}
      </a>

      <CallStrip lang={lang} lead="pricing" />
    </section>
  );
}

/** Appliance pages: what happens, step by step, and what it costs to start. */
export function PriceBlock({ appliance, lang }: { appliance: Appliance; lang: Lang }) {
  const p = pricingCopy[lang];
  const isAr = lang === "ar";
  return (
    <section id="pricing" className="h-ice pr pr--page">
      <div className="h-label">{p.label}</div>
      <h2 className="h-h2">{p.page.h2}</h2>
      <p className="h-lede">{p.page.sub}</p>

      <div className="pr__panel">
        <div className="pr__head pr__head--page">
          <div className="pr__kind">{p.kind}</div>
          <Price appliance={appliance} lang={lang} />
        </div>
        <ol className="h-steps pr__steps">
          {p.page.steps.map((s, i) => (
            <li key={s.t}>
              <span className="h-steps__n">{isAr ? "١٢٣"[i] : i + 1}</span>
              <span>
                <b>{withFee(s.t, appliance, lang)}</b> {s.d}
              </span>
            </li>
          ))}
        </ol>
        <BookButton appliance={appliance} className="pr__book">
          {p.page.book}
        </BookButton>
      </div>
      <a href={pageHref("pricing", lang)} className="h-link pr__more">
        {p.more}
      </a>

      <CallStrip lang={lang} lead={`${appliance}-pricing`} />
    </section>
  );
}

/** One line under the hero buttons, linking down to the explanation. */
export function PriceChip({ appliance, lang }: { appliance: Appliance; lang: Lang }) {
  const p = pricingCopy[lang];
  const text = p.chip.replace("{fee}", feeText(appliance, lang));
  return (
    <a href="#pricing" className="pr-chip">
      {text}
    </a>
  );
}

/** Body of the /pricing page: fees, what they cover, why the repair price follows the check, steps, FAQs. */
export function PricingBody({ lang }: { lang: Lang }) {
  const p = pricingCopy[lang];
  const g = p.pg;
  const isAr = lang === "ar";
  const faqs = pricingFaqs(lang);
  const rating = isAr ? `★ ${ar(RATING)} على جوجل` : `★ ${RATING} on Google`;

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: isAr ? "تصليح غسالات وثلاجات ومكيفات في جدة" : "Washer, fridge and AC repair in Jeddah",
    url: `${SITE_URL}${pageHref("pricing", lang)}`,
    areaServed: { "@type": "City", name: "Jeddah" },
    provider: { "@id": `${SITE_URL}/#business` },
    offers: APPLIANCE_ORDER.map((k) => ({
      "@type": "Offer",
      name: `${p.names[k]}: ${p.offerDesc}`,
      price: String(CHECK_FEE[k]),
      priceCurrency: CURRENCY,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(serviceLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faqJsonLd(faqs))} />

      <section id="prices" className="h-cold pr">
        <h2 className="h-h2">{g.cardsH2}</h2>
        <p className="h-lede">{g.cardsSub}</p>
        <PriceCards lang={lang} />
      </section>

      <section className="h-ice pr">
        <h2 className="h-h2">{g.coversH2}</h2>
        <ul className="pr__pts pr__pts--big">
          {g.covers.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <ul className="pr__trust">
          {[rating, ...g.trust].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="h-cold pr pr__why">
        <h2 className="h-h2">{g.whyH2}</h2>
        {g.why.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </section>

      <section className="h-ice pr h-how">
        <h2 className="h-h2">{g.stepsH2}</h2>
        <ol className="h-steps pr__steps pr__steps--page">
          {g.steps.map((s, i) => (
            <li key={s.t}>
              <span className="h-steps__n">{isAr ? "١٢٣"[i] : i + 1}</span>
              <span>
                <b>{s.t}</b> {s.d}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="h-cold pr">
        <CallStrip lang={lang} lead="pricing-page" />
      </section>

      <FaqBlock h2={g.faqH2} items={faqs} id="price-faq" />
    </>
  );
}
