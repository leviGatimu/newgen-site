import type { Person } from "@/content/types";
import { ImagePlate } from "./image-plate";

export function PersonCard({ person, seed = 0 }: { person: Person; seed?: number }) {
  return (
    <figure className="group flex flex-col gap-4">
      <div className="overflow-hidden rounded-xl">
        <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
          <ImagePlate
            src={person.image}
            ratio="portrait"
            seed={seed}
            rounded={false}
            label="Faculty"
          />
        </div>
      </div>
      <figcaption>
        <h3 className="font-display text-lg font-medium text-foreground">
          {person.name}
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{person.role}</p>
        {person.bio && (
          <p className="mt-2 text-sm text-pretty text-muted-foreground">
            {person.bio}
          </p>
        )}
      </figcaption>
    </figure>
  );
}
