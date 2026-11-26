import TeamCard from "./TeamCard";
import { team } from "@/data/team";

export default function TeamGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((member, index) => (
          <TeamCard key={`${member.name}-${index}`} member={member} />
        ))}
      </div>
    </section>
  );
}
