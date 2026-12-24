import type { SkillIconName } from "@/components/skill-icon";
import { career } from "./career";
import { resumePath } from "./resumes";

export type { CaseStudy, LinkKind, ProjectLink, Project } from "./career";

export type Job = {
  role: string;
  company: string;
  href?: string;
  start: string;
  end?: string;
  note?: string;
  tree?: { name: string; blurb: string }[];
};

export type LedgerItem = {
  name: string;
  detail?: string;
  href?: string;
  start: string;
  end?: string;
  note?: string;
};

export type Skill = {
  name: string;
  icon?: SkillIconName;
};

const CASE_STUDY_ARCHIVE_EXCLUDE = new Set(["wispkit", "scrim"]);

export const profile = {
  name: career.name,
  handle: career.handle,
  url: career.url,
  location: career.location,
  locationShort: career.locationShort,
  title: "Full-Stack Product Engineer",
  standfirst:
    "Full-Stack Product Engineer who builds AI-native products and agentic AI features, plus the web and mobile apps around them.",
  description:
    "Usman Hassan is a Full-Stack Product Engineer (TypeScript, React, React Native, Node.js) who builds AI-native products and agentic AI features, plus the web and mobile apps around them. Currently building WispKit, previously at Levenza, and open to remote engineering roles and scoped contracts.",
  currentRole: career.work[0],
  currentFocus:
    "a multi-platform SaaS and Android app for automating MikroTik Wi-Fi hotspot and WISP networks — and I'm open to remote Full-Stack Product or AI-Native engineering roles and scoped 30–60 day contracts.",
  previousRole: career.work[1],
  previousFocus:
    "building agentic AI features, desktop app features, and backend services for an enterprise AI agent used in Slack and Microsoft Teams.",
  bio: [
    "Previously, I shipped fintech wallets, payments, and mobile apps end to end at Chimoney, Scrim, Yusra, and Goalr, and owned core web application architecture and GitHub/Google/Firebase integrations at Brimble.",
  ],
  email: career.email,
  resume: resumePath("ai"),
  socials: career.socials,
  work: career.work satisfies Job[],
  caseStudies: career.caseStudies,
  projects: career.projects,
  archivedProjects: career.projects.filter((project) => !CASE_STUDY_ARCHIVE_EXCLUDE.has(project.id)),

  recognition: [
    {
      name: "1st place",
      detail: "GenzTechies Hackfest",
      href: "https://github.com/usmangurowa/safepal",
      start: "Jul 2022",
      note: "Won 1st place at the inaugural GenzTechies Hackfest with SafePal, a missing-person reporting mobile app using consent-based location tracking.",
    },
    {
      name: "Core organizer",
      detail: "GenzTechies hackathons",
      href: "https://genztechies.com",
      start: "2023",
      end: "2025",
      note: "Software engineering lead and core organizer across multiple hackathons, mentoring builders and shipping community web tooling.",
    },
  ] satisfies LedgerItem[],
  education: career.education satisfies LedgerItem[],

  skills: [
    {
      group: "Languages",
      items: [
        { name: "TypeScript", icon: "typescript" },
        { name: "JavaScript", icon: "javascript" },
        { name: "Python", icon: "python" },
      ],
    },
    {
      group: "AI & Workflows",
      items: [
        { name: "Vercel AI SDK", icon: "vercel" },
        { name: "Anthropic", icon: "anthropic" },
        { name: "Gemini", icon: "gemini" },
        { name: "OpenRouter", icon: "openrouter" },
        { name: "Temporal", icon: "temporal" },
        { name: "Braintrust", icon: "braintrust" },
      ],
    },
    {
      group: "Web & Mobile",
      items: [
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextjs" },
        { name: "React Native", icon: "react" },
        { name: "Expo", icon: "expo" },
        { name: "Tailwind CSS", icon: "tailwind" },
        { name: "TanStack Query", icon: "reactquery" },
        { name: "Vue.js", icon: "vue" },
        { name: "Nuxt.js", icon: "nuxt" },
      ],
    },
    {
      group: "Backend & Data",
      items: [
        { name: "Node.js", icon: "node" },
        { name: "Bun", icon: "bun" },
        { name: "Hono", icon: "hono" },
        { name: "PostgreSQL", icon: "postgres" },
        { name: "Redis", icon: "redis" },
        { name: "Drizzle", icon: "drizzle" },
        { name: "Prisma", icon: "prisma" },
        { name: "Supabase", icon: "supabase" },
        { name: "Better Auth", icon: "betterauth" },
      ],
    },
    {
      group: "Payments & Comms",
      items: [
        { name: "Stripe", icon: "stripe" },
        { name: "Paddle", icon: "paddle" },
        { name: "Flutterwave" },
        { name: "Telegram", icon: "telegram" },
        { name: "Resend", icon: "resend" },
      ],
    },
    {
      group: "Infra & Quality",
      items: [
        { name: "Docker", icon: "docker" },
        { name: "Coolify", icon: "coolify" },
        { name: "Cloudflare Workers", icon: "cloudflare" },
        { name: "Vercel", icon: "vercel" },
        { name: "Sentry", icon: "sentry" },
        { name: "Vitest", icon: "vitest" },
        { name: "Playwright" },
      ],
    },
  ] satisfies { group: string; items: Skill[] }[],
} as const;
