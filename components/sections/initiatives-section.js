import Reveal from "@/components/ui/reveal";

const INITIATIVE_TRACKS = [
  {
    track: "TRACK 01",
    status: "ACTIVE",
    title: "Hackathon & Competition Squads",
    description:
      "Assembling cross-functional teams to compete across campus and regional hackathons—going from rough problem statement to live demo under tight constraints.",
  },
  {
    track: "TRACK 02",
    status: "IN PROGRESS",
    title: "Applied Software & AI/ML Builds",
    description:
      "Shipping practical web applications, developer utilities, and applied AI/ML experiments grounded in real use cases rather than slide decks.",
  },
  {
    track: "TRACK 03",
    status: "NEXT UP",
    title: "The Neosis Community Platform",
    description:
      "Incrementally developing an open community hub for builder profiles, team formation, hackathon discovery, and transparent contribution recognition.",
  },
];

/** What We're Building section presenting NEOSIS BUILDS' core engineering tracks. */
export default function InitiativesSection() {
  return (
    <section
      id="our-work"
      aria-labelledby="initiatives-title"
      className="scroll-mt-[84px] border-b border-outline-variant py-section-sm lg:py-section-lg"
    >
      <div className="site-shell flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <Reveal className="grid grid-cols-1 items-end gap-gutter-md lg:grid-cols-12 lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs lg:col-span-7 lg:gap-gutter-sm">
            <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey uppercase">
              04 / WHAT WE&apos;RE BUILDING
            </span>
            <h2
              id="initiatives-title"
              className="m-0 font-headline text-[26px] leading-[32px] font-bold tracking-[-0.4px] text-on-surface text-balance lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.5px]"
            >
              Three Tracks From Curiosity to Shipped Work.
            </h2>
          </div>

          <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty lg:col-span-5">
            We keep our focus deliberate—turning student curiosity into real prototypes,
            competition squads, and an engineering platform built in the open.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-gutter-md lg:grid-cols-3 lg:gap-gutter-lg">
          {INITIATIVE_TRACKS.map(({ track, status, title, description }, index) => (
            <Reveal key={track} delay={index * 80} className="h-full">
              <article className="flex h-full flex-col gap-gutter-sm rounded-md border border-outline-variant bg-surface-container p-gutter-md transition-all duration-200 hover:-translate-y-0.5 hover:border-outline lg:gap-gutter-md lg:p-gutter-lg">
                <div className="flex items-center justify-between border-b border-outline-variant pb-2 lg:pb-3">
                  <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime">
                    {track}
                  </span>
                  <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey">
                    {status}
                  </span>
                </div>
                <h3 className="m-0 font-headline text-[20px] leading-[26px] font-medium tracking-[-0.15px] text-on-surface lg:text-[22px] lg:leading-[28px] lg:tracking-[-0.2px]">
                  {title}
                </h3>
                <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
                  {description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
