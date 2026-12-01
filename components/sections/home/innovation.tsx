import Link from "next/link";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { ImagePlate } from "@/components/brand/image-plate";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

const gallery = [
  { src: "/images/nga/event-robotics.png", label: "In the innovation lab", span: "lg:col-span-2 lg:row-span-2" },
  { src: "/images/showcase/drone-flight.jpg", label: "Drone demo", span: "" },
  { src: "/images/showcase/3d-printing-team.jpg", label: "3D printing", span: "" },
  { src: "/images/assets/asset8.jpeg", label: "Showcasing projects", span: "lg:col-span-2" },
];

const highlights = [
  { title: "Africa's first IOAI hub", body: "Hosting the International Olympiad in AI with UNESCO & the Ministry of ICT." },
  { title: "Robotics 4 Youth ambassador", body: "Championing the Government of Rwanda's national robotics programme." },
  { title: "On-campus maker lab", body: "A robotic maker laboratory built with the Ministry of ICT & GIZ." },
];

export function Innovation() {
  return (
    <Section tone="deep" className="grain overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-64 w-full opacity-50"
        style={{
          background:
            "radial-gradient(60% 100% at 15% 0%, rgba(232,118,27,0.28), transparent 70%)",
        }}
      />
      <Container className="relative">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Overline className="text-gold-400">The Innovation Hub</Overline>
            <h2 className="mt-6 text-balance font-display text-display-md font-bold leading-[1.04] tracking-tight text-white">
              Rwanda&rsquo;s young innovators are made here
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col justify-end gap-6 lg:col-span-5">
            <p className="text-pretty text-white/70">
              Technology isn&rsquo;t an after-school club at NGA — it runs through
              the whole school. From Nursery upward, students learn to imagine,
              code and build, supported by national and global partners.
            </p>
            <Button asChild variant="accent" withArrow className="self-start">
              <Link href="/innovation">Explore the Innovation Hub</Link>
            </Button>
          </Reveal>
        </div>

        {/* Project gallery — varied real moments */}
        <Reveal className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:grid-rows-2">
          {gallery.map((g) => (
            <div key={g.src} className={g.span}>
              <ImagePlate
                ratio="auto"
                src={g.src}
                alt={g.label}
                label={g.label}
                rounded
                className="h-44 ring-1 ring-white/10 sm:h-56 lg:h-full lg:min-h-[14rem]"
              />
            </div>
          ))}
        </Reveal>

        {/* Highlights — editorial, not boxed cards */}
        <Reveal className="mt-14 grid gap-y-10 border-t border-white/12 pt-10 md:grid-cols-3 md:gap-x-12">
          {highlights.map((h, i) => (
            <div
              key={h.title}
              className={i !== 0 ? "md:border-l md:border-white/12 md:pl-12" : ""}
            >
              <span className="font-display text-4xl font-bold text-gold-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-white">
                {h.title}
              </h3>
              <p className="mt-2 text-sm text-pretty text-white/60">{h.body}</p>
            </div>
          ))}
        </Reveal>

        <p className="mt-12 text-sm text-white/40">
          In partnership with the Ministry of ICT &amp; Innovation · GIZ ·
          UNESCO · Rwanda Coding Academy
        </p>
      </Container>
    </Section>
  );
}
