import Image from "next/image";
import { cn } from "@/lib/utils";

export type Person = {
  name: string;
  role: string;
  image?: string;
  bio?: string;
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function PersonCard({
  person,
  className,
}: {
  person: Person;
  className?: string;
}) {
  return (
    <figure className={cn("group flex flex-col gap-4", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy-900 ring-1 ring-border">
        {person.image ? (
          <Image
            src={person.image}
            alt={person.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="grain absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950">
            <span
              aria-hidden
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 30%, rgba(212,175,55,0.35), transparent 55%)",
              }}
            />
            <span className="relative font-display text-5xl font-bold text-gold-400/90">
              {initials(person.name)}
            </span>
            <span className="relative mt-2 overline text-white/40">Photo soon</span>
          </div>
        )}
        {/* role chip */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-4">
          <span className="overline text-gold-400">{person.role}</span>
        </div>
      </div>
      <figcaption>
        <h3 className="font-display text-lg font-bold text-foreground">
          {person.name}
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{person.role}</p>
        {person.bio && (
          <p className="mt-2 text-sm text-pretty text-muted-foreground">{person.bio}</p>
        )}
      </figcaption>
    </figure>
  );
}
