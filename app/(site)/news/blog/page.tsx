import type { Metadata } from "next";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { SectionHeader } from "@/components/brand/section-header";
import { PageHero } from "@/components/brand/page-hero";
import { NewsCard } from "@/components/brand/news-card";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal } from "@/components/motion/reveal";
import { getBlogPosts } from "@/lib/data/public";
import { BlogGrid } from "@/components/sections/news/blog-grid";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Perspectives on learning, innovation and faith from New Generation Academy — stories from our classrooms, labs and community.",
};


export default async function BlogPage() {
  const [lead, ...grid] = await getBlogPosts();

  return (
    <>
      <PageHero
        overline="News & stories"
        title="The NGA blog"
        description="Perspectives on learning, innovation and faith — stories from our classrooms, labs and the community shaping the next generation."
        image="/images/blog/blog2.jpg"
        imageAlt="Students at New Generation Academy"
        crumbs={[
          { label: "News", href: "/news" },
          { label: "Blog", href: "/news/blog" },
        ]}
      />

      {/* Featured lead post */}
      <Section tone="default">
        <Container width="wide">
          <SectionHeader
            overline="Latest"
            title="From the school"
            description="Reflections, ideas and dispatches from across New Generation Academy."
          />

          {lead ? (
            <Reveal className="mt-12">
              <NewsCard item={lead} featured seed={0} />
            </Reveal>
          ) : (
            <p className="mt-12 text-muted-foreground">No posts published yet.</p>
          )}
        </Container>
      </Section>

      {/* Rest of the posts — editorial 3-up grid */}
      <Section tone="muted">
        <Container width="wide">
          <Reveal className="flex items-end justify-between gap-6">
            <Overline>More stories</Overline>
            <span className="overline shrink-0 text-muted-foreground">
              {grid.length} posts
            </span>
          </Reveal>

          <BlogGrid posts={grid} />
        </Container>
      </Section>

      <CTASection
        title="Stay close to the story"
        description="Want updates from the classroom, the lab and the field? Get in touch or come see New Generation Academy for yourself."
        primary={{ label: "Book a campus visit", href: "/admissions/visit" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
