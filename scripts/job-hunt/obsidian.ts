import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const DEFAULT_DOCS_VAULT = "/Users/usmangurowa/code/docs";

export type ObsidianFrontMatter = {
  title: string;
  status: "draft" | "review" | "approved" | "building" | "shipped" | "parked";
  updated: string;
  owner?: string;
  tags?: string[];
};

export function resolveObsidianJobHuntDir(): string | null {
  if (process.env.OBSIDIAN_JOB_HUNT_DIR) {
    return path.resolve(process.env.OBSIDIAN_JOB_HUNT_DIR);
  }
  if (existsSync(DEFAULT_DOCS_VAULT)) {
    return path.join(DEFAULT_DOCS_VAULT, "job-hunt");
  }
  return null;
}

export function formatObsidianDoc(meta: ObsidianFrontMatter, body: string): string {
  const fmLines = [
    "---",
    `title: ${meta.title}`,
    `status: ${meta.status}`,
    `owner: ${meta.owner ?? "Usman Hassan"}`,
    `updated: ${meta.updated}`,
  ];
  if (meta.tags?.length) {
    fmLines.push(`tags: [${meta.tags.join(", ")}]`);
  }
  fmLines.push("---", "", "");
  return `${fmLines.join("\n")}${body.trimStart().replace(/\s*$/, "\n")}`;
}

export async function syncObsidianNote(
  relativePath: string,
  meta: ObsidianFrontMatter,
  body: string,
): Promise<string | null> {
  const baseDir = resolveObsidianJobHuntDir();
  if (!baseDir) return null;
  const target = path.join(baseDir, relativePath);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, formatObsidianDoc(meta, body), "utf8");
  return target;
}

export async function listObsidianDigests(): Promise<string[]> {
  const baseDir = resolveObsidianJobHuntDir();
  if (!baseDir) return [];
  const digestsDir = path.join(baseDir, "notes", "digests");
  try {
    const files = await fs.readdir(digestsDir);
    return files
      .filter((name) => name.endsWith(".md"))
      .sort()
      .reverse();
  } catch {
    return [];
  }
}

export async function syncObsidianIndex({
  updated,
  phaseName,
  totalTracked,
  dueFollowUps,
}: {
  updated: string;
  phaseName: string;
  totalTracked: number;
  dueFollowUps: number;
}): Promise<string | null> {
  const digests = await listObsidianDigests();
  const digestLinks = digests.length
    ? digests.slice(0, 7).map((name) => `- [${name.replace(/\.md$/, "")}](notes/digests/${name})`)
    : ["- *(Run `pnpm jobs:source daily` to generate today's war-room digest)*"];

  const body = `# Job Hunt (Dec 2026 – Jan 2027)

Aggressive 6-week job-hunt campaign targeting remote **Full-Stack Product Engineer (TypeScript / React / AI)**, **AI-Native Full-Stack Engineer**, and **Mobile & Full-Stack Engineer** roles (plus scoped 30–60 day Q1 contracts).

Synced automatically from \`usmangurowa/usmangurowa\` CLI workflows (\`pnpm jobs:init\`, \`pnpm jobs:pipeline\`, \`pnpm jobs:source\`) and accessible to agents via the \`obsidian\` MCP server (\`docs\` vault).

## Current Snapshot (${updated})

- **Active Phase:** ${phaseName}
- **Pipeline Tracked:** ${totalTracked} · **Due Follow-Ups:** ${dueFollowUps}
- **Live Portfolio & 1-Page ATS PDFs:** \`https://usmangurowa.dev\` (\`product.pdf\`, \`ai.pdf\`, \`mobile.pdf\`)

## Runbooks

- [Six-Week Battle Plan](runbooks/six-week-battle-plan.md) — Phase 1–4 execution checklist, daily operating commands, and loose ends
- [LinkedIn & GitHub 30-Second Audit](runbooks/linkedin-and-github-audit.md) — copy-paste LinkedIn headline/About and 4-pinned-repo README standard

## Notes & Playbooks

- [Pipeline Tracker](notes/pipeline.md) — live CRM table, daily quota progress, and Day 4 / Day 10 follow-ups (auto-synced)
- [Portfolio & Resume Rebuild](notes/portfolio-rebuild.md) — positioning shifts, 3 case studies, 1-page ATS PDF specs, and workflow map
- [Cold Outreach & Follow-Up Templates](notes/outreach-templates.md) — <5-sentence founder/CTO emails, contract wedge, HN reply, Day 4 & Day 10 value notes
- [75-Second Loom Walkthrough Scripts](notes/loom-walkthrough-scripts.md) — WispKit, Levenza, and Scrim & Chimoney walkthrough scripts
- [Two-Minute Interview Narratives](notes/two-minute-narratives.md) — spoken scripts for hardest system shipped and daily AI workflow

## Daily War-Room Digests

${digestLinks.join("\n")}
`;

  return syncObsidianNote(
    "README.md",
    {
      title: "Job Hunt (Dec 2026 – Jan 2027)",
      status: "building",
      updated,
      tags: ["job-hunt", "career", "portfolio"],
    },
    body,
  );
}
