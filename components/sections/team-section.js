// Team not decided yet — uncomment TeamMemberCard and TEAM_MEMBERS once members are confirmed.
// import TeamMemberCard from "@/components/sections/team-member-card";

// const TEAM_MEMBERS = [
//   {
//     id: "slot-01",
//     name: "Team Member [Placeholder]",
//     role: "Role / Designation Pending",
//     bio: "Space reserved for verified contributor introduction, engineering focus, and background.",
//     skills: ["Skills Pending"],
//     photoSrc: null,
//   },
//   {
//     id: "slot-02",
//     name: "Team Member [Placeholder]",
//     role: "Role / Designation Pending",
//     bio: "Space reserved for verified contributor introduction, engineering focus, and background.",
//     skills: ["Skills Pending"],
//     photoSrc: null,
//   },
//   {
//     id: "slot-03",
//     name: "Team Member [Placeholder]",
//     role: "Role / Designation Pending",
//     bio: "Space reserved for verified contributor introduction, engineering focus, and background.",
//     skills: ["Skills Pending"],
//     photoSrc: null,
//   },
// ];

/** Team section displaying collective contributors or current team status. */
export default function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="scroll-mt-20 border-b border-outline-variant bg-surface-lowest py-section-sm lg:py-section-lg"
    >
      <div className="site-shell flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex max-w-2xl flex-col gap-gutter-xs sm:gap-gutter-sm">
          <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey uppercase">
            03 / OUR TEAM
          </span>
          <h2
            id="team-title"
            className="m-0 font-headline text-[26px] leading-[32px] font-bold tracking-[-0.4px] text-on-surface text-balance lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.5px]"
          >
            The People Behind the Collective.
          </h2>
          <p className="m-0 max-w-prose font-body text-[16px] leading-[26px] text-on-surface-variant text-pretty lg:text-[17px] lg:leading-[27px]">
            Founding members and core contributors shaping NEOSIS BUILDS.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm rounded-md border border-outline-variant bg-surface-container p-gutter-md lg:p-gutter-lg">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 shrink-0 bg-electric-lime" aria-hidden="true" />
            <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-electric-lime uppercase">
              STATUS // TEAM NOT FINALIZED YET
            </span>
          </div>
          <p className="m-0 max-w-prose font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
            The core team is not finalized yet. Verified contributor profiles, roles, and
            photographs will be published here once confirmed.
          </p>
        </div>

        {/* Team not decided yet — uncomment grid below once TEAM_MEMBERS is populated.
        <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-3 md:gap-gutter-lg">
          {TEAM_MEMBERS.map((member, index) => (
            <TeamMemberCard key={member.id} member={member} index={index} />
          ))}
        </div>
        */}
      </div>
    </section>
  );
}
