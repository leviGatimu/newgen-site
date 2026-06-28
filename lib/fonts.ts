import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";

/** Display / headings — a confident, professional geometric sans. */
export const fontDisplay = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

/** Body & UI — clean modern grotesque. */
export const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

/** Mono — overlines, labels, the "innovation" voice. */
export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});
