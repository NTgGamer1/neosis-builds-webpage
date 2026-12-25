const JOURNEY_MILESTONES = [
  {
    period: "2026 // V1.0",
    title: "First Public Release of NEOSIS BUILDS",
    description:
      "Established the collective's brand identity, core philosophy, and public introduction under founder Nikhil Maurya.",
  },
  {
    period: "2026 // MANTHANKRITI",
    title: "Memory Decay — 2nd Place (First-Year Category)",
    description:
      "As Team Neosis led by Nikhil Maurya at Delhi Technical Campus, built a retention-tracking web app for spaced recall scheduling at ManthanKriti 2k26.",
    linkLabel: "View Live Demo",
    linkHref: "https://memory-decay-beta.vercel.app/",
  },
];

/** Our Journey section displaying verified milestones and competition experiences. */
export default function JourneySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="scroll-mt-20 border-b border-outline-variant bg-surface-lowest py-section-sm lg:py-section-lg"
    >
      <div className="site-shell grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs lg:col-span-4 lg:gap-gutter-sm">
          <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey uppercase">
            05 / OUR JOURNEY
          </span>
          <h2
            id="journey-title"
            className="m-0 font-headline text-[26px] leading-[32px] font-bold tracking-[-0.4px] text-on-surface text-balance lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.5px]"
          >
            Milestones &amp; Experiences.
          </h2>
          <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
            A verified record of hackathons, competitions, and foundational steps. Additional
            entries will be added as milestones are documented.
          </p>
        </div>

        <div className="flex flex-col border-t border-outline-variant lg:col-span-8">
          {JOURNEY_MILESTONES.map(({ period, title, description, linkLabel, linkHref }) => (
            <div
              key={period}
              className="grid grid-cols-1 items-baseline gap-1 border-b border-outline-variant py-gutter-md sm:grid-cols-12 sm:gap-gutter-md lg:py-gutter-lg"
            >
              <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime tabular-nums sm:col-span-3">
                {period}
              </span>
              <div className="flex flex-col gap-1 sm:col-span-9">
                <h3 className="m-0 font-headline text-[20px] leading-[26px] font-medium tracking-[-0.15px] text-on-surface lg:text-[22px] lg:leading-[28px] lg:tracking-[-0.2px]">
                  {title}
                </h3>
                <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
                  {description}
                </p>
                {linkHref && (
                  <a
                    href={linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex w-fit items-center gap-1 font-mono text-[13px] leading-[18px] tracking-[0.04em] text-on-surface transition-colors hover:text-electric-lime"
                  >
                    {linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
