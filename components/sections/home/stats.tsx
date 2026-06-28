import { Section, Container } from "@/components/brand/section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { credentials } from "@/content/home";

/**
 * Credentials band — real, specific facts in an editorial "fact bar"
 * (intentionally NOT a row of animated vanity counters).
 */
export function Stats() {
  return (
    <Section tone="deep" space="md" className="grain overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.5), transparent 65%)",
        }}
      />
      <Container className="relative">
        <Reveal
          stagger
          className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4"
        >
          {credentials.map((item, i) => (
            <RevealChild
              key={item.label}
              className={`flex flex-col gap-2 py-7 sm:py-2 lg:pr-8 ${
                i !== 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""
              } ${i === 1 ? "sm:border-l sm:border-white/10 sm:pl-8" : ""} ${
                i === 3 ? "sm:border-l sm:border-white/10 sm:pl-8" : ""
              }`}
            >
              <span className="overline text-gold-400">{item.label}</span>
              <span className="font-display text-2xl font-semibold leading-tight text-white">
                {item.value}
              </span>
              <span className="text-sm text-white/55">{item.detail}</span>
            </RevealChild>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
