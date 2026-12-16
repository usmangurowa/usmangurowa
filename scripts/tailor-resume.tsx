import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { career } from "../src/data/career";
import { resumes, type ResumeBulletRef, type ResumeVariant } from "../src/data/resumes";
import { bulletText } from "../src/lib/pdf/data";
import { renderSingleResume } from "../src/lib/pdf/generate";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const JOB_SEARCH_DIR = path.join(ROOT, ".job-search");
const TAILOR_DIR = path.join(JOB_SEARCH_DIR, "tailor");
const OUT_DIR = path.join(JOB_SEARCH_DIR, "resumes");

type TailorSpec = {
  slug: string;
  company: string;
  role: string;
  base: "product" | "ai" | "mobile";
  title?: string;
  summary?: string;
  skills?: { label: string; items: string[] }[];
  featuredWork?: string[];
  bullets?: Record<string, ResumeBulletRef[]>;
  earlierExperience?: string;
  projects?: string[];
  jdKeywords?: string[];
};

const KNOWN_TECH_KEYWORDS = [
  "TypeScript", "JavaScript", "Python", "React", "Next.js", "React Native", "Expo",
  "Node.js", "Bun", "Hono", "Express", "PostgreSQL", "Postgres", "Redis", "Prisma",
  "Drizzle", "Supabase", "Firebase", "GraphQL", "REST", "Webhooks", "Queues",
  "Temporal", "LLM", "AI SDK", "Vercel AI SDK", "Anthropic", "Claude", "OpenAI",
  "Gemini", "OpenRouter", "RAG", "MCP", "Tool Calling", "Agent", "Agents", "Agentic",
  "Eval", "Evals", "Evaluation", "Braintrust", "Observability", "Telemetry",
  "Stripe", "Paddle", "Payments", "Billing", "Multi-tenant", "Auth", "OAuth",
  "Better Auth", "Docker", "Kubernetes", "AWS", "Cloudflare", "Vercel", "Sentry",
  "Playwright", "Vitest", "Testing", "CI/CD", "Tailwind", "TanStack", "Zustand",
  "Slack", "Microsoft Teams", "iOS", "Android", "OTA", "Mobile", "Desktop",
];

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function getFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) return undefined;
  return args[index + 1];
}

function hasFlag(args: string[], name: string): boolean {
  return args.includes(name);
}

function findBase(baseId: string): ResumeVariant {
  const found = resumes.find((item) => item.id === baseId);
  if (!found) {
    throw new Error(`Unknown base variant "${baseId}". Choose one of: ${resumes.map((r) => r.id).join(", ")}`);
  }
  return structuredClone(found);
}

function auditKeywords(plainText: string, keywords: string[]) {
  const lower = plainText.toLowerCase();
  const matched: string[] = [];
  const missing: string[] = [];
  for (const kw of keywords) {
    const clean = kw.trim();
    if (!clean) continue;
    if (lower.includes(clean.toLowerCase())) matched.push(clean);
    else missing.push(clean);
  }
  const total = matched.length + missing.length;
  const pct = total ? Math.round((matched.length / total) * 100) : 100;
  return { matched, missing, pct, total };
}

function extractKeywordsFromJd(jdText: string): string[] {
  const found: string[] = [];
  for (const term of KNOWN_TECH_KEYWORDS) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i");
    if (regex.test(jdText)) found.push(term);
  }
  return found;
}

async function initSpec(args: string[]) {
  const rawSlug = getFlag(args, "--init");
  if (!rawSlug) throw new Error("Provide a slug: pnpm resume:tailor --init <company-role>");
  const slug = slugify(rawSlug);
  const baseId = (getFlag(args, "--base") ?? "product") as "product" | "ai" | "mobile";
  const base = findBase(baseId);
  const company = getFlag(args, "--company") ?? rawSlug;
  const role = getFlag(args, "--role") ?? base.title;
  const jdFile = getFlag(args, "--jd");
  const jdKeywords = jdFile ? extractKeywordsFromJd(await fs.readFile(jdFile, "utf8")) : [
    "TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "AI",
  ];

  // Expand the top 2 roles' bullets to editable inline text so tailoring the top 4 bullets is instant.
  const editableBullets: Record<string, ResumeBulletRef[]> = structuredClone(base.bullets);
  for (const jobId of base.featuredWork.slice(0, 2)) {
    const job = career.work.find((w) => w.id === jobId);
    if (!job) continue;
    editableBullets[jobId] = (base.bullets[jobId] ?? []).map((ref) => ({ text: bulletText(job, ref) }));
  }

  const spec: TailorSpec = {
    slug,
    company,
    role,
    base: baseId,
    title: role,
    summary: base.summary,
    skills: base.skills,
    featuredWork: base.featuredWork,
    bullets: editableBullets,
    earlierExperience: base.earlierExperience,
    projects: base.projects,
    jdKeywords,
  };

  await fs.mkdir(TAILOR_DIR, { recursive: true });
  const target = path.join(TAILOR_DIR, `${slug}.json`);
  await fs.writeFile(target, `${JSON.stringify(spec, null, 2)}\n`, "utf8");
  console.log(`Created tailoring spec: ${path.relative(ROOT, target)}`);
  console.log(`Edit top 4 bullets & skills to mirror the JD, then render:`);
  console.log(`  pnpm resume:tailor --spec ${path.relative(ROOT, target)}`);
}

