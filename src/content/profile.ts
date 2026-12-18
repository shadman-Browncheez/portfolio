/**
 * Single source of truth for the portfolio's written content.
 *
 * Everything here comes from the public GitHub profile of
 * github.com/shadman-Browncheez (profile README, repository READMEs and
 * profile fields). Nothing is invented: when a fact was not available it was
 * left out rather than guessed. Edit this file to update the site.
 */

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sadabshadman.com",
  title: "Sadab Shadman: Full-stack web developer",
  description:
    "Sadab Shadman is a full-stack web developer in Dhaka building web apps with React, Next.js, Node.js and NestJS, with a background in software engineering and machine learning.",
};

export const profile = {
  name: "Sadab Shadman",
  firstName: "Sadab",
  lastName: "Shadman",
  initials: "SS",
  role: "Full-stack web developer",
  company: "ForeverIT",
  companySince: "Sep 2026",
  location: "Dhaka, Bangladesh",
  email: "sadabshadman@gmail.com",
  githubUser: "shadman-Browncheez",
  /**
   * Put a square photo at public/portrait.jpg and set this to "/portrait.jpg".
   * While it is null the hero shows a monogram placeholder.
   */
  portrait: null as string | null,
  intro:
    "I build full-stack apps with React, Next.js, Node.js and NestJS on PostgreSQL and MySQL. I care about the parts people touch: clear flows, fast pages and data that stays correct.",
};

export const socials = [
  {
    label: "GitHub",
    handle: "shadman-Browncheez",
    href: "https://github.com/shadman-Browncheez",
  },
  {
    label: "LinkedIn",
    handle: "Sadab Shadman",
    href: "https://www.linkedin.com/in/sadab-shadman-38b3081b6",
  },
  {
    label: "Email",
    handle: "sadabshadman@gmail.com",
    href: "mailto:sadabshadman@gmail.com",
  },
] as const;

export const about = {
  paragraphs: [
    "I also have a background in video editing. Working as an editor at Studio Megher Dhakka taught me to care about pacing, detail and what an audience actually sees, and I bring that habit to interfaces.",
    "I studied Computer Science and Engineering at American International University-Bangladesh (AIUB), majoring in software engineering. There I built role-based web apps in plain PHP, desktop systems in C# and Java, an OpenGL scene drawn from primitives, and wrote full planning documents, from COCOMO estimates to risk registers.",
    "Today I work as a web developer at ForeverIT, building full-stack apps with React, Next.js, Node.js and NestJS on PostgreSQL and MySQL. Outside of work I explore machine learning: classification, deep learning and NLP.",
  ],
  goal: "I want to keep growing as a full-stack engineer: owning features from the database to the interface, and bringing machine learning into products where it genuinely helps people.",
  facts: [
    { label: "Based in", value: "Dhaka, Bangladesh" },
    { label: "Working at", value: "ForeverIT, since Sep 2026" },
    { label: "Studied", value: "B.Sc. in CSE (Software Engineering), AIUB" },
    { label: "Previously", value: "Video editor, Studio Megher Dhakka" },
  ],
};

export type SkillIcon =
  | "html"
  | "css"
  | "js"
  | "react"
  | "next"
  | "node"
  | "express"
  | "nest"
  | "django"
  | "laravel"
  | "java"
  | "python"
  | "cpp"
  | "csharp"
  | "php"
  | "kotlin"
  | "postgres"
  | "mysql"
  | "mongo"
  | "androidstudio"
  | "git"
  | "github"
  | "gitlab"
  | "vscode"
  | "reactnative"
  | "huggingface"
  | "opengl"
  | "dotnet"
  | "sqlserver"
  | "figma"
  | "api"
  | "brain"
  | "text";

export type Skill = { name: string; icon: SkillIcon };

