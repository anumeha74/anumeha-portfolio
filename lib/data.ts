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
  labels: ["Insight Hunter", "Former Engineer", "Lifelong Learner"],
  cta: {
    primary: { text: "View My Work", href: "#work" },
    secondary: { text: "Get in Touch", href: "#contact" },
  },
};

export const experience: ExperienceItem[] = [
  {
    company: "UDot",
    role: "UX Researcher",
    duration: "12 Months",
    bullets: [
      "Led 10+ field studies at inclusive schools using contextual inquiries, interviews, and ethnographic research to uncover recurring challenges and behavioral patterns informing 90% of early product hypotheses.",
      "Designed and validated a modular content framework that helps in simplifying the self-paced learning experience of a visually impaired student and tested it through usability testing. Resulting in a 50% increase in engagement and concept retention.",
      "Led 10+ research alignment sessions with engineers to translate user needs into actionable features that helped in development.",
    ],
  },
  {
    company: "ColReTech",
    role: "Associate UX Researcher",
    duration: "4 Months",
    bullets: [
      "Led foundational research on career exploration across three distinct cohorts, generating insights that shaped product direction and drove impactful design iterations.",
      "Conducted in-depth research across B2B and B2C products using usability testing, contextual inquiry, and user interviews, crafting end-to-end research plans with screeners, participant criteria, and interview guides, and synthesizing insights into clear, actionable recommendations for design teams.",
      "Collaborated with product designers to translate insights into design solutions that enhanced product strategy and user experience.",
    ],
  },
  {
    company: "Fountane",
    role: "UI/UX Design Intern",
    duration: "5 Months",
    bullets: [
      "Improved the hotel management system\u2019s user experience by redesigning its information architecture, making key workflows faster and more intuitive.",
      "Contributed to the design of features like Global Search, Tape Chart View, Folio Design, and Room View, improving visual hierarchy and navigation to create a more intuitive and efficient user experience.",
    ],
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
  image: "/images/anumeha.jpg",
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
