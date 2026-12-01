import Link from "next/link";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { NewsCard } from "@/components/brand/news-card";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getPress } from "@/lib/data/public";

export async function News() {
  const [lead, ...rest] = await getPress(3);
  if (!lead) return null;
  return (
    <Section tone="muted">
      <Container width="wide">
        <SectionHeader
          overline="In the press"
          title="NGA in the headlines"
          description="What Rwanda's leading publications are saying about New Generation Academy."
          aside={
            <Button asChild variant="outline" withArrow>
              <Link href="/news">All news</Link>
            </Button>
          }
        />
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <NewsCard item={lead} featured seed={0} />
          </Reveal>
          <div className="flex flex-col gap-10">
            {rest.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <NewsCard item={item} seed={i + 3} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
