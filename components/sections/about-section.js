const ABOUT_PILLARS = [
  {
    label: "WHY IT STARTED",
    description:
      "Too many aspiring engineers work in silos, repeating tutorials without experiencing collaborative problem-solving, peer review, or competitive shipping. NEOSIS exists to replace passive learning with hands-on creation.",
  },
  {
    label: "WHAT MAKES IT MEANINGFUL",
    description:
      "Every initiative centers on practical execution—building working prototypes, entering hackathons together, sharing hard-won technical lessons, and holding each other to high engineering standards.",
  },
  {
    label: "LONG-TERM VISION",
    description:
      "To grow into a credible, independent engineering collective known for shipping meaningful open experiments, strong competition teams, and a culture where builders sharpen each other.",
  },
];

/** About NEOSIS section presenting collective purpose, ethos, and vision. */
export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-20 border-y border-outline-variant bg-surface-lowest py-section-sm lg:py-section-lg"
    >
      <div className="site-shell grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm lg:col-span-5 lg:gap-gutter-md">
          <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey uppercase">
            01 / ABOUT NEOSIS
          </span>
          <h2
            id="about-title"
            className="m-0 font-headline text-[26px] leading-[32px] font-bold tracking-[-0.4px] text-on-surface text-balance lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.5px]"
          >
            Built Around Real Engineering, Not Noise.
          </h2>
          <p className="m-0 max-w-prose font-body text-[16px] leading-[26px] text-on-surface-variant text-pretty lg:text-[17px] lg:leading-[27px]">
            NEOSIS BUILDS was started to close the gap between isolated learning and real-world
            engineering—giving ambitious builders a shared space to test ideas under real
            constraints.
          </p>
        </div>

        <div className="flex flex-col border-t border-outline-variant lg:col-span-7">
          {ABOUT_PILLARS.map(({ label, description }) => (
            <div
              key={label}
              className="grid grid-cols-1 items-baseline gap-1 border-b border-outline-variant py-gutter-md sm:grid-cols-12 sm:gap-gutter-md lg:py-gutter-lg"
            >
              <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime sm:col-span-3">
                {label}
              </span>
              <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty sm:col-span-9">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
