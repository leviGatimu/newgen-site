import type {
  EventItem,
  Feature,
  NewsItem,
  Partner,
  Person,
  Program,
  Testimonial,
  TimelineStep,
} from "./types";

export const credentials = [
  {
    label: "Curriculum",
    value: "Cambridge International",
    detail: "From Nursery through Secondary",
  },
  {
    label: "Foundation",
    value: "Christ-centred values",
    detail: "Nurturing character and service",
  },
  {
    label: "Focus",
    value: "STEM, AI & Robotics",
    detail: "Technology in every classroom",
  },
  {
    label: "Recognised by",
    value: "UNESCO & the Govt. of Rwanda",
    detail: "Africa's first IOAI hub",
  },
];

export const whyFeatures: Feature[] = [
  {
    title: "A Cambridge education, delivered with care",
    description:
      "We follow the Cambridge Pathway from Nursery through Secondary — rigorous, internationally benchmarked, and taught by specialists who know each student by name.",
  },
  {
    title: "Innovation is not an elective — it's our character",
    description:
      "Robotics, programming, AI and engineering run through the school. Every student learns to design, build and ship real projects from their first year.",
  },
  {
    title: "Grounded in Kigali, connected to the world",
    description:
      "Our students grow up proudly Rwandan and globally fluent — competing internationally, serving locally, and leading wherever they go.",
  },
];

export const journey: TimelineStep[] = [
  {
    stage: "Early Years",
    ages: "Ages 3–5",
    title: "Curiosity, carefully nurtured",
    description:
      "Play-based learning builds confidence, language and a love of discovery in a warm, structured environment.",
  },
  {
    stage: "Primary",
    ages: "Ages 6–11",
    title: "Strong foundations",
    description:
      "The Cambridge Primary programme establishes literacy, numeracy and inquiry — alongside the first taste of coding and making.",
  },
  {
    stage: "Lower Secondary",
    ages: "Ages 11–14",
    title: "Breadth and depth",
    description:
      "Students explore a full academic curriculum while specialising in the Innovation Hub through robotics and engineering.",
  },
  {
    stage: "Upper Secondary",
    ages: "Ages 14–16",
    title: "IGCSE excellence",
    description:
      "A focused IGCSE programme sharpens academic mastery and prepares students for the world's leading universities.",
  },
  {
    stage: "Advanced",
    ages: "Ages 16–18",
    title: "Launching leaders",
    description:
      "A-Levels, capstone innovation projects and university guidance set graduates on the path to global impact.",
  },
];

export const facilities: Feature[] = [
  { title: "Innovation & Robotics Hub", description: "A 200m² lab with 3D printers, electronics benches and a competition robotics arena." },
  { title: "Science Laboratories", description: "Three specialist labs for biology, chemistry and physics, equipped to Cambridge standards." },
  { title: "Library & Resource Centre", description: "A quiet, light-filled space with a growing collection and dedicated study zones." },
  { title: "Performing Arts Studio", description: "Music practice rooms, a drama studio and a 300-seat auditorium." },
  { title: "Sports Complex", description: "Full-size pitch, multi-court hall and athletics track for a thriving sports programme." },
  { title: "Maker Studio", description: "Woodwork, design and prototyping space where ideas become objects." },
];

export const projects: Feature[] = [
  { title: "Aqua-Sense", description: "A low-cost water-quality sensor built by Year 10 students, now piloted in two local schools." },
  { title: "Kigali Rover", description: "An autonomous rover that maps terrain — our entry to the national robotics championship." },
  { title: "Lingua", description: "A Kinyarwanda–English learning app designed and coded by the senior programming club." },
];

export const competitions: Feature[] = [
  { title: "National Robotics Championship", description: "Back-to-back finalists, with two category wins in 2025." },
  { title: "Pan-African Coding Cup", description: "Top-10 finish among 140 teams across the continent." },
  { title: "Cambridge Science Olympiad", description: "Three students awarded distinction in the regional rounds." },
];

export const programs: Program[] = [
  { title: "Cambridge Primary", stage: "Primary", ages: "Ages 6–11", summary: "Foundational literacy, numeracy and inquiry with early exposure to making and code.", href: "/academics/primary" },
  { title: "Lower Secondary", stage: "Secondary", ages: "Ages 11–14", summary: "A broad academic curriculum paired with the Innovation Hub specialisation.", href: "/academics/lower-secondary" },
  { title: "Upper Secondary (IGCSE)", stage: "Secondary", ages: "Ages 14–16", summary: "Internationally recognised IGCSE qualifications across the sciences, humanities and arts.", href: "/academics/upper-secondary" },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "NGA gave our daughter both confidence and competence. She codes, she debates, she leads — and she still comes home excited about what she learned.",
    name: "Diane Uwase",
    role: "Parent, Year 9",
  },
  {
    quote:
      "The Innovation Hub changed how I see myself. I arrived liking computers; I'm leaving knowing I can build things that matter.",
    name: "Kevin Mugisha",
    role: "Graduate, Class of 2025",
  },
  {
    quote:
      "What sets NGA apart is the warmth behind the rigour. Teachers hold high standards and high care in the same hand.",
    name: "Sarah Niyonsaba",
    role: "Parent, Year 6",
  },
];

