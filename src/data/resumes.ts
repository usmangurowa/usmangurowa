export type ResumeBulletRef = string | { text: string };

export type ResumeVariant = {
  id: string;
  label: string;
  title: string;
  description: string;
  summary: string;
  skills: { label: string; items: string[] }[];
  featuredWork: string[];
  bullets: Record<string, ResumeBulletRef[]>;
  earlierExperience: string;
  projects: string[];
};

export const resumes: ResumeVariant[] = [
  {
    id: "product",
    label: "Full-Stack Product",
    title: "Full-Stack Product Engineer (TypeScript / React / AI)",
    description:
      "Primary 1-page résumé for B2B SaaS, fintech, and startup product engineering roles, leading with end-to-end product ownership, backend systems, payments, and AI workflows.",
    summary:
      "Full-Stack Product Engineer with 5+ years shipping production web, mobile, desktop, and backend systems in TypeScript, React, Next.js, React Native, Node.js, and PostgreSQL. Founder & sole engineer of WispKit (SaaS + Google Play app) and previously Software Engineer at Levenza shipping agentic AI workflows, session security, and Slack/Teams integrations.",
    skills: [
      { label: "Core Stack", items: ["TypeScript", "JavaScript", "Python", "React", "Next.js", "React Native", "Expo", "Tailwind CSS"] },
      { label: "Backend & Data", items: ["Node.js", "Bun", "Hono", "PostgreSQL", "Redis", "Drizzle", "Prisma", "Supabase", "Better Auth"] },
      { label: "AI & Workflows", items: ["Claude Code", "Vercel AI SDK", "Anthropic", "Gemini", "OpenRouter", "Temporal", "Braintrust", "Agent Observability"] },
      { label: "Payments & Infra", items: ["Stripe", "Paddle", "Docker", "Linux", "WireGuard", "Electron", "Cloudflare Workers", "Sentry", "Vitest", "Playwright"] },
    ],
    featuredWork: ["wispkit", "levenza", "brimble", "yusra", "chimoney", "scrim"],
    bullets: {
      wispkit: ["platform", "networking"],
      levenza: ["attachments", "reliability", "desktop"],
      brimble: ["delivery", "integrations"],
      yusra: ["fullstack"],
      chimoney: ["payments"],
      scrim: ["delivery", "security"],
    },
    earlierExperience:
      "Goalr (Mobile Engineer, 2023–2024: iOS/Android app syncing Apple Health, Strava, Garmin & Google Fit) · GenzTechies (Engineering Lead, 2022–2025) · EarlyBean, Cykmore & BuildBrothers (2021–2023)",
    projects: ["silo", "kodo"],
  },
  {
    id: "ai",
    label: "AI-Native Full-Stack",
    title: "AI-Native Full-Stack Engineer (TypeScript / Agent Workflows / Systems)",
    description:
      "1-page résumé for AI-first startups and developer-tool teams, leading with production AI agents, Slack/Teams integrations, monitoring and testing, and backend reliability.",
    summary:
      "AI-Native Full-Stack Engineer building agentic AI features, backend services, and TypeScript products since 2021. At Levenza, taught a production AI agent to handle attachments in Slack/Teams and added the monitoring and replay tests that caught failures early; now building WispKit: a router-diagnosis agent that asks before it acts, a self-hosted WireGuard network, and web, Electron, and Android apps.",
    skills: [
      { label: "AI & Agents", items: ["Agentic AI", "Claude Code", "Vercel AI SDK", "Anthropic", "Gemini", "OpenRouter", "Temporal", "Braintrust", "Workflow Replay", "Failure Telemetry"] },
      { label: "Backend & APIs", items: ["TypeScript", "Python", "Node.js", "Bun", "Hono", "PostgreSQL", "Redis", "Drizzle", "Prisma", "Better Auth"] },
      { label: "Product Surfaces", items: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS", "TanStack Query", "Slack & Teams APIs"] },
      { label: "Infra & Quality", items: ["Docker", "Linux", "WireGuard", "Electron", "Coolify", "Cloudflare Workers", "Sentry", "Vitest", "Playwright"] },
    ],
    featuredWork: ["wispkit", "levenza", "brimble", "yusra", "chimoney", "scrim"],
    bullets: {
      wispkit: ["agent", "networking", "platform"],
      levenza: ["attachments", "reliability", "sessions", "desktop"],
      brimble: ["integrations"],
      yusra: ["fullstack"],
      chimoney: ["payments"],
      scrim: ["integrations"],
    },
    earlierExperience:
      "Goalr (Mobile Engineer, 2023–2024: synced Apple Health, Strava, Garmin & Google Fit) · GenzTechies (Engineering Lead, 2022–2025) · EarlyBean & Cykmore (2022–2023) · BuildBrothers (2021–2022)",
    projects: ["kodo", "silo"],
  },
  {
    id: "mobile",
    label: "Mobile & Full-Stack",
    title: "Mobile & Full-Stack Engineer (React Native / Expo / TypeScript)",
    description:
      "1-page résumé for React Native, Expo, and cross-platform mobile roles, leading with App Store and Google Play launches, device integrations, wallets, and full-stack backend ownership.",
    summary:
      "Mobile & Full-Stack Engineer with 5+ years shipping production React Native, Expo, and TypeScript apps to the App Store and Google Play alongside Next.js and Node.js backends. Built and shipped WispKit on Google Play, led solo mobile launches at Scrim, Goalr, and EarlyBean, and delivered mobile/web payment flows at Chimoney and Yusra.",
    skills: [
      { label: "Mobile & Native", items: ["React Native", "Expo", "EAS", "Reanimated", "Skia", "Biometric Auth", "Secure Storage", "OTA Updates", "App Store & Play"] },
      { label: "Web & State", items: ["TypeScript", "JavaScript", "React", "Next.js", "Zustand", "TanStack Query", "Tailwind CSS"] },
      { label: "Backend & AI", items: ["Node.js", "Hono", "PostgreSQL", "Supabase", "Firebase", "Drizzle", "Better Auth", "Vercel AI SDK"] },
      { label: "Delivery & Tests", items: ["Docker", "Electron", "WireGuard", "Sentry", "Push Notifications", "Stripe", "Vitest", "Playwright"] },
    ],
    featuredWork: ["wispkit", "levenza", "yusra", "chimoney", "goalr", "scrim"],
    bullets: {
      wispkit: ["mobile", "platform"],
      levenza: ["desktop", "sessions"],
      yusra: ["mobile", "fullstack"],
      chimoney: ["payments"],
      goalr: ["delivery", "integrations"],
      scrim: ["delivery", "security"],
    },
    earlierExperience:
      "Brimble (Software Engineer, 2022–2025: Next.js hosting platform & OAuth integrations) · EarlyBean (Sole Mobile Engineer, 2022–2023) · GenzTechies (Engineering Lead, 2022–2025) · Cykmore & BuildBrothers (2021–2023)",
    projects: ["silo", "kodo"],
  },
];

export function resumePath(id: string) {
  return `/resume/${id}.pdf`;
}
