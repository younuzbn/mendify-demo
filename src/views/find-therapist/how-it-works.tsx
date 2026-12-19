// 📖 Docs: obsidian/frontend/find-therapist.md → "How it works"

import { RevealGroup, RevealItem, RevealRule } from "@/components/common/reveal";
import { SECTION_EYEBROW, SECTION_TITLE } from "@/components/ui/section-header";
import { findTherapistData } from "@/data/mocks/find-therapist";

const STAGGER = 90;

/** Three numbered steps from choosing to meeting, each under a drawn rule. */
export const HowItWorks = () => {
  const { how } = findTherapistData;
  return (
    <section aria-labelledby="how-title" className="bg-background px-page py-section">
      <RevealGroup>
        <RevealItem>
          <p className={SECTION_EYEBROW}>{how.eyebrow}</p>
          <h2 id="how-title" className={`${SECTION_TITLE} mt-2`}>
            {how.title}
          </h2>
        </RevealItem>
      </RevealGroup>
      <RevealGroup as="ol" className="mt-stack grid list-none gap-gutter p-0 md:grid-cols-3">
        {how.steps.map((step, i) => (
          <li key={step.title} className="min-w-0">
            <RevealRule delay={i * STAGGER} />
            <RevealItem delay={i * STAGGER + 120} className="pt-6">
              <p aria-hidden className="m-0 font-sans text-h2 font-semibold text-tomato">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="m-0 mt-4 font-sans text-title-m font-semibold">{step.title}</h3>
              <p className="m-0 mt-2 max-w-[24rem] font-sans text-body-m text-muted">{step.body}</p>
            </RevealItem>
          </li>
        ))}
      </RevealGroup>
    </section>
  );
};
