/* Primary production domain (no trailing slash). */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://alshaticooling.com";

export const AW_ID = "AW-18234387646";
export const GA_ID = "G-102Y7PQXV7";

export const WA_NUMBER = "966580592468";
export const PHONE_PRIMARY = "+966580592468";
/* Local format, as printed on the shop sign and van. */
export const PHONE_PRIMARY_LOCAL = "0580592468";
export const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3705.657475013879!2d39.104660599999995!3d21.7548009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c1632cb871a931%3A0x1002d7252c2bac65!2z2KfZhNi02KfYt9imINmE2YTYqtio2LHZitiv!5e0!3m2!1sen!2s!4v1780236571768!5m2!1sen!2s";
export const MAPS_URL = "https://www.google.com/maps?cid=1153484223371836005";

/* Opens the Google review box for the shop (from Business Profile, "Ask for reviews"). */
export const GOOGLE_REVIEW_URL = "https://g.page/r/CWWsKywl1wIQEBM/review";

export const INSTAGRAM_URL = "https://www.instagram.com/zohaibaliamir";
export const RATING = "4.7";
export const REVIEW_COUNT = 24;


export const wa = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
