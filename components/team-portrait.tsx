import Image from "next/image";
import type { team } from "@/content/team";

export function TeamPortrait({ member, compact = false }: { member: (typeof team)[number]; compact?: boolean }) {
  return (
    <div className={`portrait portrait-${member.id}${member.photo ? "" : " portrait-placeholder"}`}>
      {member.photo ? (
        <Image
          src={member.photo}
          alt=""
          fill
          sizes={compact ? "(max-width: 570px) 106px, (max-width: 1250px) 31vw, 400px" : "(max-width: 470px) 94vw, (max-width: 720px) 33vw, (max-width: 1250px) 31vw, 400px"}
        />
      ) : <span aria-hidden="true">{member.initials}</span>}
    </div>
  );
}
