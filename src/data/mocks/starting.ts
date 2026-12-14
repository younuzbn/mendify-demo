/**
 * Getting started — the figures under the film (`stories/figures.tsx`), and
 * the questions and care-team note just above the footer (`faq/`).
 */
const SITE = "https://www.mendify.in";

export interface TextPart {
  text: string;
  href?: string;
}

export interface StartingQuestion {
  id: string;
  question: string;
  answer: readonly TextPart[];
}

const plain = (parts: readonly TextPart[]) => parts.map((part) => part.text).join("");

export interface Figure {
  value: string;
  /** The unit after the number. `star` is drawn, so it does not depend on the font. */
  mark: string | "star";
  label: string;
}

export const startingData = {
  label: "Questions",
  title: "Everything you need to feel confident getting started",
  figures: [
    { value: "2", mark: "k+", label: "Sessions Completed" },
    { value: "50", mark: "+", label: "Licensed Therapists" },
    { value: "1", mark: "+", label: "Cities & Growing" },
    { value: "4.8", mark: "star", label: "Client Satisfaction" },
  ] as Figure[],
  questions: [
    {
      id: "confidential",
      question: "Is therapy on Mendify completely confidential?",
      answer: [
        {
          text: "Yes. Your sessions are treated with professional confidentiality. Details are not shared with employers, managers, or family without your consent. Mendify only discloses information in rare situations required by law, for example, if there is a serious risk of harm to you or someone else.",
        },
      ],
    },
    {
      id: "booking",
      question: "How do I book a session on Mendify?",
      answer: [
        { text: "Visit " },
        { text: "Find a Therapist", href: `${SITE}/find-a-therapist` },
        { text: " or use our " },
        { text: "Matchmaker", href: `${SITE}/matchmaker` },
        {
          text: " to shortlist clinicians by concern, language, and session format. Choose a therapist, pick an available slot for online or in-clinic care, and complete booking securely. You will receive email confirmation with session details and, for online sessions, your meeting link after payment.",
        },
      ],
    },
    {
      id: "format",
      question: "Can I choose between online and in-clinic sessions?",
      answer: [
        {
          text: "Yes. Many Mendify therapists offer secure video sessions across India as well as in-person appointments at our clinics. You can filter by format when browsing therapists. Our Trivandrum clinic is open now; Kochi and Calicut locations are coming soon.",
        },
      ],
    },
    {
      id: "licensed",
      question: "Are all therapists on Mendify licensed professionals?",
      answer: [
        {
          text: "Every clinician listed on Mendify goes through credential verification and profile review before appearing on the platform. Our psychologists and counsellors hold recognised qualifications such as RCI registration where applicable, and psychiatrists are licensed medical practitioners.",
        },
      ],
    },
    {
      id: "fit",
      question: "What if my therapist is not the right fit?",
      answer: [
        {
          text: "A strong therapeutic relationship matters. If your first clinician does not feel right, you can explore others on Mendify or message our care team on ",
        },
        { text: "WhatsApp", href: "https://wa.me/918129282604" },
        { text: ", we will help you find a better match without judgment." },
      ],
    },
    {
      id: "psychiatry",
      question: "What is the difference between therapy and psychiatry?",
      answer: [
        {
          text: "Therapy (counselling or psychology) focuses on emotional support, coping skills, and behaviour change through conversation-based care such as CBT or trauma-informed approaches. Psychiatry is medical care led by a psychiatrist who can assess symptoms and prescribe medication when clinically appropriate. Many people benefit from one or both.",
        },
      ],
    },
  ] as StartingQuestion[],
  unsure: {
    label: "Still unsure?",
    title: "Not sure where to begin? Our care team will help.",
    text: [
      { text: "No pressure, no commitment. Message us on " },
      { text: "WhatsApp", href: "https://wa.me/918129282604" },
      { text: " for a warm, quick conversation to point you in the right direction." },
    ] as readonly TextPart[],
    chat: { label: "Chat with Our Care Team", href: "https://wa.me/918129282604" },
    email: { label: "support@mendify.in", href: "mailto:support@mendify.in" },
    hours: "Mon–Sat, 9am–8pm IST",
    place: "Thiruvananthapuram · Online",
    facts: [
      { label: "Average reply", value: "Under 30 mins" },
      { label: "Care formats", value: "Online + In-person" },
    ],
  },
};

/** The questions as plain sentences, for the FAQ description of this page. */
export const startingFaq = startingData.questions.map(({ question, answer }) => ({
  question,
  answer: plain(answer),
}));
