import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";
import TeamCard from "@/components/team/TeamCard";
import { team } from "@/data/team";

export default function TeamPreview() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading title="The people behind StrongHold" text="Meet the directors and members you will work with." />
          <Link href="/team" className="btn btn-outline shrink-0">Meet the whole team</Link>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.slice(0, 3).map((member, index) => (
            <TeamCard key={`${member.name}-${index}`} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
