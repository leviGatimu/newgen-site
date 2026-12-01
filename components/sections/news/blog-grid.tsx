"use client";

import { useMemo, useState } from "react";
import { NewsCard } from "@/components/brand/news-card";
import type { NewsItem } from "@/content/types";
import { cn } from "@/lib/utils";

/** Blog post grid with working category filters derived from the posts. */
export function BlogGrid({ posts }: { posts: NewsItem[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts],
  );
  const [active, setActive] = useState("All");
  const shown = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2.5" role="group" aria-label="Filter posts by category">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={active === cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
              active === cat
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item, i) => (
          <NewsCard key={item.href} item={item} seed={i + 2} />
        ))}
      </div>
      {shown.length === 0 && (
        <p className="mt-12 text-muted-foreground">No posts in this category yet.</p>
      )}
    </>
  );
}
