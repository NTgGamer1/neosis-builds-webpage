import Image from "next/image";
import Reveal from "@/components/ui/reveal";

const FOUNDER = {
  name: "Nikhil Maurya",
  handle: "NTgGamer1",
  role: "Founder, NEOSIS BUILDS",
  photoSrc: "/assets/core_members/nikhil-maurya.webp",
  photoAlt: "Nikhil Maurya, founder of NEOSIS BUILDS",
  photoWidth: 800,
  photoHeight: 1036,
  background:
    "B.Tech Computer Science & Engineering (AI & ML) student at Delhi Technical Campus, Noida. Full-stack developer working with React, JavaScript, and Python across web applications, automation tools, and applied AI/ML experiments.",
  motivation:
    "Started NEOSIS BUILDS within his college community to bring curious builders together—creating a shared space to form teams, compete in hackathons, and learn through real-world engineering.",
  vision:
    "Learning in public, building consistently, and growing an open collective where every contributor's work is recognized beyond individual boundaries.",
  links: [
    { label: "ntggamer1.me", href: "https://ntggamer1.me/" },
    { label: "GitHub", href: "https://github.com/NTgGamer1" },
    { label: "LinkedIn", href: "https://linkedin.com/in/ntggamer1" },
  ],
};

/** Founder section introducing Nikhil Maurya while keeping personal identity distinct from NEOSIS. */
export default function FounderSection() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-title"
      className="scroll-mt-[84px] border-b border-outline-variant py-section-sm lg:py-section-lg">
      <div className="site-shell grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
        <Reveal className="lg:col-span-4">
          <div className="overflow-hidden rounded-md border border-outline-variant bg-surface-container transition-colors duration-200 hover:border-outline">
            <div className="aspect-[4/5] border-b border-outline-variant bg-surface-low">
              <Image
                src={FOUNDER.photoSrc}
                alt={FOUNDER.photoAlt}
                width={FOUNDER.photoWidth}
                height={FOUNDER.photoHeight}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 640px, 100vw"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col gap-3 p-gutter-md">
              <div>
                <p className="m-0 font-headline text-[20px] leading-[26px] font-medium tracking-[-0.15px] text-on-surface lg:text-[22px] lg:leading-[28px] lg:tracking-[-0.2px]">
                  {FOUNDER.name}
                </p>
                <p className="m-0 font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime">
                  {FOUNDER.role}
                </p>
              </div>

              <div className="flex flex-wrap gap-gutter-sm border-t border-outline-variant pt-3">
                {FOUNDER.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm border border-outline-variant bg-surface-low px-2.5 py-1 font-mono text-[12px] leading-[16px] text-on-surface-variant transition-colors hover:border-electric-lime hover:text-on-surface">
                    {link.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90} className="flex flex-col gap-gutter-md lg:col-span-8 lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
            <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey uppercase">
              02 / FOUNDER
            </span>
            <h2
              id="founder-title"
              className="m-0 font-headline text-[26px] leading-[32px] font-bold tracking-[-0.4px] text-on-surface text-balance lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.5px]">
              Meet {FOUNDER.name}.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-gutter-md border-t border-outline-variant pt-gutter-md md:grid-cols-2 lg:gap-gutter-lg lg:pt-gutter-lg">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime">
                BACKGROUND &amp; INTERESTS
              </span>
              <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
                {FOUNDER.background}
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime">
                MOTIVATION
              </span>
              <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
                {FOUNDER.motivation}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1 rounded-md border border-outline-variant bg-surface-container p-gutter-md lg:gap-gutter-sm lg:p-gutter-lg">
            <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey uppercase">
              PERSONAL VISION
            </span>
            <p className="m-0 max-w-prose font-body text-[15px] leading-[24px] text-on-surface text-pretty lg:text-[17px] lg:leading-[27px]">
              {FOUNDER.vision}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
