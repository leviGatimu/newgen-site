export type Stat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail?: string;
};

export type Program = {
  title: string;
  stage: string;
  ages: string;
  summary: string;
  href: string;
  image?: string;
};

export type NewsItem = {
  title: string;
  category: string;
  excerpt: string;
  date: string;
  href: string;
  image?: string;
  readingTime?: string;
};

export type EventItem = {
  title: string;
  date: { day: string; month: string; year: string };
  time: string;
  location: string;
  category: string;
  href: string;
};

export type Person = {
  name: string;
  role: string;
  bio?: string;
  image?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  image?: string;
};

export type TimelineStep = {
  stage: string;
  ages: string;
  title: string;
  description: string;
};

export type Feature = {
  title: string;
  description: string;
  image?: string;
};

export type Partner = { name: string };
