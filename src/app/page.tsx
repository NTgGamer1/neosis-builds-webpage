import Image from "next/image";

const OFFICIAL_LINKS = [
  {
    label: "Live Public Site",
    href: "https://neosis-builds-webpage.vercel.app",
    external: true,
  },
  {
    label: "GitHub Repository",
    href: "https://github.com/NTgGamer1/neosis-builds-webpage",
    external: true,
  },
  {
    label: "Contact Email",
    href: "mailto:nikhilmaurya.work@icloud.com",
    external: false,
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-between px-6 py-12 sm:px-10 sm:py-16">
      <header className="flex items-center justify-between border-b border-border pb-6">
        <div className="flex items-center">
          <Image
            src="/assets/brand/neosis-wordmark-dark.svg"
            alt="NEOSIS BUILDS"
            width={156}
            height={28}
            priority
            className="h-7 w-auto dark:hidden"
          />
          <Image
            src="/assets/brand/neosis-wordmark-light.svg"
            alt="NEOSIS BUILDS"
            width={156}
            height={28}
            priority
            className="hidden h-7 w-auto dark:block"
          />
        </div>
        <span className="rounded-sm border border-border bg-surface-card px-2.5 py-1 font-mono text-xs tracking-wider text-accent-ink uppercase">
          Dev Preview
        </span>
      </header>

      <section aria-labelledby="coming-soon-title" className="my-auto py-16">
        <p className="font-mono text-xs tracking-[0.12em] text-accent-ink uppercase">
          Celebrate. Compete. Learn. Together.
        </p>
        <h1
          id="coming-soon-title"
          className="mt-4 font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl"
        >
          Neosis is Coming Soon.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
          The NEOSIS BUILDS community platform is actively under construction on the{" "}
          <code className="rounded border border-border bg-surface-card px-1.5 py-0.5 font-mono text-sm text-foreground">
            dev
          </code>{" "}
          branch—bringing member profiles, team formation, hackathons, and collaborative project
          workflows together.
        </p>

        <nav aria-label="Official Neosis Links" className="mt-8 flex flex-wrap gap-3">
          {OFFICIAL_LINKS.map(({ label, href, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-border bg-surface-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent-ink hover:text-accent-ink"
            >
              {label}
              <span aria-hidden="true" className="font-mono text-accent-ink">
                {external ? "↗" : "→"}
              </span>
            </a>
          ))}
        </nav>
      </section>

      <footer className="flex flex-col gap-2 border-t border-border pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>NEOSIS BUILDS · Engineering Collective</span>
        <span>Founded by Nikhil Maurya</span>
      </footer>
    </main>
  );
}
