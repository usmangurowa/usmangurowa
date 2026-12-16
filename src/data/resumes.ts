export type ResumeVariant = {
  id: string;
  label: string;
  title: string;
  description: string;
  summary: string;
  skills: { label: string; items: string[] }[];
  bullets: Record<string, string[]>;
  projects: string[];
};

export const resumes: ResumeVariant[] = [
  {
    id: "general",
    label: "General",
    title: "Software Engineer",
    description: "A balanced overview of full-stack product engineering, AI workflows, and mobile, web and desktop work.",
    summary: "Software engineer building products, AI workflows and integrations across mobile, web and desktop since 2021. Currently building WispKit for MikroTik hotspot and WISP operators, and open to new engineering roles and consulting. Most recently at Levenza, working on AI-agent workflows, backend services and desktop experiences.",
    skills: [
      { label: "Languages", items: ["TypeScript", "JavaScript", "Python"] },
      { label: "Mobile and web", items: ["React Native", "Expo", "React", "Next.js", "Vue.js", "Nuxt.js", "Tailwind CSS"] },
      { label: "Backend, AI and data", items: ["Node.js", "Hono", "Vercel AI SDK", "Drizzle", "Prisma", "PostgreSQL", "Redis", "Better Auth"] },
      { label: "Delivery", items: ["Docker", "Coolify", "Git", "GitHub", "Playwright", "Vitest"] },
    ],
    bullets: {
      wispkit: ["platform", "networking"],
      levenza: ["desktop", "attachments", "reliability"],
      genztechies: ["delivery", "leadership"],
      brimble: ["delivery", "integrations"],
      yusra: ["delivery", "fullstack"],
      terrahaptix: [],
      chimoney: ["payments"],
      goalr: ["delivery", "integrations"],
      aviato: [],
      scrim: ["delivery", "security"],
      earlybean: ["delivery"],
      cykmore: ["web"],
      buildbrothers: ["delivery"],
    },
    projects: ["wispkit", "silo", "kodo"],
  },
  {
    id: "backend",
    label: "Backend",
    title: "Software Engineer | Backend Focus",
    description: "Emphasizes APIs, AI workflows, data, authentication and payment-related product work.",
    summary: "Software engineer focused on APIs, AI workflows, data and integrations, open to new engineering roles and consulting. Currently building WispKit's automated MikroTik RouterOS provisioning, remote router management and alerting systems. Previously at Levenza, built backend services and AI-agent integrations spanning device sessions, email attachments and workflow reliability.",
    skills: [
      { label: "Languages and runtime", items: ["TypeScript", "JavaScript", "Python", "Node.js", "Bun"] },
      { label: "APIs and data", items: ["Hono", "Express.js", "Drizzle", "Prisma", "PostgreSQL", "Redis", "Supabase", "Firebase"] },
      { label: "Auth and services", items: ["Better Auth", "Vercel AI SDK", "Stripe", "Paddle", "Resend"] },
      { label: "Infrastructure and tests", items: ["Docker", "Coolify", "Cloudflare Workers", "Infisical", "Vitest", "Playwright"] },
    ],
    bullets: {
      wispkit: ["networking", "platform"],
      levenza: ["sessions", "attachments", "reliability"],
      genztechies: ["delivery"],
      brimble: ["integrations"],
      yusra: ["delivery", "fullstack"],
      terrahaptix: [],
      chimoney: ["payments", "collaboration"],
      goalr: ["integrations"],
      aviato: [],
      scrim: ["integrations", "security"],
      earlybean: ["delivery"],
      cykmore: ["web"],
      buildbrothers: ["delivery"],
    },
    projects: ["wispkit", "silo", "kodo"],
  },
  {
    id: "frontend",
    label: "Frontend",
    title: "Software Engineer | Frontend Focus",
    description: "Emphasizes interfaces, React and Next.js, state and integrations.",
    summary: "Software engineer building web and desktop interfaces, open to new engineering roles and consulting. Currently building WispKit across web, mobile and desktop. Previously at Levenza, connected desktop chat and settings experiences to backend APIs and agent workflows, and led frontend delivery at Brimble with React, Next.js and TypeScript.",
    skills: [
      { label: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS"] },
      { label: "Frameworks", items: ["React", "Next.js", "Vue.js", "Nuxt.js", "React Native"] },
      { label: "UI and state", items: ["Tailwind CSS", "shadcn/ui", "Radix UI", "TanStack Query", "TanStack Table", "Zustand", "Zod", "Motion"] },
      { label: "Delivery and testing", items: ["Git", "GitHub", "Vercel", "Playwright", "Vitest"] },
    ],
    bullets: {
      wispkit: ["platform"],
      levenza: ["desktop", "sessions"],
      genztechies: ["delivery", "leadership"],
      brimble: ["delivery", "integrations"],
      yusra: ["web", "delivery"],
      terrahaptix: [],
      chimoney: ["payments"],
      goalr: ["delivery"],
      aviato: [],
      scrim: ["delivery", "integrations"],
      earlybean: ["delivery"],
      cykmore: ["web"],
      buildbrothers: ["delivery"],
    },
    projects: ["wispkit", "penter", "kodo"],
  },
  {
    id: "mobile",
    label: "Mobile",
    title: "Software Engineer | Mobile Development",
    description: "Emphasizes React Native, Expo, device integrations and app releases.",
    summary: "Mobile software engineer building React Native and Expo applications with TypeScript, open to new engineering roles and consulting. Currently building and shipping WispKit on Google Play, and previously sole mobile developer for Scrim, Goalr and EarlyBean with iOS and Android releases across payments, wallets and health integrations.",
    skills: [
      { label: "Core", items: ["TypeScript", "JavaScript", "React Native", "Expo"] },
      { label: "App development", items: ["EAS", "React Navigation", "Reanimated", "Skia", "Zustand", "TanStack Query"] },
      { label: "Device and delivery", items: ["Biometric authentication", "Secure storage", "Push notifications", "OTA updates", "App Store", "Google Play"] },
      { label: "Services and testing", items: ["Firebase", "Supabase", "Better Auth", "Node.js", "Vitest"] },
    ],
    bullets: {
      wispkit: ["mobile", "platform"],
      levenza: ["desktop"],
      genztechies: ["leadership"],
      brimble: ["integrations"],
      yusra: ["mobile", "delivery"],
      terrahaptix: [],
      chimoney: ["payments"],
      goalr: ["delivery", "integrations"],
      aviato: [],
      scrim: ["delivery", "security", "integrations"],
      earlybean: ["delivery"],
      cykmore: ["web"],
      buildbrothers: ["delivery"],
    },
    projects: ["wispkit", "silo", "kodo"],
  },
];

export function resumePath(id: string) {
  return `/resume/${id}.pdf`;
}
