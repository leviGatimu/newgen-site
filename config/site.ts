export const siteConfig = {
  name: "New Generation Academy",
  shortName: "NGA",
  tagline: "Transformative Education, Endless Opportunities",
  description:
    "New Generation Academy is a Cambridge international school in Rugando, Kigali — a Christ-centred, STEM-driven school and Africa's first International Olympiad in AI hub.",
  url: "https://nga.ac.rw",
  locale: "en_RW",
  location: {
    city: "Kigali",
    country: "Rwanda",
    address: "KG 642 St, Rugando, Kigali, Rwanda",
  },
  contact: {
    email: "info@nga.ac.rw",
    phone: "+250 789 552 671",
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;
