import Image from "next/image";

/** Reusable team member profile card for the NEOSIS collective. */
export default function TeamMemberCard({ member }) {
  const initials = member.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-md border border-outline-variant bg-surface-container transition-all duration-200 hover:-translate-y-0.5 hover:border-outline">
      {member.photoSrc ? (
        <div className="flex h-56 items-center justify-center border-b border-outline-variant bg-surface-low p-2 md:h-64">
          <Image
            src={member.photoSrc}
            alt={member.photoAlt || member.name}
            width={member.photoWidth || 600}
            height={member.photoHeight || 600}
            sizes="(min-width: 768px) 360px, 100vw"
            className="h-full w-full object-contain object-center"
          />
        </div>
      ) : (
        <div className="flex h-56 items-center justify-center border-b border-outline-variant bg-surface-low md:h-64">
          <span
            aria-hidden="true"
            className="flex h-24 w-24 items-center justify-center rounded-full border border-outline bg-surface-container font-headline text-[28px] font-medium tracking-[0.08em] text-electric-lime"
          >
            {initials}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-gutter-xs p-gutter-md lg:gap-gutter-sm lg:p-gutter-lg">
        <div>
          <h3 className="m-0 font-headline text-[20px] leading-[26px] font-medium tracking-[-0.15px] text-on-surface lg:text-[22px] lg:leading-[28px] lg:tracking-[-0.2px]">
            {member.name}
          </h3>
          {member.role && <p className="m-0 font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime">{member.role}</p>}
        </div>

        {(member.education || member.organization) && (
          <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant">
            {[member.education, member.organization].filter(Boolean).join(" · ")}
          </p>
        )}

        {member.skills?.length > 0 && (
          <div className="flex flex-wrap gap-gutter-xs pt-gutter-sm">
            {member.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-sm border border-outline-variant bg-surface-high px-2 py-0.5 font-mono text-[13px] leading-[18px] tracking-[0.04em] text-on-surface-variant"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {member.socials && (
          <div className="mt-auto flex items-center gap-3 pt-gutter-sm">
            {member.socials.linkedin && <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`} className="text-muted-grey transition-colors hover:text-electric-lime">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M6.5 8.5H3V21h3.5V8.5ZM4.75 3A2.05 2.05 0 1 0 4.75 7.1 2.05 2.05 0 0 0 4.75 3ZM21 13.84C21 10.08 18.99 8.33 16.3 8.33c-2.17 0-3.14 1.2-3.68 2.04V8.5H9.12V21h3.5v-6.19c0-1.63.31-3.21 2.33-3.21 2 0 2.03 1.87 2.03 3.32V21H21v-7.16Z" /></svg>
            </a>}
            {member.socials.github && <a href={member.socials.github} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on GitHub`} className="text-muted-grey transition-colors hover:text-electric-lime">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 7.99c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.73c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>
            </a>}
          </div>
        )}
      </div>
    </article>
  );
}
