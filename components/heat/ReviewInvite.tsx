"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GOOGLE_REVIEW_URL, wa } from "@/lib/constants";
import { reviewInviteCopy } from "@/lib/review-copy";
import { pageHref } from "@/lib/site-nav";
import type { Lang } from "@/lib/types";
import { WhatsAppIcon } from "./Icons";

/* Set when the customer leaves for Google, so we can thank them when they come back. */
const FLAG = "alshati-review-opened";

const flag = {
  read: () => {
    try {
      return sessionStorage.getItem(FLAG) === "1";
    } catch {
      return false;
    }
  },
  write: (on: boolean) => {
    try {
      if (on) sessionStorage.setItem(FLAG, "1");
      else sessionStorage.removeItem(FLAG);
    } catch {
      /* private window: the in-memory state still works */
    }
  },
};

const STAR = "M12 2.6l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.1l-5.7 3 1.1-6.3L2.8 9.3l6.4-.9z";
const HEART = "M12 21s-8.5-5.3-8.5-11.6A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.8C20.5 15.7 12 21 12 21z";

/**
 * The page a customer lands on from the link we send after a job.
 * Google only accepts reviews written on Google, so this page thanks them, sends them
 * to the review box, and thanks them again when they return. It cannot know whether
 * they pressed "Post", and the wording never claims to.
 */
export function ReviewInvite({ lang }: { lang: Lang }) {
  const c = reviewInviteCopy[lang];
  const [thanks, setThanks] = useState(false);
  const opened = useRef(false);
  const headline = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const back = () => {
      if (document.visibilityState === "visible" && (opened.current || flag.read())) setThanks(true);
    };
    back(); // returned in the same tab, or reloaded
    document.addEventListener("visibilitychange", back);
    window.addEventListener("pageshow", back);
    return () => {
      document.removeEventListener("visibilitychange", back);
      window.removeEventListener("pageshow", back);
    };
  }, []);

  useEffect(() => {
    if (!thanks) return;
    window.scrollTo({ top: 0 });
    headline.current?.focus({ preventScroll: true });
  }, [thanks]);

  const leave = () => {
    opened.current = true;
    flag.write(true);
    window.gtag?.("event", "review_link_click", { page_language: lang });
  };

  const again = () => {
    opened.current = false;
    flag.write(false);
    setThanks(false);
  };

  const other = lang === "ar" ? "en" : "ar";

  return (
    <div className="h-site rvw">
      <header className="h-top">
        <a href={pageHref("home", lang)} className="h-logo">
          <Image src="/logo-mark.png" alt="" width={46} height={37} preload className="h-logo__mark" />
          <span>{c.brand}</span>
        </a>
        <a href={lang === "ar" ? "/en/review" : "/review"} hrefLang={other} lang={other} className="rvw-lang">
          {c.otherLang}
        </a>
      </header>

      <main>
        <section className="rvw-hero" aria-live="polite">
          {thanks ? (
            <div className="rvw-card rvw-card--thanks">
              <div className="rvw-hearts" aria-hidden>
                {Array.from({ length: 9 }, (_, i) => (
                  <svg key={i} viewBox="0 0 24 24" style={{ "--i": i } as React.CSSProperties}>
                    <path d={HEART} />
                  </svg>
                ))}
              </div>
              <svg viewBox="0 0 24 24" className="rvw-bigheart" aria-hidden>
                <path d={HEART} />
              </svg>
              <p className="rvw-kicker">{c.thanks.kicker}</p>
              <h1 className="rvw-h1" ref={headline} tabIndex={-1}>
                {c.thanks.h1}
              </h1>
              <p className="rvw-sub">{c.thanks.body}</p>
              <p className="rvw-sub rvw-sub--soft">{c.thanks.wish}</p>
              <p className="rvw-sign">{c.thanks.sign}</p>
              <div className="rvw-after">
                <a href={pageHref("home", lang)} className="rvw-pill">
                  {c.thanks.home}
                </a>
                <p>
                  {c.thanks.notYet}{" "}
                  <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" onClick={leave}>
                    {c.thanks.reopen}
                  </a>
                  {" · "}
                  <button type="button" onClick={again}>
                    {c.thanks.back}
                  </button>
                </p>
              </div>
            </div>
          ) : (
            <div className="rvw-card">
              <p className="rvw-kicker">{c.kicker}</p>
              <h1 className="rvw-h1">{c.h1}</h1>
              <p className="rvw-sub">{c.sub}</p>
              <div className="rvw-stars" aria-hidden>
                {Array.from({ length: 5 }, (_, i) => (
                  <svg key={i} viewBox="0 0 24 24" style={{ "--i": i } as React.CSSProperties}>
                    <path d={STAR} />
                  </svg>
                ))}
              </div>
              <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" onClick={leave} className="rvw-go">
                <b>
                  {c.button}
                  <span className="rvw-arrow" aria-hidden />
                </b>
                <small>{c.buttonNote}</small>
              </a>
              <p className="rvw-fine">{c.account}</p>
            </div>
          )}
        </section>

        {!thanks && (
          <section className="h-ice rvw-how">
            <h2 className="h-h2 h-h2--m">{c.howH2}</h2>
            <ol className="rvw-steps">
              {c.steps.map((s, i) => (
                <li key={s}>
                  <span aria-hidden>{lang === "ar" ? "١٢٣"[i] : i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
            <h3 className="rvw-h3">{c.ideasH}</h3>
            <ul className="rvw-ideas">
              {c.ideas.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a href={wa(c.helpMsg)} target="_blank" rel="noreferrer" className="rvw-help" data-no-lead>
              <WhatsAppIcon className="rvw-help__ico" />
              <span>{c.help}</span>
            </a>
          </section>
        )}
      </main>

      <footer className="h-footer rvw-foot">
        <p>{c.footer}</p>
        <p className="h-footer__small">
          <a href={pageHref("home", lang)}>alshaticooling.com</a>
        </p>
      </footer>
    </div>
  );
}
