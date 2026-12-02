import type { Metadata } from "next";
import { ReviewInvite } from "@/components/heat/ReviewInvite";
import { reviewInviteCopy } from "@/lib/review-copy";
import { landingMetadata } from "@/lib/seo";

const { title, description } = reviewInviteCopy.ar.meta;

/* A private invitation for past customers: reachable by link, kept out of search results. */
export const metadata: Metadata = {
  ...landingMetadata("ar", "/review", title, description, "/og-image.jpg"),
  robots: { index: false, follow: true },
};

export default function Page() {
  return <ReviewInvite lang="ar" />;
}
