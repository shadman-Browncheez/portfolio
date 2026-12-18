import type { ComponentType, SVGProps } from "react";
import {
  SiAndroidstudio,
  SiCplusplus,
  SiCss,
  SiDjango,
  SiDotnet,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGitlab,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiKotlin,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpengl,
  SiOpenjdk,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
} from "react-icons/si";
import { TbBrandCSharp, TbBrandLinkedin, TbBrandVscode, TbSql } from "react-icons/tb";
import { Brain, Mail, Webhook, Languages } from "lucide-react";
import type { SkillIcon } from "@/content/profile";

type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>;

const skillIcons: Record<SkillIcon, IconComponent> = {
  html: SiHtml5,
  css: SiCss,
  js: SiJavascript,
  react: SiReact,
  next: SiNextdotjs,
  node: SiNodedotjs,
  express: SiExpress,
  nest: SiNestjs,
  django: SiDjango,
  laravel: SiLaravel,
  java: SiOpenjdk,
  python: SiPython,
  cpp: SiCplusplus,
  csharp: TbBrandCSharp,
  php: SiPhp,
  kotlin: SiKotlin,
  postgres: SiPostgresql,
  mysql: SiMysql,
  mongo: SiMongodb,
  androidstudio: SiAndroidstudio,
  git: SiGit,
  github: SiGithub,
  gitlab: SiGitlab,
  vscode: TbBrandVscode,
  reactnative: SiReact,
  huggingface: SiHuggingface,
  opengl: SiOpengl,
  dotnet: SiDotnet,
  sqlserver: TbSql,
  figma: SiFigma,
  api: Webhook,
  brain: Brain,
  text: Languages,
};

export function SkillGlyph({ icon, className }: { icon: SkillIcon; className?: string }) {
  const Icon = skillIcons[icon];
  return <Icon aria-hidden="true" className={className} />;
}

export function SocialGlyph({ label, className }: { label: string; className?: string }) {
  const props = { "aria-hidden": true, className } as const;
  if (label === "GitHub") return <SiGithub {...props} />;
  if (label === "LinkedIn") return <TbBrandLinkedin {...props} />;
  return <Mail {...props} />;
}
