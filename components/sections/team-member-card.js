import Image from "next/image";

/** Reusable team member profile card for the NEOSIS collective. */
export default function TeamMemberCard({ member, index }) {
  const slotLabel = String(index + 1).padStart(2, "0");

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-md border border-outline-variant bg-surface-container">
      {member.photoSrc ? (
        <div className="h-44 border-b border-outline-variant bg-surface-low md:h-52">
          <Image
            src={member.photoSrc}
            alt={member.photoAlt || member.name}
            width={member.photoWidth || 600}
            height={member.photoHeight || 600}
            sizes="(min-width: 768px) 360px, 100vw"
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : (
        <div className="flex h-40 flex-col items-center justify-center gap-2 border-b border-outline-variant bg-surface-low p-gutter-md md:h-52">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-muted-grey"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="12" cy="10" r="3" />
            <path d="M7 21a5 5 0 0 1 10 0" />
          </svg>
          <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey">
            PHOTO PLACEHOLDER // {slotLabel}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-gutter-xs p-gutter-md lg:gap-gutter-sm lg:p-gutter-lg">
        <div>
          <h3 className="m-0 font-headline text-[20px] leading-[26px] font-medium tracking-[-0.15px] text-on-surface lg:text-[22px] lg:leading-[28px] lg:tracking-[-0.2px]">
            {member.name}
          </h3>
          <p className="m-0 font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime">
            {member.role}
          </p>
        </div>

        <p className="m-0 font-body text-[15px] leading-[24px] text-on-surface-variant">
          {member.bio}
        </p>

        {member.skills?.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-gutter-xs pt-gutter-sm">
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
      </div>
    </article>
  );
}
