/**
 * Name, contact details and site metadata. Skills and projects are in portfolio.ts.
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
