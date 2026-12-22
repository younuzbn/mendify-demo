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
        <aside
          aria-label={panel.eyebrow}
          className="relative isolate min-h-56 overflow-hidden bg-hill-night text-hill-ink lg:min-h-0"
        >
          <Image
            src={panel.image}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="-z-10 object-cover object-[50%_70%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-t from-hill-night/85 via-hill-night/25 to-hill-night/10"
          />
          <div className="flex h-full flex-col justify-end gap-5 p-page pb-8 lg:pb-14">
            <p className="font-sans text-title-m leading-display font-medium tracking-tight text-balance lg:max-w-[18ch] lg:text-h2 lg:font-semibold">
              {panel.quote}
            </p>
            {/* Three quiet columns under a hairline, like the facts line of a printed page. */}
            <ul className="m-0 grid list-none grid-cols-3 border-t border-hill-ink/30 p-0">
              {panel.facts.map((f, i) => (
                <li
                  key={f.lead}
                  className={`flex min-w-0 flex-col pt-3 font-sans text-label lg:pt-4 lg:text-body-s ${
                    i > 0
                      ? "border-l border-hill-ink/20 pl-3 lg:pl-5"
                      : "pr-3 lg:pr-5"
                  }`}
                >
                  <span className="font-semibold">{f.lead}</span>
                  <span className="text-hill-ink/70">{f.rest}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <section
          aria-label={authData.title}
          className="flex items-start justify-center px-page py-12 lg:items-center lg:py-16"
        >
          <div className="w-full max-w-[28rem]">
            <SignIn />
          </div>
        </section>
      </main>
    </>
  );
};
