const INITIATIVE_TRACKS = [
  {
    track: "TRACK 01",
    status: "IN PROGRESS",
    title: "Applied Prototypes & Experiments",
    description:
      "Developing practical software tools, hardware explorations, and AI/ML experiments built to solve real problems rather than sit in slides.",
  },
  {
    track: "TRACK 02",
    status: "ACTIVE",
    title: "Hackathon & Competition Teams",
    description:
      "Forming focused engineering squads to compete under tight deadlines, ship working demos, and sharpen execution under pressure.",
  },
  {
    track: "TRACK 03",
    status: "FOUNDATION",
    title: "Shared Engineering Culture",
    description:
      "Establishing open technical documentation, peer code reviews, and hands-on learning sessions as the collective matures.",
  },
];

/** What We're Building section presenting NEOSIS BUILDS' core engineering tracks. */
export default function InitiativesSection() {
  return (
    <section
      id="our-work"
      aria-labelledby="initiatives-title"
      className="scroll-mt-20 border-b border-outline-variant py-section-sm lg:py-section-lg"
    >
      <div className="site-shell flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="grid grid-cols-1 items-end gap-gutter-md lg:grid-cols-12 lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs lg:col-span-7 lg:gap-gutter-sm">
            <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey uppercase">
              04 / WHAT WE&apos;RE BUILDING
            </span>
            <h2
              id="initiatives-title"
              className="m-0 font-headline text-[26px] leading-[32px] font-bold tracking-[-0.4px] text-on-surface text-balance lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.5px]"
            >
              Focused Initiatives &amp; Engineering Direction.
            </h2>
          </div>

          <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty lg:col-span-5">
            Rather than running a public directory, NEOSIS BUILDS focuses on three core tracks that
            turn curiosity into tangible engineering outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-md lg:grid-cols-3 lg:gap-gutter-lg">
          {INITIATIVE_TRACKS.map(({ track, status, title, description }) => (
            <article
              key={track}
              className="flex h-full flex-col gap-gutter-sm rounded-md border border-outline-variant bg-surface-container p-gutter-md lg:gap-gutter-md lg:p-gutter-lg"
            >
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
          ))}
        </div>
      </div>
    </section>
  );
}
