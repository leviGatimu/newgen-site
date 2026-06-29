import type { Metadata } from "next";
import type { NewsItem } from "@/content/types";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { SectionHeader } from "@/components/brand/section-header";
import { PageHero } from "@/components/brand/page-hero";
import { NewsCard } from "@/components/brand/news-card";
import { CTASection } from "@/components/brand/cta-section";
import { Reveal, RevealChild } from "@/components/motion/reveal";
import { blog } from "@/content/home";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Perspectives on learning, innovation and faith from New Generation Academy — stories from our classrooms, labs and community.",
};

/** Extra posts live here so we never touch content/home.ts. */
const extraPosts: NewsItem[] = [
  {
    title: "Teaching faith and curiosity in the same breath",
    category: "Perspective",
    excerpt:
      "Why character and wonder are not at odds — and how we hold both at the centre of everyday learning.",
    date: "April 8, 2026",
    href: "/news/blog",
    image: "/images/assets/asset19.jpeg",
    readingTime: "5 min read",
  },
  {
    title: "A week in the maker lab: from sketch to prototype",
    category: "Innovation",
    excerpt:
      "Following one cohort as an idea on a whiteboard becomes something they can hold in their hands.",
    date: "March 25, 2026",
    href: "/news/blog",
    image: "/images/blog/blog1.png",
    readingTime: "4 min read",
  },
];

const categories = ["All", "Perspective", "Innovation", "Robotics"];

export default function BlogPage() {
  const [lead, ...rest] = blog;
  const grid = [...rest, ...extraPosts];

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

          {/* Category chips — visual filter, non-functional. */}
          <Reveal
            delay={0.05}
            className="mt-10 flex flex-wrap gap-2.5"
            aria-label="Filter posts by category"
          >
            {categories.map((cat, i) => (
              <span
                key={cat}
                className={
                  i === 0
                    ? "rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground"
                    : "rounded-full border border-border bg-background px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                }
              >
                {cat}
              </span>
            ))}
          </Reveal>

          <Reveal className="mt-12">
            <NewsCard item={lead} featured seed={0} />
          </Reveal>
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

          <Reveal
            stagger
            className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          >
            {grid.map((item, i) => (
              <RevealChild key={item.title}>
                <NewsCard item={item} seed={i + 2} />
              </RevealChild>
            ))}
          </Reveal>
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
