// 📖 Docs: obsidian/frontend/home-blocks.md → "FAQ"

import type { ReactNode } from "react";

import { Cta } from "@/components/ui/cta";
import { SECTION_EYEBROW, SECTION_TITLE } from "@/components/ui/section-header";
import { JsonLd } from "@/components/common/json-ld";
import { RevealGroup, RevealItem } from "@/components/common/reveal";
import { startingData, startingFaq, type TextPart } from "@/data/mocks/starting";
import { getFaqStructuredData } from "@/utils/seo/structured-data";

import { FaqAccordion } from "./accordion";

const Parts = ({ parts, linkClass }: { parts: readonly TextPart[]; linkClass: string }) => (
  <>
    {parts.map((part, index) =>
      part.href ? (
        <a key={index} href={part.href} className={linkClass}>
          {part.text}
        </a>
      ) : (
        part.text
      ),
    )}
  </>
);

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const MailIcon = () => (
  <Icon>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </Icon>
);
const ClockIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Icon>
);
const PinIcon = () => (
  <Icon>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </Icon>
);
const ChatIcon = () => (
  <Icon>
    <path d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.4-4.2A8 8 0 1 1 20 11.5Z" />
  </Icon>
);

/** One hairline-ruled contact row: icon and muted label on the left, the value on the right. */
const Row = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <li className="flex items-center gap-3 border-b border-line py-3.5 text-foreground">
    <span className="text-tomato">{icon}</span>
    {children}
  </li>
);

/** The way to a person when the questions are not enough — no card, ruled with hairlines. */
const CareBlock = () => {
  const { unsure } = startingData;
  const link = "focus-ring rounded-[0.125rem] font-medium text-tomato underline decoration-1 underline-offset-[0.2em]";
  return (
    <aside aria-labelledby="unsure-title" className="border-t border-line pt-8">
      <p className={SECTION_EYEBROW}>{unsure.label}</p>
      <h3 id="unsure-title" className="m-0 mt-2 font-sans text-title-m font-semibold tracking-tight text-balance">
        {unsure.title}
      </h3>
      <p className="m-0 mt-3 max-w-[30rem] font-sans text-body-s leading-relaxed text-muted">
        <Parts parts={unsure.text} linkClass={link} />
      </p>
      <Cta href={unsure.chat.href} className="mt-6">
        <ChatIcon />
        {unsure.chat.label}
      </Cta>
      <ul className="m-0 mt-8 list-none border-t border-line p-0 font-sans text-body-s">
        <Row icon={<MailIcon />}>
          <a href={unsure.email.href} className="focus-ring rounded-sm no-underline hover:text-tomato">
            {unsure.email.label}
          </a>
        </Row>
        <Row icon={<ClockIcon />}>{unsure.hours}</Row>
        <Row icon={<PinIcon />}>{unsure.place}</Row>
      </ul>
      <dl className="m-0 mt-6 grid grid-cols-2 divide-x divide-line">
        {unsure.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse gap-1 px-5 first:pl-0">
            <dt className="font-sans text-body-s text-muted">{fact.label}</dt>
            <dd className="m-0 font-sans text-body-s font-semibold tracking-tight whitespace-nowrap sm:text-body-m">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
};

/**
 * Questions — just above the footer, on the same wash (`ClosingGround`), in
 * the clinic section's language: no cards, hairlines between things. From
 * 1024: the heading and the care-team block (Still unsure? · Chat with Our
 * Care Team · email, hours, place as ruled rows · two facts split by a rule)
 * on the left (5 columns, sticky while the list scrolls); the questions on the
 * right (7) as one ruled list whose answers open and close on a spring
 * (`accordion.tsx`). FAQPage JSON-LD describes the same six answers.
 */
export const Faq = () => {
  const { label, title, questions } = startingData;
  return (
    <section id="starting" aria-labelledby="starting-title" className="px-page pt-section">
      <JsonLd data={getFaqStructuredData("/", startingFaq)} />
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-gutter">
        <RevealGroup className="flex flex-col gap-8 lg:sticky lg:top-[calc(var(--spacing-header)+var(--spacing-page))] lg:col-span-5 lg:self-start lg:pr-8">
          <div>
            <RevealItem>
              <p className={SECTION_EYEBROW}>{label}</p>
            </RevealItem>
            <RevealItem delay={80}>
              <h2 id="starting-title" className={`${SECTION_TITLE} mt-2`}>
                {title}
              </h2>
            </RevealItem>
          </div>
          <RevealItem delay={160}>
            <CareBlock />
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="lg:col-span-7">
          <RevealItem>
            <FaqAccordion questions={questions} />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
};
