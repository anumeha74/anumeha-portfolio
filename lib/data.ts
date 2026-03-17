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
    "Rooted in curiosity, driven by clarity, a UX Researcher on an ever-curious quest!",
  url: "https://anumehajain.com",
  ogImage: "/images/og-image.png",
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "#work" },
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
    "Rooted in curiosity, driven by clarity, a UX Researcher on an ever-curious quest!",
  labels: [],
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
      "Conducted a comprehensive UX audit of ViaSocket — an automation platform — utilizing behavioral data analysis, competitor analysis, and usability testing to identify critical friction points in the flow-creation experience for first-time users.",
      "Translated research insights into actionable design solutions by creating wireframes and prototypes that streamlined onboarding and simplified complex automation workflows.",
      "Contributed to building and refining the design system to ensure consistency and scalability across the product.",
      "Initiated and led cross-functional UX workshops across teams, covering research methodologies, design principles, and inspiration frameworks — enabling team-wide product thinking and collaborative identification of usability improvements.",
    ],
  },
  {
    company: "UDot",
    role: "UX Researcher",
    duration: "12 Months",
    bullets: [
      "Led 10+ field studies at inclusive schools using contextual inquiries, interviews, and ethnographic research, informing 90% of early product hypotheses.",
      "Designed and validated a modular content framework for visually impaired students, resulting in a 50% increase in engagement and retention.",
      "Led 10+ research alignment sessions with engineers to translate user needs into actionable features.",
    ],
  },
  {
    company: "ColReTech",
    role: "Associate UX Researcher",
    duration: "4 Months",
    bullets: [
      "Led foundational research across three cohorts, generating insights that shaped product direction and design iterations.",
      "Conducted end-to-end research across B2B and B2C products using usability testing, contextual inquiry, and user interviews, synthesizing insights into actionable recommendations.",
      "Collaborated with product designers to translate insights into design solutions that enhanced product strategy.",
    ],
  },
  {
    company: "Fountane",
    role: "UI/UX Design Intern",
    duration: "5 Months",
    bullets: [
      "Redesigned the hotel management system\u2019s information architecture, making key workflows faster and more intuitive.",
      "Designed features like Global Search, Tape Chart View, Folio Design, and Room View, improving visual hierarchy and navigation.",
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    title: "Improving First-Time User Experience for ViaSocket",
    company: "Walkover",
    description:
      "Conducted an end-to-end UX audit of ViaSocket's flow-creation experience using behavioral data analysis, competitor benchmarking, and usability testing. Synthesized findings into actionable insights and designed wireframes and prototypes to eliminate onboarding friction for new users.",
    methods: ["UX Audit", "Usability Testing", "Competitor Analysis", "Behavioral Data Analysis", "Wireframing & Prototyping", "Insight Synthesis"],
    outcome: "Streamlined first-time user onboarding and improved flow-creation experience through research-driven design solutions",
  },
  {
    title: "Redesigning Accessible Learning",
    company: "UDot",
    description:
      "Conducted field studies at inclusive schools to understand how visually impaired students engage with self-paced learning, then designed a modular content framework to simplify their experience.",
    methods: ["Field Studies", "Contextual Inquiry", "Usability Testing"],
    outcome: "50% increase in engagement and retention",
  },
  {
    title: "Career Exploration Research",
    company: "ColReTech",
    description:
      "Led foundational research across three distinct cohorts to understand how users explore career paths, generating insights that directly shaped product direction.",
    methods: ["User Interviews", "B2B/B2C Research", "Insight Synthesis"],
    outcome: "Shaped product roadmap and design iterations",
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
  {
    quote:
      "Working with Anumeha was a turning point for our design process. She brought empathy and rigor in equal measure.",
    name: "Your Name Here",
    role: "Role",
    company: "Company",
  },
];

export const about: AboutData = {
  heading: "Meet Your Friendly UX Researcher!",
  bio: [
    "My passion for understanding people\u2019s experiences led me to turn my curiosity into a career. As an extroverted soul, I am in my element when connecting with people, listening to their stories, and diving deep into their experiences. I\u2019ve always been the one eager to hear people\u2019s stories and lend a helping hand.",
    "It all started long ago when I figured out I was a way more empathic person than a normal one, so I decided to use these personal attributes in my career.",
    "When I am not doing research stuff, you will find me either playing with patterns & dogs or carving my own thoughts.",
  ],
  highlightPhrase:
    "I\u2019ve chosen a career that lets me do what I love: knowing people and their problems.",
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
  subtext: "To translate your vision into impactful outcomes",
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
