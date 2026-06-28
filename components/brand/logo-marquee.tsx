"use client";

import Image from "next/image";

/**
 * Continuous, seamless partner-logo marquee. Each logo sits in a uniform
 * white tile so mixed source backgrounds read consistently. Pauses for
 * reduced-motion users.
 */
export function LogoMarquee({ logos }: { logos: string[] }) {
  const track = [...logos, ...logos];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div className="flex w-max animate-[marquee_60s_linear_infinite] items-center gap-6 pr-6 motion-reduce:animate-none">
        {track.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="relative flex h-28 w-52 shrink-0 items-center justify-center rounded-2xl border border-border bg-white p-6 shadow-sm"
          >
            <Image
              src={src}
              alt="NGA partner"
              fill
              sizes="176px"
              className="object-contain p-4"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
