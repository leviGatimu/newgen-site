import {
  Bot,
  Cpu,
  Globe,
  Sparkles,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import type { NewsItem } from "@/content/types";

export type Highlight = {
  icon: LucideIcon;
  tag: string;
  title: string;
  description: string;
};

/** Documented milestones & recognition — facts only, no invented figures. */
export const highlights: Highlight[] = [
  {
    icon: Globe,
    tag: "Nov 2024",
    title: "Africa's first International Olympiad in AI (IOAI) hub",
    description:
      "NGA hosted a delegation from UNESCO, Bulgaria and Rwanda's Ministry of ICT & Innovation — and was recognised as the continent's first official IOAI hub.",
  },
  {
    icon: Bot,
    tag: "Robotics 4 Youth",
    title: "Ambassador for the Government of Rwanda's Robotics 4 Youth",
    description:
      "In partnership with the Ministry of ICT & Innovation and GIZ, NGA is building a robotic maker laboratory and championing the national robotics programme for young people.",
  },
  {
    icon: Cpu,
    tag: "Accreditation",
    title: "Rwanda's first accredited private coding academy",
    description:
      "The first school in the country officially accredited to teach software programming and embedded systems as a trade.",
  },
  {
    icon: Sparkles,
    tag: "Feb 2026",
    title: "Launched Rwanda's first private-school coding program",
    description:
      "Specialised, high-intensity training for high-achieving secondary students — helping bridge Africa's growing digital skills gap.",
  },
  {
    icon: Trophy,
    tag: "Competitions",
    title: "Active in national & international robotics and AI competitions",
    description:
      "Our students design, build and compete on national and international stages — putting Rwandan talent in front of a global audience.",
  },
];

/** Real, externally published coverage. */
export const pressItems: NewsItem[] = [
  {
    title:
      "Rwanda's first private coding academy opens applications for students",
    category: "The New Times",
    excerpt:
      "Coverage of NGA opening applications as the country's first accredited private coding academy.",
    date: "Oct 6, 2025",
    href: "https://www.newtimes.co.rw/article/30266/news/featured/rwandas-first-private-coding-academy-opens-applications-for-students",
    image: "/images/assets/asset8.jpeg",
    readingTime: "The New Times",
  },
  {
    title:
      "New Generation Academy launches Rwanda's first private coding program",
    category: "Top Africa News",
    excerpt:
      "How NGA's new coding program is preparing high-achieving secondary students for the digital economy.",
    date: "Feb 27, 2026",
    href: "https://www.topafricanews.com/2026/02/27/new-generation-academy-launches-rwandas-first-private-coding-program/",
    image: "/images/news-3.png",
    readingTime: "Top Africa News",
  },
  {
    title:
      "Kigali's New Generation Academy leads AI education, gears up for global competition",
    category: "The New Times",
    excerpt:
      "A look at NGA's role hosting an international AI delegation and leading AI education in Rwanda.",
    date: "Nov 20, 2024",
    href: "https://www.newtimes.co.rw/article/21974/news/featured/kigalis-new-generation-academy-leads-ai-education-gears-up-for-global-competition",
    image: "/images/blog/blog1.png",
    readingTime: "The New Times",
  },
];
