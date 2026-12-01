import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Section, Container } from "@/components/brand/section";
import { Overline } from "@/components/brand/overline";
import { NewsCard } from "@/components/brand/news-card";
import { CTASection } from "@/components/brand/cta-section";
import { getBlogPost, getBlogPosts, getBlogSlugs } from "@/lib/data/public";

type Props = { params: Promise<{ slug: string }> };

/** Prerender every published post; new ones render on first request, then cache. */
export async function generateStaticParams() {
  return (await getBlogSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: post.image ? { images: [post.image] } : undefined,
  };
}

/**
 * Plain-text body → blocks. Blank lines separate paragraphs; a line starting
 * with "## " is a subheading. React escapes everything, so an editor cannot
 * inject markup.
 */
function toBlocks(body: string) {
  return body
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b) =>
      b.startsWith("## ")
        ? { kind: "h2" as const, text: b.slice(3).trim() }
        : { kind: "p" as const, text: b },
    );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const more = (await getBlogPosts(4)).filter((p) => p.href !== post.href).slice(0, 3);
  const blocks = toBlocks(post.body || post.excerpt);

  return (
    <>
      <section className="bg-navy-950 pb-14 pt-32 text-white lg:pt-36">
        <Container width="narrow">
          <Link
            href="/news/blog"
            className="inline-flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-white"
          >
            <ChevronLeft className="size-4" aria-hidden />
            The NGA blog
          </Link>
          <Overline className="mt-8 text-gold-400">{post.category}</Overline>
          <h1 className="mt-5 text-balance font-display text-display-md font-bold leading-[1.08] tracking-tight">
            {post.title}
          </h1>
          <p className="mt-6 text-pretty text-lg text-white/75">{post.excerpt}</p>
          <p className="mt-8 text-sm text-white/55">
            {[post.date, post.readingTime, post.author && `By ${post.author}`]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </Container>
      </section>

      {post.image && (
        <div className="bg-navy-950">
          <Container width="default">
            <div className="relative aspect-[16/8] translate-y-12 overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/10">
              <Image src={post.image} alt="" fill priority sizes="(max-width: 1280px) 100vw, 1200px" className="object-cover" />
            </div>
          </Container>
        </div>
      )}

      <Section tone="default" space="md" className={post.image ? "pt-28 sm:pt-32" : undefined}>
        <Container width="narrow">
          <article className="flex flex-col gap-6 text-pretty text-lg leading-relaxed text-foreground/90">
            {blocks.map((b, i) =>
              b.kind === "h2" ? (
                <h2 key={i} className="mt-6 font-display text-2xl font-bold text-foreground">
                  {b.text}
                </h2>
              ) : (
                <p key={i} className="whitespace-pre-line">
                  {b.text}
                </p>
              ),
            )}
          </article>
        </Container>
      </Section>

      {more.length > 0 && (
        <Section tone="muted" space="md">
          <Container width="wide">
            <Overline>More from the blog</Overline>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((item, i) => (
                <NewsCard key={item.href} item={item} seed={i + 2} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      <CTASection
        title="See New Generation Academy for yourself"
        description="Book a visit to meet our teachers and students, and see the learning behind the stories."
      />
    </>
  );
}
