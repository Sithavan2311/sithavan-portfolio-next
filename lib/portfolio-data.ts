export interface NavRoute {
  id: string;
  label: string;
  href: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  mode: string;
  role: string;
  organization: string;
  stack: string[];
  responsibilities: string[];
}

export interface SkillGroup {
  area: string;
  summary: string;
  items: { name: string; context?: string }[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  context: string;
  summary: string;
  technologies: string[];
  contributions: string[];
  availabilityNote: string;
  liveDemoUrl?: string;
  githubUrl?: string;
}

export interface EducationItem {
  title: string;
  kind: "Degree" | "Training" | "Schooling";
  institution: string;
  period: string;
  detail: string;
}

export interface ContactLinkItem {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export const NAV_ROUTES: NavRoute[] = [
  { id: "home", label: "Home", href: "/", description: "Overview and key links" },
  { id: "about", label: "About", href: "/about", description: "Background and engineering focus" },
  { id: "experience", label: "Experience", href: "/experience", description: "Industry and freelance roles" },
  { id: "skills", label: "Skills", href: "/skills", description: "Technologies grouped by area" },
  { id: "projects", label: "Projects", href: "/projects", description: "Production, QA, and academic work" },
  { id: "education", label: "Education", href: "/education", description: "Academic degree and training" },
  { id: "resume", label: "Resume", href: "/resume", description: "Structured resume summary" },
  { id: "contact", label: "Contact", href: "/contact", description: "Direct contact and email fallback" },
];

export const PROFILE = {
  name: "Sithavan S",
  headline: "Jr Software Engineer · Freelancer (Full-Stack & QA Automation)",
  availability: "Available for Jr Software Engineer, QA Automation & Freelance Projects",
  location: "Chennai, Tamil Nadu, India",
  languages: "English, Tamil",
  intro:
    "Junior Software Engineer and active Freelancer with 8 months of hands-on experience at Qiaben Technologies building Java (Spring Boot) microservices, REST APIs, and Next.js/React healthcare (EHR) applications, alongside freelance QA automation using Playwright and Postman.",
  aboutParagraphs: [
    "I am a Jr Software Engineer and active Freelancer based in Chennai with 8 months of industry experience at Qiaben Technologies (Qiaben Health Care Solutions), where I contributed to production full-stack Electronic Health Record (EHR) software.",
    "My core engineering work spans Java, Spring Boot, RESTful API design, JWT authentication, and FHIR interoperability adapters on the backend, paired with React, Next.js, and TypeScript on the frontend and PostgreSQL/MySQL on the database layer.",
    "Since June 2026, I have also been freelancing, delivering end-to-end UI and API QA automation suites with Playwright and Postman as well as independent software projects. I focus on clean, maintainable code and thorough testing for engineering and product teams.",
  ],
  coreAreas: [
    "Spring Boot microservices & REST API design",
    "JWT-based authentication & access control",
    "FHIR interoperability adapters",
    "React, Next.js & TypeScript frontends",
    "PostgreSQL & MySQL query optimization",
    "Freelance Playwright & Postman QA automation",
  ],
  hasResumePdf: false,
  resumePdfPath: "/Sithavan_S_Resume.pdf",
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "freelance-qa",
    period: "Jun 2026 – Present",
    mode: "Freelancer",
    role: "QA Automation Tester & Freelance Developer",
    organization: "Independent Freelance Projects",
    stack: ["Playwright", "Postman", "TypeScript", "API Testing", "CI"],
    responsibilities: [
      "Design and maintain end-to-end UI automation suites with Playwright covering user journeys for web applications.",
      "Build API test collections and environments in Postman, including request chaining and automated token capture.",
      "Run regression suites in CI pipelines and document clear, reproducible defect findings.",
    ],
  },
  {
    id: "qiaben-jr-se",
    period: "Nov 2025 – Jun 2026 (8 months)",
    mode: "Remote",
    role: "Jr Software Engineer",
    organization: "Qiaben Technologies (Qiaben Health Care Solutions)",
    stack: ["Java", "Spring Boot", "Next.js", "React", "TypeScript", "PostgreSQL", "MySQL", "JWT", "FHIR"],
    responsibilities: [
      "Engineered backend services in Java (Spring Boot) and interactive frontend features in Next.js, React, and TypeScript for a full-stack Electronic Health Record (EHR) platform.",
      "Implemented clinical workflows including encounters, assessments, medical history, physical exams, and provider sign-off, alongside billing modules (invoices, claims, payments).",
      "Implemented JWT-based authentication and integrated FHIR external storage adapters for third-party healthcare system interoperability.",
      "Improved reliability with safe API response parsing, e-signature workflows, PDF export, AI voice assistant documentation support, PostgreSQL/MySQL optimization, and reusable UI components.",
    ],
  },
  {
    id: "barola-iot",
    period: "Jun 2023",
    mode: "Remote",
    role: "IoT Technologies Intern",
    organization: "Barola Technologies",
    stack: ["IoT", "Embedded Systems", "Sensors", "Microcontrollers"],
    responsibilities: [
      "Completed hands-on training in IoT fundamentals, sensors, microcontrollers, and embedded systems.",
      "Built and tested basic IoT modules to collect and monitor real-time sensor data.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    area: "Backend & APIs",
    summary: "Server-side services, authentication, and healthcare interoperability",
    items: [
      { name: "Java", context: "OOP, Collections, Streams, Multithreading, JDBC" },
      { name: "Spring Boot", context: "REST APIs, Spring Data JPA, Spring Security" },
      { name: "JWT Authentication", context: "Stateless token auth, role-based access" },
      { name: "FHIR Integration", context: "FHIR R4 resources, custom storage adapters" },
      { name: "Python", context: "Scripting, data processing, FastAPI basics" },
    ],
  },
  {
    area: "Frontend & UI",
    summary: "Responsive web interfaces and component architecture",
    items: [
      { name: "React & Next.js", context: "App Router, Server & Client Components, Hooks" },
      { name: "TypeScript & JavaScript", context: "Strict typing, ES6+" },
      { name: "HTML5 & CSS3", context: "Semantic markup, Flexbox, Grid" },
      { name: "Tailwind CSS", context: "Responsive utility-first styling" },
    ],
  },
  {
    area: "Databases",
    summary: "Relational schema design and query tuning",
    items: [
      { name: "PostgreSQL", context: "Schema design, indexing, query optimization" },
      { name: "MySQL", context: "Relational modeling, JDBC integration" },
    ],
  },
  {
    area: "QA & Test Automation",
    summary: "End-to-end browser testing and REST API verification",
    items: [
      { name: "Playwright", context: "TypeScript E2E tests, fixtures, CI integration" },
      { name: "Postman", context: "REST collections, environments, request chaining" },
    ],
  },
  {
    area: "Tooling & Delivery",
    summary: "Version control and containerization workflows",
    items: [
      { name: "Git & GitHub", context: "Branching, PR reviews, CI workflows" },
      { name: "Docker", context: "Dockerfiles and containerized setups" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "ehr-system",
    title: "Full-Stack Electronic Health Record (EHR) System",
    category: "Industry Production",
    context: "Qiaben Technologies · Nov 2025 – Jun 2026 (8 months)",
    summary:
      "Full-stack healthcare platform covering clinical encounter workflows, billing operations, secure authentication, FHIR interoperability, and clinical documentation helpers.",
    technologies: ["Java", "Spring Boot", "Next.js", "React", "TypeScript", "PostgreSQL", "JWT", "FHIR"],
    contributions: [
      "Developed clinical workflows for encounters, assessments, medical history, physical exams, and provider sign-off.",
      "Built billing modules supporting invoices, claims, and payments.",
      "Implemented JWT authentication and integrated FHIR external storage adapters for third-party healthcare interoperability.",
      "Added safe API response parsing, e-signature workflows, PDF export, and AI voice assistant documentation support.",
    ],
    availabilityNote: "Proprietary company project; source code and live environment are private to Qiaben Technologies.",
  },
  {
    slug: "brownie-heaven-qa",
    title: "Brownie Heaven — E2E & API Test Automation Suite",
    category: "Freelance QA Automation",
    context: "Independent Freelance · 13 Suites · 40+ Test Cases",
    summary:
      "End-to-end Playwright UI and Postman API test automation suite for the Brownie Heaven Kovilambakkam store platform.",
    technologies: ["Playwright", "Postman", "TypeScript", "API Testing", "Clerk Auth"],
    contributions: [
      "Automated Playwright UI tests across 10+ operational modules including Inventory, Attendance, Expenses, Discounts, Wastage, and Menu.",
      "Built Postman API collections with Clerk authentication token auto-capture and environment support.",
      "Structured the TypeScript Playwright suite with maintainable fixtures and clear test separation.",
    ],
    availabilityNote: "Client QA repository; test details are summarized here without exposing client credentials or private links.",
  },
  {
    slug: "campus-recruitment-system",
    title: "Campus Recruitment System",
    category: "Academic Major Project",
    context: "B.Tech in Information Technology · Adhiyamman College of Engineering",
    summary:
      "Java desktop application built for university placement cells to coordinate student profiles, recruiter schedules, job postings, and application tracking.",
    technologies: ["Java", "MySQL", "JDBC"],
    contributions: [
      "Designed centralized management for student and recruiter profiles.",
      "Implemented job posting workflows with eligibility criteria and interview scheduling.",
      "Built an application tracking view backed by MySQL via JDBC.",
    ],
    availabilityNote: "Academic project; no public repository link is configured in the current portfolio data.",
  },
  {
    slug: "genetic-disorder-prediction",
    title: "Genetic Disorder Prediction Model",
    category: "Academic Mini Project",
    context: "B.Tech in Information Technology · Web + Machine Learning",
    summary:
      "Web application applying machine learning algorithms to patient dataset features to predict genetic disorders.",
    technologies: ["Java", "Web App", "Machine Learning"],
    contributions: [
      "Performed dataset analysis and preprocessing on patient feature data.",
      "Trained and evaluated a prediction model on the prepared dataset.",
      "Built a web-based interface to submit inputs and view predictions.",
    ],
    availabilityNote: "Academic mini project; no public repository link is configured in the current portfolio data.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    title: "B.Tech in Information Technology",
    kind: "Degree",
    institution: "Adhiyamman College of Engineering",
    period: "2021 – 2025",
    detail:
      "AICTE-approved four-year undergraduate degree covering data structures, database management systems, computer networks, and software engineering.",
  },
  {
    title: "Full-Stack Python Development Training",
    kind: "Training",
    institution: "Qspiders Training Institute",
    period: "Training Program",
    detail:
      "Hands-on training covering Python backend development, web fundamentals, React, SQL, and application deployment workflows.",
  },
  {
    title: "Higher Secondary (12th) & High School (10th)",
    kind: "Schooling",
    institution: "St. Vincent Pallotti & DJM School",
    period: "12th (2020–2021) & 10th (2018–2019)",
    detail: "Tamil Nadu State Board studies with focus on mathematics, physical sciences, and computer science.",
  },
];

export const CONTACT_LINKS: ContactLinkItem[] = [
  {
    label: "Email",
    value: "sithavan2311@gmail.com",
    href: "mailto:sithavan2311@gmail.com",
  },
  {
    label: "Phone",
    value: "+91 8838547460",
    href: "tel:+918838547460",
  },
  {
    label: "WhatsApp",
    value: "+91 8838547460",
    href: "https://wa.me/918838547460",
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/Sithavan2311",
    href: "https://github.com/Sithavan2311",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sithavan16",
    href: "https://www.linkedin.com/in/sithavan16",
    external: true,
  },
  {
    label: "Location",
    value: "Chennai, Tamil Nadu, India",
  },
];

export function getAdjacentRoutes(currentHref: string): {
  prev: NavRoute | null;
  next: NavRoute | null;
} {
  const normalized = currentHref === "/portfolio" ? "/" : currentHref;
  const index = NAV_ROUTES.findIndex((route) => route.href === normalized);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? NAV_ROUTES[index - 1] : null,
    next: index < NAV_ROUTES.length - 1 ? NAV_ROUTES[index + 1] : null,
  };
}
