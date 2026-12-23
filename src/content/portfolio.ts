/** Skills, projects and reports shown on the page. Edit here to update the site. */

const GITHUB = "https://github.com/shadman-Browncheez";

export type Skill = {
  name: string;
  /** A key in icons.json, or a short text shown as is. */
  icon: string;
  color: string;
};

export const skillGroups: Record<string, Skill[]> = {
  Web: [
    { name: "React", icon: "react", color: "#61dafb" },
    { name: "Next.js", icon: "next", color: "#ffffff" },
    { name: "Node.js", icon: "node", color: "#7cc576" },
    { name: "NestJS", icon: "nest", color: "#ff4d6d" },
    { name: "Express", icon: "express", color: "#ffffff" },
    { name: "JavaScript", icon: "js", color: "#f7df1e" },
    { name: "HTML", icon: "html", color: "#ff6b3d" },
    { name: "CSS", icon: "css", color: "#4aa3ff" },
    { name: "REST APIs", icon: "{ }", color: "#a9e1ff" },
    { name: "React Native", icon: "react", color: "#9be7ff" },
    { name: "Django", icon: "django", color: "#57c08f" },
    { name: "Laravel", icon: "laravel", color: "#ff5a4d" },
  ],
  Languages: [
    { name: "Java", icon: "java", color: "#ffa24d" },
    { name: "Python", icon: "python", color: "#ffd34d" },
    { name: "C++", icon: "cpp", color: "#6fa8ff" },
    { name: "C#", icon: "csharp", color: "#b48cff" },
    { name: "PHP", icon: "php", color: "#a3a8f0" },
    { name: "Kotlin", icon: "kotlin", color: "#c58cff" },
  ],
  "Data and tools": [
    { name: "PostgreSQL", icon: "postgres", color: "#7fb2f0" },
    { name: "MySQL", icon: "mysql", color: "#6cc0dd" },
    { name: "MongoDB", icon: "mongo", color: "#5fc75a" },
    { name: "SQL Server", icon: "mssql", color: "#ff6a6a" },
    { name: "Git", icon: "git", color: "#ff6a45" },
    { name: "GitHub", icon: "github", color: "#ffffff" },
    { name: "GitLab", icon: "gitlab", color: "#ff8b3d" },
    { name: "VS Code", icon: "vscode", color: "#3fb0ff" },
    { name: "Android Studio", icon: "android", color: "#4fe08d" },
    { name: "Figma", icon: "figma", color: "#ff7a5c" },
  ],
  "Machine learning": [
    { name: "Classification", icon: "Σ", color: "#a9e1ff" },
    { name: "Deep learning", icon: "CNN", color: "#ffb84d" },
    { name: "NLP", icon: "NLP", color: "#8df0d0" },
    { name: "Hugging Face", icon: "hf", color: "#ffd21e" },
  ],
};

export const allSkills = Object.entries(skillGroups).flatMap(([group, skills]) =>
  skills.map((skill) => ({ ...skill, group })),
);

export type Work = {
  name: string;
  text: string;
  by: string;
  tags: string[];
  href: string;
  linkLabel: string;
  /** Leave out to show the report workflow drawing instead. */
  image?: { src: string; alt: string };
  /** Adds a day and night switch to the picture. */
  nightImage?: { src: string; alt: string };
  more?: string[];
};

