export type NavLink = {
  label: string;
  href: string;
  description?: string;
  /** Opens in a new tab (e.g. the separate Coding Academy site). */
  external?: boolean;
};

export type NavColumn = {
  heading: string;
  links: NavLink[];
};

export type NavItem = {
  label: string;
  href: string;
  /** Opens in a new tab (e.g. the separate Coding Academy site). */
  external?: boolean;
  /** When present, the item opens a mega-menu instead of navigating directly. */
  columns?: NavColumn[];
  featured?: {
    label: string;
    title: string;
    description: string;
    href: string;
    image: string;
  };
};

export const mainNav: NavItem[] = [
  {
    label: "About",
    href: "/about",
    columns: [
      {
        heading: "Who we are",
        links: [
          { label: "Our Story", href: "/about/story" },
          { label: "Mission & Vision", href: "/about/mission" },
          { label: "Our Values", href: "/about/values" },
          { label: "History", href: "/about/history" },
        ],
      },
      {
        heading: "Our people & place",
        links: [
          { label: "Leadership", href: "/about/leadership" },
          { label: "Faculty", href: "/about/faculty" },
          { label: "Campus", href: "/about/campus" },
          { label: "Achievements", href: "/about/achievements" },
          { label: "Careers", href: "/about/careers" },
        ],
      },
    ],
    featured: {
      label: "Inside NGA",
      title: "A campus built for the next generation",
      description:
        "Tour the labs, studios and learning spaces shaping Rwanda's future leaders.",
      href: "/about/campus",
      image: "/images/auditorium.jpg",
    },
  },
  {
    label: "Academics",
    href: "/academics",
    columns: [
      {
        heading: "The Cambridge pathway",
        links: [
          { label: "Overview", href: "/academics" },
          { label: "Cambridge Curriculum", href: "/academics/cambridge" },
          { label: "Primary", href: "/academics/primary" },
          { label: "Lower Secondary", href: "/academics/lower-secondary" },
          { label: "Upper Secondary", href: "/academics/upper-secondary" },
        ],
      },
      {
        heading: "How we teach",
        links: [
          { label: "Departments", href: "/academics/departments" },
          { label: "Learning Philosophy", href: "/academics/philosophy" },
          { label: "Assessment", href: "/academics/assessment" },
          { label: "Academic Calendar", href: "/resources/calendar" },
          { label: "Coding Academy", href: "/codingacademy" },
        ],
      },
    ],
    featured: {
      label: "Cambridge International",
      title: "A globally recognised education",
      description:
        "From Primary to IGCSE and A-Levels — a curriculum that opens doors worldwide.",
      href: "/academics/cambridge",
      image: "/images/lab-main.jpg",
    },
  },
  {
    label: "Admissions",
    href: "/admissions",
    columns: [
      {
        heading: "Joining NGA",
        links: [
          { label: "Overview", href: "/admissions" },
          { label: "Apply Now", href: "/admissions/apply" },
          { label: "Requirements", href: "/admissions/requirements" },
          { label: "Visit Campus", href: "/admissions/visit" },
        ],
      },
      {
        heading: "Fees & support",
        links: [
          { label: "Fees", href: "/admissions/fees" },
          { label: "Scholarships", href: "/admissions/scholarships" },
          { label: "Parent Guide", href: "/admissions/parent-guide" },
          { label: "FAQs", href: "/admissions/faqs" },
        ],
      },
    ],
    featured: {
      label: "Admissions 2026",
      title: "Applications are open",
      description:
        "Begin your child's journey at NGA. Limited places across all year groups.",
      href: "/admissions/apply",
      image: "/images/news-1.jpg",
    },
  },
  {
    label: "Student Life",
    href: "/student-life",
    columns: [
      {
        heading: "Arts & athletics",
        links: [
          { label: "Sports", href: "/student-life/sports" },
          { label: "Music", href: "/student-life/music" },
          { label: "Drama", href: "/student-life/drama" },
          { label: "Clubs & Societies", href: "/student-life/clubs" },
        ],
      },
      {
        heading: "Community & wellbeing",
        links: [
          { label: "Leadership", href: "/student-life/leadership" },
          { label: "Community Service", href: "/student-life/community-service" },
          { label: "Health", href: "/student-life/health" },
          { label: "Counselling", href: "/student-life/counselling" },
          { label: "Gallery", href: "/student-life/gallery" },
        ],
      },
    ],
    featured: {
      label: "Beyond the classroom",
      title: "More than 30 clubs and teams",
      description:
        "Sport, music, drama, debate and service — where character is formed.",
      href: "/student-life/clubs",
      image: "/images/news-3.png",
    },
  },
  {
    label: "Innovation",
    href: "/innovation",
    columns: [
      {
        heading: "The Innovation Hub",
        links: [
          { label: "Overview", href: "/innovation" },
          { label: "Robotics", href: "/innovation/robotics" },
          { label: "Programming", href: "/innovation/programming" },
          { label: "Artificial Intelligence", href: "/innovation/ai" },
          { label: "Engineering", href: "/innovation/engineering" },
        ],
      },
      {
        heading: "Building & competing",
        links: [
          { label: "Electronics", href: "/innovation/electronics" },
          { label: "3D Printing", href: "/innovation/3d-printing" },
          { label: "Student Projects", href: "/innovation/projects" },
          { label: "Competitions", href: "/innovation/competitions" },
          { label: "Gallery", href: "/innovation/gallery" },
        ],
      },
    ],
    featured: {
      label: "The flame of NGA",
      title: "Robotics, AI & coding from day one",
      description:
        "A dedicated innovation programme preparing students to build the future.",
      href: "/innovation",
      image: "/images/lab-small.jpg",
    },
  },
  {
    label: "Resources",
    href: "/resources",
    columns: [
      {
        heading: "Portals",
        links: [
          { label: "Student Portal", href: "/resources/student-portal" },
          { label: "Parent Portal", href: "/resources/parent-portal" },
          { label: "Teacher Portal", href: "/resources/teacher-portal" },
        ],
      },
      {
        heading: "Documents",
        links: [
          { label: "Downloads", href: "/resources/downloads" },
          { label: "Forms", href: "/resources/forms" },
          { label: "Policies", href: "/resources/policies" },
          { label: "Calendar", href: "/resources/calendar" },
        ],
      },
    ],
    featured: {
      label: "For families",
      title: "Term dates & key documents",
      description:
        "The school calendar, forms, policies and downloads — all in one place.",
      href: "/resources",
      image: "/images/assets/asset19.jpeg",
    },
  },
  {
    label: "News",
    href: "/news",
    columns: [
      {
        heading: "Newsroom",
        links: [
          { label: "Latest News", href: "/news" },
          { label: "Blog", href: "/news/blog" },
          { label: "Press", href: "/news/press" },
        ],
      },
      {
        heading: "What's on",
        links: [
          { label: "Events", href: "/news/events" },
          { label: "Announcements", href: "/news/announcements" },
        ],
      },
    ],
    featured: {
      label: "In the national press",
      title: "Rwanda's first private coding program",
      description:
        "How the NGA Coding Academy made headlines across Rwanda.",
      href: "/news/press",
      image: "/images/blog/blog1.png",
    },
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const footerNav: NavColumn[] = [
  {
    heading: "About",
    links: [
      { label: "Our Story", href: "/about/story" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Campus", href: "/about/campus" },
      { label: "Careers", href: "/about/careers" },
    ],
  },
  {
    heading: "Academics",
    links: [
      { label: "Cambridge Curriculum", href: "/academics/cambridge" },
      { label: "Primary", href: "/academics/primary" },
      { label: "Secondary", href: "/academics/upper-secondary" },
      { label: "Coding Academy", href: "/codingacademy" },
    ],
  },
  {
    heading: "Admissions",
    links: [
      { label: "Apply", href: "/admissions/apply" },
      { label: "Fees", href: "/admissions/fees" },
      { label: "Scholarships", href: "/admissions/scholarships" },
      { label: "Visit Campus", href: "/admissions/visit" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Innovation Hub", href: "/innovation" },
      { label: "Student Life", href: "/student-life" },
      { label: "News & Events", href: "/news" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
