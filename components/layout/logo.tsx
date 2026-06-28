import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * NGA logo. On dark backgrounds (`tone="light"`) it renders the full
 * white + gold horizontal lockup. On light backgrounds (`tone="dark"`)
 * it renders the shield mark beside the wordmark in brand ink.
 */
export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="New Generation Academy — home"
      className={cn("group inline-flex items-center", className)}
    >
      {tone === "light" ? (
        <Image
          src="/brand/nga-logo-hero.png"
          alt="New Generation Academy"
          width={498}
          height={88}
          priority
          className="h-9 w-auto object-contain sm:h-10"
        />
      ) : (
        <span className="inline-flex items-center gap-3">
          <Image
            src="/brand/logo.png"
            alt=""
            width={44}
            height={44}
            priority
            className="size-10 w-auto object-contain"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.05rem] font-medium tracking-tight text-foreground">
              New Generation
            </span>
            <span className="overline mt-0.5 text-[0.62rem] text-accent-strong">
              Academy · Kigali
            </span>
          </span>
        </span>
      )}
    </Link>
  );
}
