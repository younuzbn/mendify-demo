// 📖 Docs: obsidian/frontend/booking.md → "Sign in"

import type { Metadata } from "next";
import Image from "next/image";

import { IntroDone } from "@/components/common/intro-done";
import { authData } from "@/data/mocks/auth";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

import { SignIn } from "./sign-in";

export const signInMetadata: Metadata = generateMetadata({
  title: authData.meta.title,
  description: authData.meta.description,
  url: "/login",
  noIndex: true,
});

/**
 * Sign in — the hill at dusk on the left (the home's first screen, at rest)
 * with a line of reassurance, the form on paper on the right. On a phone the
 * hill becomes a short band above the form. Not indexed.
 */
export const SignInView = () => {
  const { panel } = authData;
  return (
    <>
      <IntroDone />
      <span id="top" aria-hidden className="block" />
      <main className="grid min-h-dvh bg-background pt-[var(--header-height)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <aside aria-label={panel.eyebrow} className="relative isolate min-h-56 overflow-hidden bg-hill-night text-hill-ink lg:min-h-0">
          <Image src={panel.image} alt="" fill priority sizes="(min-width: 1024px) 52vw, 100vw" className="-z-10 object-cover object-[50%_70%]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-hill-night/85 via-hill-night/25 to-hill-night/10" />
          <div className="flex h-full flex-col justify-end gap-5 p-page pb-8 lg:pb-14">
            <p className="hidden font-sans text-h2 leading-display font-semibold tracking-tight text-balance lg:block lg:max-w-[18ch]">
              {panel.quote}
            </p>
            <ul className="flex flex-wrap gap-2">
              {panel.facts.map((f) => (
                <li key={f} className="rounded-full border border-hill-ink/40 bg-hill-night/30 px-3 py-1 font-sans text-body-s backdrop-blur-[8px]">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <section aria-label={authData.title} className="flex items-start justify-center px-page py-12 lg:items-center lg:py-16">
          <div className="w-full max-w-[28rem]">
            <SignIn />
          </div>
        </section>
      </main>
    </>
  );
};
