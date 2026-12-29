import Reveal from "@/components/ui/reveal";

const ABOUT_PILLARS = [
  {
    label: "THE GAP WE SAW",
    description:
      "Too many student builders learn in isolation—stuck in endless tutorials without experiencing team architecture, code reviews, or the urgency of shipping under a real deadline.",
  },
  {
    label: "HOW WE WORK",
    description:
      "We replace solo guesswork with collaborative execution: building working prototypes, entering hackathons as focused squads, and treating every failed experiment as shared engineering fuel.",
  },
  {
    label: "WHERE WE'RE HEADED",
    description:
      "Start strong on campus, grow across the Delhi NCR builder ecosystem, and evolve into an open community platform where teams, projects, and contributions receive lasting credit.",
  },
];

/** About NEOSIS section presenting collective purpose, ethos, and vision. */
export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-[84px] border-y border-outline-variant bg-surface-lowest py-section-sm lg:py-section-lg"
    >
      <div className="site-shell grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
        <Reveal className="flex flex-col gap-gutter-sm lg:col-span-5 lg:gap-gutter-md">
          <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey uppercase">
            01 / ABOUT NEOSIS
          </span>
          <h2
            id="about-title"
            className="m-0 font-headline text-[26px] leading-[32px] font-bold tracking-[-0.4px] text-on-surface text-balance lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.5px]"
          >
            Engineering Through Action, Not Passive Tutorials.
          </h2>
          <p className="m-0 max-w-prose font-body text-[16px] leading-[26px] text-on-surface-variant text-pretty lg:text-[17px] lg:leading-[27px]">
            Starting from our college campus, NEOSIS BUILDS gives developers, AI/ML enthusiasts, and
            hands-on builders a space to form real teams, test ideas under pressure, and earn
            shared credit for what they ship.
          </p>
        </Reveal>

        <div className="flex flex-col border-t border-outline-variant lg:col-span-7">
          {ABOUT_PILLARS.map(({ label, description }, index) => (
            <Reveal key={label} delay={index * 70}>
              <div className="grid grid-cols-1 items-baseline gap-1 border-b border-outline-variant py-gutter-md transition-colors duration-200 hover:border-outline sm:grid-cols-12 sm:gap-gutter-md lg:py-gutter-lg">
                <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime sm:col-span-3">
                  {label}
                </span>
                <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty sm:col-span-9">
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
