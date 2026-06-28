import { CTASection } from "@/components/brand/cta-section";
import {
  Cambridge,
  CampusLife,
  Hero,
  Innovation,
  News,
  Partners,
  Statement,
  Stats,
  Testimonials,
  Why,
} from "@/components/sections/home";

export default function HomePage() {
  return (
    <>
      {/* 1 */} <Hero />
      {/* 2 */} <Statement />
      {/* 3 */} <Stats />
      {/* 4 */} <Why />
      {/* 5 */} <Cambridge />
      {/* 6 */} <Innovation />
      {/* 7 */} <CampusLife />
      {/* 8 */} <Testimonials />
      {/* 9 */} <News />
      {/* 10 */} <Partners />
      <CTASection
        title="Find your place at New Generation Academy"
        description="Visit our campus in Rugando, meet our teachers, and see what a Christ-centred, technology-driven Cambridge education looks like up close."
      />
    </>
  );
}
