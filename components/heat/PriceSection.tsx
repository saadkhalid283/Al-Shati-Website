import { heatCopy } from "@/lib/heat-copy";
import type { Appliance } from "@/lib/landing-copy";
import { APPLIANCE_ORDER, feeParts, feeText, pricingCopy, withFee } from "@/lib/pricing";
import type { Lang } from "@/lib/types";
import { BookButton } from "./BookButton";
import { CallButtons } from "./CallButtons";
import { ILLUS } from "./Illus";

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

/** Home page: the three check fees side by side. */
export function PriceSection({ lang }: { lang: Lang }) {
  const p = pricingCopy[lang];
  return (
    <section id="pricing" className="h-ice pr">
      <div className="h-label">{p.label}</div>
      <h2 className="h-h2">{p.h2}</h2>
      <p className="h-lede">{p.sub}</p>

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
