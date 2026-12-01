import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { ImagePlate } from "@/components/brand/image-plate";
import { Reveal } from "@/components/motion/reveal";
import { whyFeatures } from "@/content/home";

const whyImages = [
  { src: "/images/showcase/coding-lab-visit.jpg", label: "In the classroom" },
  { src: "/images/showcase/smart-city-model.jpg", label: "In the lab" },
  { src: "/images/assets/asset22.jpg", label: "Our community" },
];

export function Why() {
  return (
    <Section tone="default">
      <Container>
        <SectionHeader
          overline="Why New Generation Academy"
          title="A school built on three convictions"
          description="Everything we do flows from a simple belief: that rigour and imagination belong together."
        />

        <div className="mt-16 flex flex-col gap-px overflow-hidden rounded-2xl border border-border bg-border lg:gap-px">
          {whyFeatures.map((feature, i) => (
            <Reveal
              key={feature.title}
              className="grid items-center gap-8 bg-background p-8 md:grid-cols-12 md:gap-12 md:p-12"
            >
              <div className="md:col-span-1">
                <span className="font-display text-2xl font-light text-accent-strong">
                  0{i + 1}
                </span>
              </div>
              <div
                className={`md:col-span-6 ${
                  i % 2 === 1 ? "md:order-last md:col-start-7" : ""
                }`}
              >
                <h3 className="text-balance font-display text-2xl font-medium leading-snug text-foreground md:text-3xl">
                  {feature.title}
                </h3>
                <p className="mt-4 max-w-xl text-pretty text-muted-foreground">
                  {feature.description}
                </p>
              </div>
              <div className={`md:col-span-5 ${i % 2 === 1 ? "md:order-first" : ""}`}>
                <ImagePlate
                  ratio="landscape"
                  seed={i}
                  src={whyImages[i]?.src}
                  alt={whyImages[i]?.label}
                  label={whyImages[i]?.label}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