export const skillGroups: {
  title: string;
  summary: string;
  skills: Skill[];
}[] = [
  {
    title: "Web",
    summary: "What I use day to day to ship full-stack apps.",
    skills: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "next" },
      { name: "Node.js", icon: "node" },
      { name: "NestJS", icon: "nest" },
      { name: "Express", icon: "express" },
      { name: "JavaScript", icon: "js" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "REST APIs", icon: "api" },
      { name: "React Native", icon: "reactnative" },
      { name: "Django", icon: "django" },
      { name: "Laravel", icon: "laravel" },
    ],
  },
  {
    title: "Languages",
    summary: "Used across coursework, desktop apps and graphics.",
    skills: [
      { name: "Java", icon: "java" },
      { name: "Python", icon: "python" },
      { name: "C++", icon: "cpp" },
      { name: "C#", icon: "csharp" },
      { name: "PHP", icon: "php" },
      { name: "Kotlin", icon: "kotlin" },
    ],
  },
  {
    title: "Data and tools",
    summary: "Databases, platforms and the tools around the code.",
    skills: [
      { name: "PostgreSQL", icon: "postgres" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongo" },
      { name: "SQL Server", icon: "sqlserver" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "GitLab", icon: "gitlab" },
      { name: "VS Code", icon: "vscode" },
      { name: "Android Studio", icon: "androidstudio" },
      { name: "Figma", icon: "figma" },
    ],
  },
  {
    title: "Machine learning",
    summary: "Where I spend my curiosity outside of work.",
    skills: [
      { name: "Classification", icon: "brain" },
      { name: "Deep learning (CNN, RNN)", icon: "brain" },
      { name: "NLP", icon: "text" },
      { name: "Hugging Face", icon: "huggingface" },
    ],
  },
];

export type Project = {
  /** GitHub repository name, used to match live stats. */
  repo: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  context: string;
  /** What Sadab personally did, when the project was a team effort. */
  role?: string;
  /** Screenshot. Leave out to use `visual` instead. */
  image?: { src: string; alt: string; width: number; height: number };
  /** A drawn illustration used when there is no good screenshot. */
  visual?: "case-workflow";
  /** Optional second image, e.g. a night variant. */
  altImage?: { src: string; alt: string; width: number; height: number };
  demo?: string;
};

export const featuredProjects: Project[] = [
  {
    repo: "Online-Quiz-Platform",
    name: "Online Quiz Platform",
    tagline: "A role-based e-learning and quiz system",
    description:
      "Instructors publish courses and timed quizzes, students enrol and get scored instantly, teaching assistants run doubt sessions, and admins manage everyone from one dashboard. Built in plain PHP on a hand-written Router, Controller, Model, View structure.",
    highlights: [
      "Four roles with their own dashboards and session-based access checks",
      "Timed quizzes scored over AJAX, with attempt history and a leaderboard",
      "Course Q&A board and bookable TA doubt sessions",
      "Every query runs through mysqli prepared statements",
    ],
    stack: ["PHP 8", "MySQL", "JavaScript", "MVC", "CSS"],
    context: "Group project, Web Technologies at AIUB",
    role: "My part: the database schema, the documentation and the screenshots.",
    image: {
      src: "/projects/quiz.png",
      alt: "Student dashboard of the Online Quiz Platform showing enrolled courses and recent quiz attempts",
      width: 1280,
      height: 800,
    },
  },
  {
    repo: "speakout-anti-corruption-reporting",
    name: "SpeakOut",
    tagline: "Anti-corruption reporting for citizens and investigators",
    description:
      "A Windows desktop app where people can report corruption, anonymously if they choose, attach evidence, and follow their case while admins assign investigators and every status change is logged.",
    highlights: [
      "Anonymous reports with evidence uploads",
      "Admin assignment and a full status history per case",
      "Three roles: reporter, investigator and admin",
    ],
    stack: ["C#", "WinForms", ".NET 4.8", "SQL Server"],
    context: "Group project at AIUB",
    visual: "case-workflow",
  },
  {
    repo: "Aiub-cafe-management",
    name: "AIUB Cafe Management",
    tagline: "Menu, billing, reservations and mobile payments",
    description:
      "A Java Swing desktop app with separate admin and customer sides: a food menu with billing, table reservations, bKash, Nagad and Rocket payment screens, and an admin editor for prices and employees.",
    highlights: [
      "Customer and admin flows, each with sign-up and password recovery",
      "Table reservations with availability checks and cancellation",
      "Data stored with Java file I/O, so no database server is needed",
    ],
    stack: ["Java", "Swing", "OOP", "File I/O"],
    context: "Group project, Object-Oriented Programming at AIUB",
    image: {
      src: "/projects/cafe.jpg",
      alt: "Food menu and bill screen of the AIUB Cafe Management app",
      width: 1000,
      height: 563,
    },
  },
  {
    repo: "airplane-landing-opengl",
    name: "Airplane Landing Scene",
    tagline: "An animated airport drawn entirely from OpenGL primitives",
    description:
      "About 1,250 lines of C++ that draw planes, cars, terminals, a control tower, trees and clouds with no textures. Toggle day and night, start the traffic, and turn on rain and wind.",
    highlights: [
      "Day and night modes with glowing street lamps through alpha blending",
      "A rain system with up to 5,000 particles",
      "Timer-driven animation for planes, cars, clouds and swaying trees",
    ],
    stack: ["C++", "OpenGL", "GLUT"],
    context: "Course project, Computer Graphics at AIUB",
    image: {
      src: "/projects/airport-day.png",
      alt: "The OpenGL airport scene in daytime with a plane on the runway",
      width: 820,
      height: 620,
    },
    altImage: {
      src: "/projects/airport-night.png",
      alt: "The OpenGL airport scene at night with lit street lamps",
      width: 820,
      height: 620,
    },
  },
];