export const leadership: Person[] = [
  { name: "Dr. Emmanuel Habimana", role: "Head of School" },
  { name: "Grace Mukamana", role: "Deputy Head, Academics" },
  { name: "Patrick Nshuti", role: "Director of Innovation" },
  { name: "Aline Kayitesi", role: "Head of Student Life" },
];

export const news: NewsItem[] = [
  {
    title: "New Generation Academy launches Rwanda's first private coding program",
    category: "Coding Academy",
    excerpt:
      "NGA opens what it calls Rwanda's first private-school coding program — specialised training in software programming and embedded systems for high-achieving secondary students.",
    date: "February 27, 2026",
    href: "https://www.topafricanews.com/2026/02/27/new-generation-academy-launches-rwandas-first-private-coding-program/",
    image: "/images/blog/blog1.png",
    readingTime: "Top Africa News",
  },
  {
    title: "Rwanda's first private coding academy opens applications for students",
    category: "Admissions",
    excerpt:
      "NGA becomes the first in the country officially accredited to teach software programming and embedded systems as a trade — and is now accepting applications.",
    date: "October 6, 2025",
    href: "https://www.newtimes.co.rw/article/30266/news/featured/rwandas-first-private-coding-academy-opens-applications-for-students",
    image: "/images/blog/blog4.jpg",
    readingTime: "The New Times",
  },
  {
    title: "Kigali's New Generation Academy leads AI education, gears up for global competition",
    category: "Artificial Intelligence",
    excerpt:
      "NGA hosted a delegation from UNESCO, Bulgaria and Rwanda's Ministry of ICT — demonstrating its leadership in AI education and preparation for international competition.",
    date: "November 20, 2024",
    href: "https://www.newtimes.co.rw/article/21974/news/featured/kigalis-new-generation-academy-leads-ai-education-gears-up-for-global-competition",
    image: "/images/blog/blog2.jpg",
    readingTime: "The New Times",
  },
];

export const blog: NewsItem[] = [
  {
    title: "Why we teach coding alongside reading and writing",
    category: "Perspective",
    excerpt: "A note from our team on what digital literacy means for the next generation of Rwandan learners.",
    date: "June 3, 2026",
    href: "/news/blog",
    image: "/images/blog/blog2.jpg",
    readingTime: "6 min read",
  },
  {
    title: "Inside the robotics lab: building robots that think",
    category: "Innovation",
    excerpt: "How our students go from first principles to a working, programmable robot in a single term.",
    date: "May 20, 2026",
    href: "/news/blog",
    image: "/images/blog/blog1.png",
    readingTime: "5 min read",
  },
  {
    title: "From the maker lab to the competition floor",
    category: "Robotics",
    excerpt: "What it takes to prepare a student team for national and international robotics competitions.",
    date: "May 6, 2026",
    href: "/news/blog",
    image: "/images/blog/blog4.jpg",
    readingTime: "4 min read",
  },
  {
    title: "Drones, sensors and the future of learning",
    category: "Innovation",
    excerpt: "Why hands-on work with real hardware changes how young people see what they're capable of.",
    date: "April 22, 2026",
    href: "/news/blog",
    image: "/images/blog/blog3.jpg",
    readingTime: "5 min read",
  },
];

export const events: EventItem[] = [
  { title: "Open Day — Meet the School", date: { day: "12", month: "JUL", year: "2026" }, time: "09:00 – 12:00", location: "Main Campus, Kigali", category: "Admissions", href: "/admissions/visit" },
  { title: "Innovation Showcase Evening", date: { day: "19", month: "JUL", year: "2026" }, time: "17:00 – 19:30", location: "Innovation Hub", category: "Innovation", href: "/news/events" },
  { title: "Parent–Teacher Conference", date: { day: "02", month: "AUG", year: "2026" }, time: "14:00 – 18:00", location: "Senior Block", category: "Community", href: "/news/events" },
];

export const partners: Partner[] = [
  { name: "Cambridge International" },
  { name: "British Council" },
  { name: "Rwanda Education Board" },
  { name: "Ministry of Education" },
  { name: "Ministry of ICT & Innovation" },
  { name: "Rwanda Coding Academy" },
  { name: "GIZ" },
  { name: "UNESCO" },
];

/** Real partner logos (mixed backgrounds — rendered in uniform tiles). */
export const partnerLogos: string[] = [
  "/images/partners/partner1.png",
  "/images/partners/partner2.png",
  "/images/partners/partner3.png",
  "/images/partners/partner4.png",
  "/images/partners/partner5.jpg",
  "/images/partners/partner6.png",
  "/images/partners/partner7.png",
  "/images/partners/partner8.png",
  "/images/partners/partner9.png",
  "/images/partners/partner11.jpg",
  "/images/partners/partner13.png",
  "/images/partners/partner14.png",
  "/images/partners/partner15.png",
  "/images/partners/partner110.jpg",
];
