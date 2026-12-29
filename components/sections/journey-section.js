import Reveal from "@/components/ui/reveal";

const JOURNEY_MILESTONES = [
  {
    period: "2026 // MANTHANKRITI 2K26",
    title: "Memory Decay — 2nd Place (First-Year Category)",
    description:
      "Competing as Team Neosis led by Nikhil Maurya at Delhi Technical Campus, we built and demoed a spaced-recall retention web app under competition deadlines.",
    linkLabel: "View Live Demo",
    linkHref: "https://memory-decay-beta.vercel.app/",
  },
  {
    period: "2026 // RELEASE 1",
    title: "Launching the NEOSIS BUILDS Public Identity",
    description:
      "Defined our collective philosophy—Celebrate. Compete. Learn. Together.—introduced the founding team, and opened our repository ahead of collaborative platform development.",
  },
];

/** Our Journey section displaying verified milestones and competition experiences. */
export default function JourneySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="scroll-mt-[84px] border-b border-outline-variant bg-surface-lowest py-section-sm lg:py-section-lg"
    >
      <div className="site-shell grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
        <Reveal className="flex flex-col gap-gutter-xs lg:col-span-4 lg:gap-gutter-sm">
          <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey uppercase">
            05 / OUR JOURNEY
          </span>
          <h2
            id="journey-title"
            className="m-0 font-headline text-[26px] leading-[32px] font-bold tracking-[-0.4px] text-on-surface text-balance lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.5px]"
          >
            Built in Public, Milestone by Milestone.
          </h2>
          <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
            An honest log of verified hackathons, releases, and experiments—recording every real
            step as the collective grows.
          </p>
        </Reveal>

        <div className="flex flex-col border-t border-outline-variant lg:col-span-8">
          {JOURNEY_MILESTONES.map(({ period, title, description, linkLabel, linkHref }, index) => (
            <Reveal key={period} delay={index * 80}>
              <div className="grid grid-cols-1 items-baseline gap-1 border-b border-outline-variant py-gutter-md transition-colors duration-200 hover:border-outline sm:grid-cols-12 sm:gap-gutter-md lg:py-gutter-lg">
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
                      className="group mt-1 inline-flex w-fit items-center gap-1 font-mono text-[13px] leading-[18px] tracking-[0.04em] text-on-surface transition-colors hover:text-electric-lime"
                    >
                      {linkLabel}{" "}
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
