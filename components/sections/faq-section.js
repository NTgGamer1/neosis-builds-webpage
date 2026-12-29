import Reveal from "@/components/ui/reveal";

const FAQ_ITEMS = [
  {
    question: "What is NEOSIS BUILDS?",
    answer:
      "NEOSIS BUILDS is a college-first engineering collective at Delhi Technical Campus. Student developers and curious builders collaborate on hackathons, practical software projects, and shared learning.",
  },
  {
    question: "What does the NEOSIS BUILDS community work on?",
    answer:
      "The collective focuses on hackathon and competition teams, applied software and AI/ML builds, and gradually developing a community platform. The public website highlights its current direction and documented milestones.",
  },
  {
    question: "Is the NEOSIS community platform open now?",
    answer:
      "No. The public identity website is live, while the complete community platform is being developed on the dev branch. Features such as member profiles, teams, and hackathon discovery are planned, not currently available on this website.",
  },
  {
    question: "How can I contact NEOSIS BUILDS?",
    answer:
      "For questions about the collective or opportunities to connect, email nikhilmaurya.work@icloud.com or use the official contact links at the bottom of this page.",
  },
];

export default function FaqSection() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-[84px] border-b border-outline-variant bg-surface py-section-sm lg:py-section-lg">
      <div className="site-shell grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
        <Reveal className="flex flex-col gap-gutter-xs lg:col-span-4 lg:gap-gutter-sm">
          <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey uppercase">
            06 / QUICK ANSWERS
          </span>
          <h2
            id="faq-title"
            className="m-0 font-headline text-[26px] leading-[32px] font-bold tracking-[-0.4px] text-on-surface text-balance lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.5px]">
            About NEOSIS BUILDS.
          </h2>
          <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
            Clear answers about the collective, its work, and what is currently
            available.
          </p>
        </Reveal>

        <div className="flex flex-col border-t border-outline-variant lg:col-span-8">
          {FAQ_ITEMS.map(({ question, answer }, index) => (
            <Reveal key={question} delay={index * 60}>
              <details className="group border-b border-outline-variant py-gutter-md lg:py-gutter-lg">
                <summary className="faq-summary flex cursor-pointer list-none items-center justify-between gap-gutter-md font-headline text-[18px] leading-[26px] font-medium text-on-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-lime lg:text-[20px]">
                  {question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-electric-lime transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mb-0 mt-gutter-sm max-w-prose font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
                  {answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}
