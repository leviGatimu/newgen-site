import Image from "next/image";
import Link from "next/link";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

const facts = [
  { value: "Senior 4–6", label: "after O-Level" },
  { value: "3 strands", label: "software · embedded · robotics" },
  { value: "50 seats", label: "2026–2027 intake" },
];

/**
 * Homepage spotlight for /codingacademy. Facts are sourced — see the comment
 * at the top of app/(site)/codingacademy/page.tsx.
 */
export function CodingAcademy() {
  return (
    <Section tone="muted">
      <Container width="wide">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          {/* Photos */}
          <Reveal className="relative order-last grid grid-cols-[1.15fr_0.85fr] gap-4 lg:order-first">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.6rem] shadow-lg ring-1 ring-border">
              <Image
                src="/images/showcase/drone-team.jpg"
                alt="NGA Coding Academy students presenting their drone project"
                fill
                sizes="(max-width: 1024px) 55vw, 400px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 pt-16">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.6rem] shadow-lg ring-1 ring-border">
                <Image
                  src="/images/showcase/robot-rover.jpg"
                  alt="A student-built robot rover on the lab floor"
                  fill
                  sizes="(max-width: 1024px) 40vw, 300px"
                  className="object-cover object-bottom"
                />
              </div>
              <div className="rounded-2xl bg-navy-950 p-5 text-white shadow-lg">
                <p className="font-display text-lg font-bold leading-tight text-gold-400">
                  First in Rwanda
                </p>
                <p className="mt-1 text-xs text-white/65">
                  private school authorised to teach it
                </p>
              </div>
            </div>
          </Reveal>

          {/* Message */}
          <Reveal delay={0.08}>
            <Overline>NGA Coding Academy</Overline>
            <h2 className="mt-6 text-balance font-display text-display-md font-bold leading-[1.05] tracking-tight text-foreground">
              Once only at Rwanda Coding Academy.{" "}
              <span className="text-primary">Now at NGA.</span>
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-lead text-muted-foreground">
              Software Programming &amp; Embedded Systems is the national trade
              programme for Rwanda&rsquo;s strongest young technologists. NGA is
              the first private school authorised to teach it, and adds robotics
              and drones on top.
            </p>

            <dl className="mt-9 grid grid-cols-3 gap-4 border-y border-border-strong py-6">
              {facts.map((f) => (
                <div key={f.value}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-display text-xl font-bold text-foreground sm:text-2xl">{f.value}</dd>
                  <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{f.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="primary" size="lg" withArrow>
                <Link href="/codingacademy">Discover the academy</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/codingacademy#entry">Entry requirements</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
