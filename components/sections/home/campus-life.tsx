import Link from "next/link";
import { Section, Container } from "@/components/brand/section";
import { SectionHeader } from "@/components/brand/section-header";
import { ImagePlate } from "@/components/brand/image-plate";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function CampusLife() {
  return (
    <Section tone="default">
      <Container width="wide">
        <SectionHeader
          overline="Life at NGA"
          title="A campus that comes alive after the bell"
          description="Sport, music, drama, debate and service shape character as much as any lesson."
          aside={
            <Button asChild variant="outline" withArrow>
              <Link href="/student-life">Explore student life</Link>
            </Button>
          }
        />

        {/* Asymmetric editorial gallery */}
        <Reveal className="mt-16 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Tall feature */}
          <div className="lg:col-span-7">
            <ImagePlate
              ratio="auto"
              seed={0}
              src="/images/nga/photo-1.jpg"
              alt="NGA early years students on a school trip"
              label="Early years"
              className="h-72 sm:h-96 lg:h-[37rem]"
            />
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-5">
            <ImagePlate
              ratio="auto"
              seed={1}
              src="/images/showcase/school-community.jpg"
              alt="NGA pupils gathered with the school community outside the school"
              label="Our community"
              className="h-56 sm:h-64 lg:h-[18rem]"
            />
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <ImagePlate
                ratio="auto"
                seed={5}
                src="/images/showcase/drone-team.jpg"
                alt="NGA students presenting their drone project"
                label="Showcase day"
                className="h-44 sm:h-52 lg:h-[18rem]"
              />
              <ImagePlate
                ratio="auto"
                seed={2}
                src="/images/lab-small.jpg"
                alt="Inside the computer lab"
                label="In the lab"
                className="h-44 sm:h-52 lg:h-[18rem]"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
