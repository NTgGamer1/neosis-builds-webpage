import Reveal from "@/components/ui/reveal";

const CONTACT_CHANNELS = [
  {
    label: "Direct Email",
    display: "nikhilmaurya.work@icloud.com",
    href: "mailto:nikhilmaurya.work@icloud.com",
    external: false,
  },
  {
    label: "GitHub",
    display: "neosis-builds-webpage",
    href: "https://github.com/NTgGamer1/neosis-builds-webpage",
    external: true,
  },
  {
    label: "Founder LinkedIn",
    display: "in/ntggamer1",
    href: "https://linkedin.com/in/ntggamer1",
    external: true,
  },
];

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Founder", href: "#founder" },
  { label: "Team", href: "#team" },
  { label: "Our Work", href: "#our-work" },
  { label: "Journey", href: "#journey" },
  { label: "FAQ", href: "#faq" },
];

/** Contact CTA card and site footer with verified channels and navigation. */
export default function ContactFooter() {
  return (
    <footer id="contact" className="scroll-mt-[84px] bg-surface py-section-sm lg:py-section-lg">
      <div className="site-shell flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-gutter-md rounded-md border border-outline bg-surface-container p-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl lg:p-gutter-xl">
            <div className="flex flex-col gap-gutter-md lg:col-span-7">
              <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime uppercase">
                CELEBRATE. COMPETE. LEARN. TOGETHER.
              </span>
              <h2 className="m-0 font-headline text-[26px] leading-[32px] font-bold tracking-[-0.4px] text-on-surface text-balance lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.5px]">
                Curious to Build, Compete, or Collaborate?
              </h2>
              <p className="m-0 max-w-prose font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
                Whether you&apos;re a student looking for hackathon teammates, a builder exploring new
                ideas, or an organizer wanting to connect—reach out through our official channels.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm lg:col-span-5 lg:border-l lg:border-outline-variant lg:pl-gutter-xl">
              {CONTACT_CHANNELS.map(({ label, display, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-gutter-sm rounded border border-outline-variant bg-surface-low p-3 transition-all duration-150 hover:-translate-y-0.5 hover:border-electric-lime"
                >
                  <span className="font-body text-[15px] leading-[20px] font-medium text-on-surface">
                    {label}
                  </span>
                  <span className="truncate font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime">
                    {display}{" "}
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col items-start justify-between gap-gutter-md border-t border-outline-variant pt-gutter-md sm:flex-row sm:items-center lg:pt-gutter-lg">
          <div className="flex items-center gap-3">
            <img
              src="/assets/brand/neosis-symbol-light.svg"
              alt=""
              width="24"
              height="24"
              aria-hidden="true"
            />
            <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey">
              &copy; 2026 NEOSIS BUILDS. Founded by Nikhil Maurya.
            </span>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-gutter-md lg:gap-gutter-lg">
            {FOOTER_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="font-body text-[15px] leading-[24px] text-on-surface-variant transition-colors hover:text-on-surface"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