async function renderSpec(specPath: string) {
  const resolved = path.isAbsolute(specPath) ? specPath : path.resolve(ROOT, specPath);
  const raw = JSON.parse(await fs.readFile(resolved, "utf8")) as TailorSpec;
  const base = findBase(raw.base ?? "product");
  const slug = slugify(raw.slug || `${raw.company}-${raw.role}`);

  const merged: ResumeVariant = {
    ...base,
    id: slug,
    label: `${raw.company} (${base.label})`,
    title: raw.title ?? base.title,
    summary: raw.summary ?? base.summary,
    skills: raw.skills ?? base.skills,
    featuredWork: raw.featuredWork ?? base.featuredWork,
    bullets: { ...base.bullets, ...(raw.bullets ?? {}) },
    earlierExperience: raw.earlierExperience ?? base.earlierExperience,
    projects: raw.projects ?? base.projects,
  };

  const { buffer, report } = await renderSingleResume({ variant: merged, allowCustomId: true });
  await fs.mkdir(OUT_DIR, { recursive: true });
  const pdfPath = path.join(OUT_DIR, `usman-hassan-${slug}.pdf`);
  await fs.writeFile(pdfPath, buffer);

  console.log(`Rendered tailored 1-page ATS PDF: ${path.relative(ROOT, pdfPath)}`);
  console.log(
    `Checks: ${report.pages} A4 page (${report.fillPercent}% height) · min ${report.minSize.toFixed(1)}pt · ${report.links} live links · tagged`,
  );

  if (raw.jdKeywords?.length) {
    const audit = auditKeywords(report.plainText, raw.jdKeywords);
    console.log(`ATS keyword coverage: ${audit.pct}% (${audit.matched.length}/${audit.total})`);
    if (audit.matched.length) console.log(`  Matched: ${audit.matched.join(", ")}`);
    if (audit.missing.length) console.log(`  Missing: ${audit.missing.join(", ")}`);
  }
}

async function auditJd(args: string[]) {
  const baseId = getFlag(args, "--base") ?? "product";
  const jdPath = getFlag(args, "--jd");
  if (!jdPath) throw new Error("Provide --jd <path-to-jd.txt>");
  const base = findBase(baseId);
  const jdText = await fs.readFile(jdPath, "utf8");
  const keywords = extractKeywordsFromJd(jdText);
  const { report } = await renderSingleResume({ variant: base });
  const audit = auditKeywords(report.plainText, keywords);
  console.log(`Base variant: ${base.id} (${base.title})`);
  console.log(`Detected JD keywords (${audit.total}): ${audit.pct}% covered`);
  if (audit.matched.length) console.log(`  Already covered: ${audit.matched.join(", ")}`);
  if (audit.missing.length) console.log(`  Gaps to mirror (if truthful): ${audit.missing.join(", ")}`);
}

function printHelp() {
  console.log(`JD-Tailored 1-Page ATS Resume Generator

Usage:
  pnpm resume:tailor --init <slug> [--base product|ai|mobile] [--company "Acme"] [--role "Full-Stack Product Engineer"] [--jd jd.txt]
  pnpm resume:tailor --spec .job-search/tailor/<slug>.json
  pnpm resume:tailor --audit --base product|ai|mobile --jd <path-to-jd.txt>

Outputs stay in gitignored .job-search/resumes/ and pass strict 1-page A4 ATS validation.`);
}

async function main() {
  const args = process.argv.slice(2).filter((arg) => arg !== "--");
  if (!args.length || hasFlag(args, "--help") || hasFlag(args, "-h")) {
    printHelp();
    return;
  }
  if (getFlag(args, "--init")) {
    await initSpec(args);
    return;
  }
  const specPath = getFlag(args, "--spec");
  if (specPath) {
    await renderSpec(specPath);
    return;
  }
  if (hasFlag(args, "--audit")) {
    await auditJd(args);
    return;
  }
  printHelp();
  process.exitCode = 1;
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
