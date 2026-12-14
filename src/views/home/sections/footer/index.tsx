// 📖 Docs: obsidian/frontend/home-blocks.md → "Footer"

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { Cta } from "@/components/ui/cta";
import { SECTION_LEAD, SECTION_TITLE } from "@/components/ui/section-header";
import { footerData } from "@/data/mocks/footer";

import { LetterForm } from "./letter-form";

/** Soft pink and blue washes on paper — the closing screen's ground. */
const WASH: CSSProperties = {
  background: [
    "radial-gradient(66% 90% at -6% 50%, color-mix(in srgb, var(--pink) 72%, transparent), transparent 60%)",
    "radial-gradient(82% 96% at 106% 70%, color-mix(in srgb, var(--blue) 20%, transparent), transparent 60%)",
    "radial-gradient(60% 55% at 96% 6%, color-mix(in srgb, var(--pink) 36%, transparent), transparent 62%)",
    "radial-gradient(88% 72% at 14% 108%, color-mix(in srgb, var(--tomato) 16%, transparent), transparent 66%)",
    "radial-gradient(58% 54% at 50% 0%, var(--background), transparent 62%)",
    "linear-gradient(172deg, var(--surface) 0%, color-mix(in srgb, var(--pink) 22%, var(--background)) 100%)",
  ].join(","),
};

/**
 * The closing ground: one wash behind the FAQ and the footer, so the two read
 * as one stretch of page with no seam between them.
 */
export const ClosingGround = ({ children }: { children: ReactNode }) => (
  <div style={WASH} className="text-foreground">
    {children}
  </div>
);


/**
 * Closing screen: a centred line and two actions on the closing wash (given by
 * `ClosingGround`, shared with the FAQ above), then the footer itself — no
 * panel, in the clinic and FAQ sections' language: a hairline, the wordmark,
 * the note field and the link columns, and the copyright under another
 * hairline. Links turn purple on hover.
 */
export const Footer = () => {
  const { cta, brand, newsletter, columns, copyright } = footerData;

  return (
    <div className="flex min-h-svh flex-col">
      <section aria-labelledby="footer-cta" className="flex flex-1 flex-col items-center justify-center px-page py-[clamp(3.25rem,10vh,7.25rem)] text-center">
        <h2 id="footer-cta" className={`${SECTION_TITLE} mx-auto`}>
          {cta.title[0]}
          <br />
          {cta.title[1]}
        </h2>
        <p className={`${SECTION_LEAD} mx-auto mt-4`}>{cta.lead}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Cta href={cta.primary.href}>{cta.primary.label}</Cta>
          <Cta href={cta.secondary.href} variant="secondary">
            {cta.secondary.label}
          </Cta>
        </div>
      </section>

      <footer className="px-page pb-8">
        <div className="border-t border-line pt-12 md:pt-14">
          <a href={brand.href} className="focus-ring inline-flex rounded-sm">
            <Image src={brand.logo} alt={brand.name} width={1464} height={397} className="h-8 w-auto" />
          </a>

          <div className="mt-10 flex flex-col gap-10 min-[56.25rem]:flex-row min-[56.25rem]:items-start min-[56.25rem]:justify-between">
            <LetterForm {...newsletter} />
            <div className="flex flex-wrap gap-x-[clamp(1.75rem,6vw,3.5rem)] gap-y-6">
              {columns.map((column) => (
                <nav key={column.title} aria-label={column.title} className="max-md:min-w-[8.125rem] max-md:flex-[1_1_42%] md:min-w-[7.5rem]">
                  <h3 className="m-0 mb-4 font-sans text-body-s font-semibold text-muted">{column.title}</h3>
                  <ul className="m-0 grid list-none gap-[0.8125rem] p-0">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="focus-ring rounded-sm font-sans text-body-s text-foreground no-underline transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-tomato">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>

          <p className="m-0 mt-12 border-t border-line pt-6 font-sans text-body-s text-muted md:mt-16">
            {copyright}
          </p>
        </div>
      </footer>
    </div>
  );
};