export type CaseStudy = {
  repo: string;
  name: string;
  description: string;
  role: string;
  tags: string[];
  image: { src: string; alt: string; width: number; height: number };
  document?: { label: string; href: string };
};

export const caseStudies: CaseStudy[] = [
  {
    repo: "emergency-car-services-pmp",
    name: "Emergency Car Services: project management plan",
    description:
      "A 31-page plan for a roadside-assistance, maintenance-booking and auto-parts platform: COCOMO and expert-judgment estimates, a WBS and budget, a 24-week critical-path schedule and a risk register.",
    role: "My part: project management, planning and stakeholder communication.",
    tags: ["COCOMO", "WBS", "Critical path", "Risk analysis"],
    image: {
      src: "/projects/ecs.png",
      alt: "Activity network diagram with the critical path for the Emergency Car Services plan",
      width: 2240,
      height: 1512,
    },
    document: {
      label: "Read the plan (PDF)",
      href: "https://github.com/shadman-Browncheez/emergency-car-services-pmp/blob/main/docs/ECS-Project-Management-Plan.pdf",
    },
  },
  {
    repo: "farmer-support-app-se",
    name: "Farmer Support App: software engineering case study",
    description:
      "Requirements, design and testing for an app that connects farmers, buyers, suppliers and agricultural experts: an SRS with 18 traced requirements, UML, Figma wireframes, a Git branching workflow and 10 executed test cases.",
    role: "My part: designing and running the admin access and user-control test cases.",
    tags: ["SRS", "UML", "Figma", "Extreme Programming"],
    image: {
      src: "/projects/farmer.png",
      alt: "Figma wireframe of the farmer dashboard in the Farmer Support App",
      width: 1013,
      height: 716,
    },
    document: {
      label: "Read the report (PDF)",
      href: "https://github.com/shadman-Browncheez/farmer-support-app-se/blob/main/docs/Farmer-Support-App-Report.pdf",
    },
  },
];

/** Listed on the GitHub profile without a public repository yet. */
export const research = [
  {
    name: "EOG-based hands-free laptop control",
    description: "Controlling a laptop with eye-movement (EOG) signals.",
  },
  {
    name: "Heart disease prediction",
    description: "Machine-learning classification models for heart disease.",
  },
  {
    name: "European football match data analysis",
    description: "Exploratory data analysis of match data in Python.",
  },
];

export type TimelineEntry = {
  period?: string;
  title: string;
  org: string;
  description: string;
  kind: "work" | "education" | "certification";
};

/** Dates are only shown where the profile states them. */
export const timeline: TimelineEntry[] = [
  {
    period: "Sep 2026 to now",
    title: "Web Developer",
    org: "ForeverIT",
    description:
      "Building full-stack web applications with React, Next.js, Node.js and NestJS.",
    kind: "work",
  },
  {
    title: "B.Sc. in Computer Science and Engineering",
    org: "American International University-Bangladesh (AIUB)",
    description:
      "Major in software engineering. Coursework projects in web technologies, OOP, computer graphics, software engineering and project management.",
    kind: "education",
  },
  {
    title: "Networking certification",
    org: "Cisco Networking Academy",
    description: "Certified through the Cisco Networking Academy programme.",
    kind: "certification",
  },
  {
    title: "Video Editor",
    org: "Studio Megher Dhakka",
    description:
      "Edited video for the studio. It is where my eye for pacing and detail comes from.",
    kind: "work",
  },
];
