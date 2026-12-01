import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { LogoMarquee } from "@/components/brand/logo-marquee";
import { getPartnerLogos } from "@/lib/data/public";

export async function Partners() {
  const partnerLogos = await getPartnerLogos();
  if (partnerLogos.length === 0) return null;
  return (
    <Section tone="muted" space="lg" className="border-y border-border">
      <Container width="wide">
        <SectionHeader
          align="center"
          overline="Trusted partnerships"
          title="Backed by Rwanda's leaders in education & technology"
          description="We work hand in hand with government ministries, global institutions and industry partners to give our students the very best."
        />
        <div className="mt-16">
          <LogoMarquee logos={partnerLogos} />
        </div>
      </Container>
    </Section>
  );
}
