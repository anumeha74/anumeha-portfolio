// ─── Types ───────────────────────────────────────

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
}

export interface HeroData {
  greeting: string;
  name: string;
  tagline: string;
  labels: string[];
  cta: {
    primary: { text: string; href: string };
    secondary: { text: string; href: string };
  };
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  bullets: string[];
}

export interface AboutData {
  heading: string;
  bio: string[];
  highlightPhrase: string;
  image: string;
}

export interface InterestsData {
  books: {
    heading: string;
    description: string;
    list: string[];
  };
  dogs: {
    heading: string;
    description: string;
  };
}

export interface CaseStudy {
  title: string;
  company: string;
  description: string;
  methods: string[];
  outcome: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface ContactData {
  heading: string;
  subtext: string;
  email: string;
  links: {
    label: string;
    href: string;
  }[];
}

export interface NavLink {
  label: string;
  href: string;
}

// ─── Data ────────────────────────────────────────

export const siteConfig: SiteConfig = {
  name: "Anumeha Jain",
  title: "Anumeha Jain — UX Researcher",
  description:
    "UX Researcher who turns messy user problems into clarity that teams can act on.",
  url: "https://anumehajain.com",
  ogImage: "/images/og-image.png",
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Case Studies", href: "#cases" },
  { label: "About", href: "#about" },
  { label: "Interests", href: "#interests" },
  { label: "Contact", href: "#contact" },
];

export const resumeLink =
  "https://drive.google.com/file/d/13WJxmeGMQOXnRc1fGauYAoekvG0Jac8J/view?usp=sharing";

export const hero: HeroData = {
  greeting: "Hey\u{1F44B}\u{1F3FB}, I\u2019m",
  name: "Anumeha Jain",
  tagline:
    "I turn messy user problems into clarity that teams can act on.",
  labels: ["UX Researcher", "Former Engineer", "Insight Hunter"],
  cta: {
    primary: { text: "View My Work", href: "#work" },
    secondary: { text: "Get in Touch", href: "#contact" },
  },
};

export const experience: ExperienceItem[] = [
  {
    company: "Walkover",
    role: "Product Researcher & Designer",
    duration: "Oct 2025 – Present",
    bullets: [
      "Ran a full UX audit of ViaSocket\u2019s automation platform — behavioral analytics, competitor benchmarking, and usability tests — uncovering critical friction points that blocked first-time users from completing their first flow.",
      "Designed wireframes and prototypes that simplified onboarding, reducing the steps to create an automation workflow.",
      "Launched cross-functional UX workshops across teams, embedding research-driven thinking into product decisions and surfacing usability issues collaboratively.",
    ],
  },
  {
    company: "UDot",
    role: "UX Researcher",
    duration: "12 Months",
    bullets: [
      "Led 10+ field studies at inclusive schools through contextual inquiries and ethnographic observation — findings informed 90% of early product hypotheses and directly shaped the V1 feature set.",
      "Designed and validated a modular content framework for visually impaired students, achieving a 50% lift in engagement and concept retention.",
      "Ran research alignment sessions with engineers throughout the sprint cycle, ensuring user needs stayed central to implementation decisions.",
    ],
  },
  {
    company: "ColReTech",
    role: "Associate UX Researcher",
    duration: "4 Months",
    bullets: [
      "Owned foundational research across three distinct user cohorts for a career exploration product — findings reshaped the product roadmap and prioritized two new feature areas.",
      "Planned and executed end-to-end studies (screeners, recruiting, interview guides, synthesis) across B2B and B2C product lines using usability testing and contextual inquiry.",
    ],
  },
  {
    company: "Fountane",
    role: "UI/UX Design Intern",
    duration: "5 Months",
    bullets: [
      "Redesigned the information architecture of a hotel management system, shortening key booking and check-in workflows.",
      "Shipped features including Global Search, Tape Chart View, and Room View — improved visual hierarchy and reduced navigation steps.",
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    title: "Why First-Time Users Couldn\u2019t Build Their First Automation",
    company: "Walkover",
    description:
      "ViaSocket\u2019s automation platform had strong power users but new signups were dropping off before creating their first flow. I ran a mixed-methods audit \u2014 behavioral funnel analysis to pinpoint where users stalled, competitor benchmarking to identify onboarding patterns we were missing, and moderated usability tests with 8 first-time users. The biggest surprise: users understood the concept but couldn\u2019t map their real-world task to the platform\u2019s abstraction. I redesigned the onboarding flow with guided templates and contextual prompts.",
    methods: ["Behavioral Analytics", "Usability Testing", "Competitor Benchmarking", "Wireframing & Prototyping"],
    outcome: "Simplified onboarding flow shipped \u2014 reduced steps to first automation and addressed the core abstraction gap for new users",
  },
  {
    title: "Making Self-Paced Learning Work for Visually Impaired Students",
    company: "UDot",
    description:
      "Spent months embedded in inclusive schools, observing how visually impaired students navigate self-paced learning. Through contextual inquiries and interviews, I discovered that the core issue wasn\u2019t content accessibility \u2014 it was cognitive overload from unstructured lesson flows. I designed a modular content framework that broke lessons into digestible, sequenced chunks with clear audio cues.",
    methods: ["Ethnographic Research", "Contextual Inquiry", "Usability Testing", "Framework Design"],
    outcome: "50% increase in engagement and concept retention after framework rollout",
  },
  {
    title: "Understanding How Three Different User Groups Explore Careers",
    company: "ColReTech",
    description:
      "The product team had assumptions about career exploration behavior but no research backing. I designed and led foundational studies across three distinct cohorts \u2014 each with different motivations, constraints, and mental models. The research revealed that the product was optimizing for browse behavior when users actually needed guided exploration. Findings reprioritized the roadmap around two new feature areas.",
    methods: ["User Interviews", "Cohort Analysis", "Research Synthesis"],
    outcome: "Reshaped product roadmap \u2014 two new feature areas prioritized based on research findings",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Anumeha brings rare structure and clarity to fast-moving, ambiguous environments. She stays calm under pressure, asks the right questions, and adapts quickly — I\u2019ve seen her reframe an entire research approach mid-pilot when the initial plan wasn\u2019t landing. Her meticulous documentation keeps teams aligned, and her deep commitment to user-centered design has had a real impact on our product.",
    name: "Pranav Bhaven Savla",
    role: "AI & Computational Photography Researcher",
    company: "UDot",
  },
];

export const about: AboutData = {
  heading: "Meet Your Friendly UX Researcher!",
  bio: [
    "I started my career as an engineer, but I kept gravitating toward the \u201Cwhy\u201D behind what we were building. That curiosity led me to UX research \u2014 where I could spend my days listening to real people and turning their experiences into products that actually work for them.",
    "I believe the best research happens close to users, not behind a screen. Whether it\u2019s sitting in a classroom with visually impaired students or running workshops with cross-functional teams, I\u2019m most energized when I\u2019m in the middle of real conversations that surface unexpected truths.",
    "When I\u2019m not deep in a research synthesis, you\u2019ll find me playing with patterns and dogs, or carving my own thoughts through writing.",
  ],
  highlightPhrase:
    "I chose a career that lets me do what I do best: understanding people deeply enough to build things that matter to them.",
  image: "/images/m2.jpeg",
};

export const interests: InterestsData = {
  books: {
    heading: "And oh, I am a reader too",
    description:
      "Fiction and design are the two major topics on which I like to read books.",
    list: [
      "Laws of UX",
      "Confession",
      "Twisted Love",
      "The Everyday Hero Manifesto",
      "Attitude Is Everything",
      "Sorry You're Not My Type",
      "Love Hypothesis",
      "Steal like an artist",
      "Show your work",
      "Keep Going",
      "Always",
    ],
  },
  dogs: {
    heading: "Moments That Wag My Soul",
    description: "Some furry friends who make everything better.",
  },
};

export const contact: ContactData = {
  heading: "Let\u2019s Work Together!",
  subtext: "Have a user problem that needs clarity? Let\u2019s talk.",
  email: "anumehauxr@gmail.com",
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/anumeha-jain-89a502204/",
    },
    {
      label: "Resume",
      href: "https://drive.google.com/file/d/13WJxmeGMQOXnRc1fGauYAoekvG0Jac8J/view?usp=sharing",
    },
  ],
};
