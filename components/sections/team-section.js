import TeamMemberCard from "@/components/sections/team-member-card";
import Reveal from "@/components/ui/reveal";

const TEAM_MEMBERS = [
  {
    id: "himanshu-tarika",
    name: "Himanshu Tarika",
    role: "Core Member",
    education: "B.Tech CSE (AI & ML)",
    skills: ["Web Development", "React.js", "Next.js", "Python", "AI/ML"],
    photoSrc: "/assets/core_members/himanshu-tarika.webp",
    photoAlt: "Himanshu Tarika",
    socials: {
      linkedin: "https://www.linkedin.com/in/himanshutarika/",
      github: "https://github.com/himanshutarika",
    },
  },
  {
    id: "sonu-sharma",
    name: "Sonu Kumar Sharma",
    role: "Core Member",
    education: "BCA",
    skills: ["Web Development", "JavaScript", "React.js", "Next.js", "SQL"],
    photoSrc: "/assets/core_members/sonu-sharma.webp",
    photoAlt: "Sonu Kumar Sharma",
    socials: {
      linkedin: "https://www.linkedin.com/in/codewithsharma-ji/",
      github: "https://github.com/CodeWithSharma-Ji",
    },
  },
  {
    id: "rupanjan-das",
    name: "Rupanjan Das",
    role: "Core Member",
    socials: {
      github: "https://github.com/Dare-Rupanjan",
    },
  },
];

/** Team section displaying collective contributors or current team status. */
export default function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="scroll-mt-[84px] border-b border-outline-variant bg-surface-lowest py-section-sm lg:py-section-lg">
      <div className="site-shell flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <Reveal className="flex max-w-2xl flex-col gap-gutter-xs sm:gap-gutter-sm">
          <span className="font-mono text-[13px] leading-[18px] tracking-[0.04em] text-muted-grey uppercase">
            03 / OUR TEAM
          </span>
          <h2
            id="team-title"
            className="m-0 font-headline text-[26px] leading-[32px] font-bold tracking-[-0.4px] text-on-surface text-balance lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.5px]">
            The People Behind the Collective.
          </h2>
          <p className="m-0 max-w-prose font-body text-[16px] leading-[26px] text-on-surface-variant text-pretty lg:text-[17px] lg:leading-[27px]">
            Founding members and core contributors shaping NEOSIS BUILDS.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-3 md:gap-gutter-lg">
          {TEAM_MEMBERS.map((member, index) => (
            <Reveal key={member.id} delay={index * 80} className="h-full">
              <TeamMemberCard member={member} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
