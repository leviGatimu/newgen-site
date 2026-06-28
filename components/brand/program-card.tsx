import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Program } from "@/content/types";

export function ProgramCard({ program }: { program: Program }) {
  return (
    <Link
      href={program.href}
      className="group relative flex flex-col justify-between gap-10 rounded-xl border border-border bg-card p-7 transition-all duration-300 hover:border-border-strong hover:shadow-md sm:p-8"
    >
      <div className="flex items-center justify-between">
        <span className="overline text-accent-strong">{program.stage}</span>
        <span className="text-sm text-muted-foreground">{program.ages}</span>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-2xl font-medium text-foreground transition-colors group-hover:text-primary">
          {program.title}
        </h3>
        <p className="text-pretty text-muted-foreground">{program.summary}</p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          Explore programme
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