export const projects: Work[] = [
  {
    name: "Online Quiz Platform",
    text: "Instructors publish courses and timed quizzes, students get scored instantly, and teaching assistants run doubt sessions. Built in plain PHP on a hand-written MVC structure.",
    by: "Group project, Web Technologies at AIUB. My part: database schema, documentation and screenshots.",
    more: [
      "Four roles, each with its own dashboard and access checks",
      "Timed quizzes scored over AJAX, with history and a leaderboard",
      "Course Q&A board and bookable TA doubt sessions",
      "Every query runs through prepared statements",
    ],
    tags: ["PHP 8", "MySQL", "JavaScript", "MVC"],
    href: `${GITHUB}/Online-Quiz-Platform`,
    linkLabel: "View source code",
    image: { src: "/projects/quiz.png", alt: "Student dashboard with enrolled courses and quiz attempts" },
  },
  {
    name: "SpeakOut",
    text: "A Windows app where people report corruption, anonymously if they choose, attach evidence and follow their case while admins assign investigators.",
    by: "Group project at AIUB.",
    more: [
      "Anonymous reports with evidence uploads",
      "Admin assignment and a full status history per case",
      "Three roles: reporter, investigator and admin",
    ],
    tags: ["C#", "WinForms", ".NET 4.8", "SQL Server"],
    href: `${GITHUB}/speakout-anti-corruption-reporting`,
    linkLabel: "View source code",
  },
  {
    name: "Airplane Landing Scene",
    text: "Planes, cars, terminals, trees and clouds drawn entirely from OpenGL primitives, with no textures. Switch it to night on the picture.",
    by: "Course project, Computer Graphics at AIUB.",
    more: [
      "Day and night modes with glowing street lamps",
      "A rain system with up to 5,000 particles",
      "Timer-driven planes, cars, clouds and swaying trees",
    ],
    tags: ["C++", "OpenGL", "GLUT"],
    href: `${GITHUB}/airplane-landing-opengl`,
    linkLabel: "View source code",
    image: { src: "/projects/airport-day.png", alt: "OpenGL airport scene with a plane on the runway" },
    nightImage: { src: "/projects/airport-night.png", alt: "The same airport scene at night" },
  },
  {
    name: "AIUB Cafe Management",
    text: "A Java desktop app with a food menu and billing, table reservations, and bKash, Nagad and Rocket payment screens.",
    by: "Group project, Object-Oriented Programming at AIUB.",
    more: [
      "Customer and admin flows with sign-up and password recovery",
      "Reservations with availability checks and cancellation",
      "Data stored with file I/O, so no database server is needed",
    ],
    tags: ["Java", "Swing", "OOP", "File I/O"],
    href: `${GITHUB}/Aiub-cafe-management`,
    linkLabel: "View source code",
    image: { src: "/projects/cafe.jpg", alt: "Food menu and bill screen of the cafe app" },
  },
];

export const reports: Work[] = [
  {
    name: "Emergency Car Services plan",
    text: "A project management plan for a roadside-assistance and auto-parts platform: COCOMO estimates, budget, a 24-week schedule and a risk register.",
    by: "My part: project management, planning and stakeholder communication.",
    tags: ["COCOMO", "WBS", "Critical path"],
    href: `${GITHUB}/emergency-car-services-pmp/blob/main/docs/ECS-Project-Management-Plan.pdf`,
    linkLabel: "Read the report (PDF)",
    image: { src: "/projects/ecs.png", alt: "Activity network diagram with the critical path" },
  },
  {
    name: "Farmer Support App case study",
    text: "Requirements, UML, Figma wireframes and 10 executed test cases for an app that connects farmers, buyers, suppliers and agricultural experts.",
    by: "My part: designing and running the admin access and user-control tests.",
    tags: ["SRS", "UML", "Figma"],
    href: `${GITHUB}/farmer-support-app-se/blob/main/docs/Farmer-Support-App-Report.pdf`,
    linkLabel: "Read the report (PDF)",
    image: { src: "/projects/farmer.png", alt: "Wireframe of the farmer dashboard" },
  },
];

export const research = [
  { name: "EOG laptop control", text: "Controlling a laptop hands-free with eye-movement signals." },
  { name: "Heart disease prediction", text: "Machine-learning classification models for heart disease." },
  { name: "European football analysis", text: "Exploratory analysis of match data in Python." },
];

export const figures = [
  { prefix: "~", value: 1250, label: "lines of C++ in my OpenGL airport" },
  { prefix: "", value: 5000, label: "raindrops it can draw at once" },
  { prefix: "", value: 31, label: "pages in the Emergency Car Services plan" },
  { prefix: "", value: 18, label: "requirements traced for the Farmer Support App" },
];

export const timeline = [
  {
    title: "Web Developer",
    meta: "ForeverIT, September 2026 to now",
    text: "Building full-stack web applications with React, Next.js, Node.js and NestJS.",
    current: true,
  },
  {
    title: "B.Sc. in Computer Science and Engineering",
    meta: "American International University-Bangladesh (AIUB)",
    text: "Major in software engineering, with coursework projects in web technologies, OOP, computer graphics and project management.",
  },
  {
    title: "Networking certification",
    meta: "Cisco Networking Academy",
    text: "Certified through the Cisco Networking Academy programme.",
  },
  {
    title: "Video Editor",
    meta: "Studio Megher Dhakka",
    text: "Edited video for the studio. It is where my eye for pacing and detail comes from.",
  },
];
