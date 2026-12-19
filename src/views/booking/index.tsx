// 📖 Docs: obsidian/frontend/booking.md

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";

import { IntroDone } from "@/components/common/intro-done";
import { bookingData } from "@/data/mocks/booking";
import { findTherapist, therapists } from "@/data/mocks/therapists";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

import { BookingFlow } from "./flow";

/** The home's wash: pink at the top left, a breath of blue on the right, settling to surface. */
const WASH: CSSProperties = {
  background: [
    "radial-gradient(55% 45% at 0% 0%, color-mix(in srgb, var(--pink) 42%, transparent), transparent 62%)",
    "radial-gradient(40% 40% at 100% 10%, color-mix(in srgb, var(--blue) 12%, transparent), transparent 64%)",
    "linear-gradient(180deg, var(--background) 0%, var(--surface) 40%)",
  ].join(","),
};

/** One page per therapist, built at build time. */
export const bookingStaticParams = () =>
  therapists.map((t) => ({ slug: t.slug }));

export const bookingMetadata = (slug: string): Metadata => {
  const t = findTherapist(slug);
  if (!t) return {};
  return generateMetadata({
    title: bookingData.meta.title(t.name),
    description: bookingData.meta.description(t.name),
    url: t.bookHref,
    noIndex: true,
  });
};

/**
 * Book a session with one therapist — five steps beside a live ticket. Not
 * indexed (it sits behind sign-in). ⚠️ A demo flow: see `flow.tsx`.
 */
export const BookingView = ({ slug }: { slug: string }) => {
  const therapist = findTherapist(slug);
  if (!therapist) notFound();
  return (
    <>
      <IntroDone />
      <span id="top" aria-hidden className="block" />
      {/* Desktop: exactly one screen — the flow fills what the booking bar leaves. Phones scroll as usual. */}
      <main
        style={WASH}
        className="flex min-h-dvh flex-col lg:h-dvh"
      >
        <BookingFlow therapist={therapist} />
      </main>
    </>
  );
};
