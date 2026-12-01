import Image from "next/image";
import type { Member } from "@/data/team";

const initialsOf = (name: string) =>
  name
    .replace(/\(.*?\)/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

export default function TeamCard({ member }: { member: Member }) {
  return (
    <article data-anim className="overflow-hidden rounded-lg border border-line bg-white">
      {member.photo ? (
        <Image
          src={member.photo}
          alt={`Photo of ${member.name}`}
          width={600}
          height={600}
          className="aspect-square w-full object-cover"
        />
      ) : (
        <div className="flex aspect-square items-center justify-center bg-navy-800" aria-hidden="true">
          <span className="text-6xl font-bold text-teal-500">{initialsOf(member.name)}</span>
        </div>
      )}
      <div className="p-5">
        <h3 className="text-lg font-bold">{member.name}</h3>
        <p className="text-sm font-semibold text-teal-700">{member.role}</p>
      </div>
    </article>
  );
}
