// ┌─────────────────────────────────────────────────────────────────────┐
// │  TEMPLATE FILE — copy this to `lib/data.ts` and fill in your details. │
// │     cp lib/data.example.ts lib/data.ts                                │
// │  `lib/data.ts` is gitignored, so your real content never gets         │
// │  committed. See the README for the full setup & deploy flow.          │
// └─────────────────────────────────────────────────────────────────────┘

// On GitHub Pages project sites the app is served from /<repo-name>, so the
// CI build sets NEXT_PUBLIC_BASE_PATH. Locally it's empty (served from /).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const site = {
  theme: "light" as "light" | "dark" | "system",

  brand: "Your Name",

  resume: { label: "Résumé", href: `${basePath}/resume.pdf` },

  clock: { timezone: "America/New_York", label: "EST" },

  masthead: {
    left: "Portfolio — Vol. 01",
    center: "Your City, Country",
    right: "Est. 2025",
  },

  nav: [
    { href: "#index", n: "01", label: "Index" },
    { href: "#work", n: "02", label: "Work" },
    { href: "#stack", n: "03", label: "Stack" },
    { href: "#record", n: "04", label: "Record" },
    { href: "#contact", n: "05", label: "Contact" },
  ],

  footer: {
    left: "© {year} Your Name",
    center: "Set in Fraunces, Hanken Grotesk & JetBrains Mono",
    right: "Your City",
  },
};

export const profile = {
  name: "Your Name",
  role: "Software Engineer",
  location: "Your City, Country",
  email: "you@example.com",
  phone: "+1 555-000-0000",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",
};

export const hero = {
  firstName: "Your",
  lastName: "Name",
  lastNameItalic: true,

  disciplineLabel: "Discipline",
  roleSub: "Your · Core · Skills",

  statementLabel: "Statement",
  statement:
    "A short one- or two-sentence statement about who you are and the kind of work you do. Keep it punchy and specific.",

  ctaPrimary: { label: "Start a conversation", href: "#contact" },
  ctaSecondary: { label: "See the work", href: "#work" },

  availability: "Currently open to new opportunities",
};

export const about = {
  id: "index",
  number: "01",
  kicker: "Index — About",
  intro:
    "Open with a paragraph about your background and what you enjoy building. This text gets a large drop-cap on its first letter, so start with a strong sentence.",
  philosophy:
    "A second paragraph about how you approach your craft — the principles or values that guide the work you ship.",
  stats: [
    { value: "10+", label: "Languages & runtimes" },
    { value: "3.8", label: "GPA / metric" },
    { value: "2025", label: "Graduation / milestone" },
  ],
};

export type Project = {
  title: string;
  org: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
  featured?: boolean;
  links?: { github?: string; demo?: string };
};

export const work = {
  id: "work",
  number: "02",
  kicker: "Work — Selected",
  title: "A short index of things I've built.",

  projects: [
    {
      title: "Project One",
      org: "Organization or Course",
      period: "2024 – 2025",
      summary:
        "A one-line summary of the project: what it does and why it matters.",
      highlights: [
        "A notable thing you designed or built on this project.",
        "Another highlight — quantify impact where you can.",
        "A third highlight describing the technical work involved.",
      ],
      tags: ["Tag", "Tag", "Tag", "Tag"],
      featured: true,
      links: { github: "https://github.com/your-username" },
    },
    {
      title: "Project Two",
      org: "Organization or Course",
      period: "2023 – 2024",
      summary:
        "A one-line summary of the project: what it does and why it matters.",
      highlights: [
        "A notable thing you designed or built on this project.",
        "Another highlight — quantify impact where you can.",
        "A third highlight describing the technical work involved.",
      ],
      tags: ["Tag", "Tag", "Tag", "Tag"],
      links: { github: "https://github.com/your-username" },
    },
    {
      title: "Project Three",
      org: "Organization or Course",
      period: "2023",
      summary:
        "A one-line summary of the project: what it does and why it matters.",
      highlights: [
        "A notable thing you designed or built on this project.",
        "Another highlight — quantify impact where you can.",
        "A third highlight describing the technical work involved.",
      ],
      tags: ["Tag", "Tag", "Tag", "Tag"],
      links: { github: "https://github.com/your-username" },
    },
  ] as Project[],
};

export type SkillGroup = { label: string; items: string[] };

export const skills = {
  id: "stack",
  number: "03",
  kicker: "Stack — Toolkit",
  title: "The instruments I work with.",
  groups: [
    {
      label: "Languages",
      items: ["Language", "Language", "Language", "Language", "Language"],
    },
    {
      label: "Backend & Data",
      items: ["Tool", "Tool", "Tool", "Tool", "Tool"],
    },
    {
      label: "Tools & Practices",
      items: ["Tool", "Tool", "Tool", "Tool", "Tool"],
    },
    {
      label: "Concepts",
      items: ["Concept", "Concept", "Concept", "Concept", "Concept"],
    },
  ] as SkillGroup[],
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
};

export const record = {
  id: "record",
  number: "04",
  kicker: "Record — Experience & Education",
  title: "The track record, kept like a ledger.",
  labels: {
    education: "Education",
    coursework: "Relevant coursework",
    gpaPrefix: "GPA",
  },
  experience: [
    {
      role: "Job Title",
      company: "Company Name",
      location: "City, Country",
      period: "2022 – Present",
      points: [
        "A responsibility or accomplishment from this role.",
        "Another bullet — start with an action verb.",
        "A third bullet describing skills demonstrated or impact made.",
      ],
    },
    {
      role: "Job Title",
      company: "Company Name",
      location: "City, Country",
      period: "2020 – 2021",
      points: [
        "A responsibility or accomplishment from this role.",
        "Another bullet — start with an action verb.",
        "A third bullet describing skills demonstrated or impact made.",
      ],
    },
  ] as Experience[],
  education: {
    school: "University Name",
    location: "City, Country",
    degree: "Your Degree — Field of Study / Specialization",
    period: "2022 – 2025",
    gpa: "0.00",
    coursework: [
      "Relevant Course",
      "Relevant Course",
      "Relevant Course",
      "Relevant Course",
      "Relevant Course",
      "Relevant Course",
    ],
  },
};

export const contact = {
  id: "contact",
  number: "05",
  kicker: "Contact — Colophon",
  titleLead: "Let's make",
  titleItalic: "something",
  titleTail: "good.",
  directLabel: "Direct line",
  phoneLabel: "By phone",
  elsewhereLabel: "Elsewhere",
  basedLabel: "Based in",
  languagesLabel: "Languages",
  socials: [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
  ],
  languages: ["English (Fluent)", "Language (Fluent)"],
};
