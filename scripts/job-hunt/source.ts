import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { syncObsidianIndex, syncObsidianNote } from "./obsidian";
import { activePhase, getDueFollowUps, getTodayCounts, JOB_SEARCH_DIR, loadPipeline, todayIso } from "./pipeline";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const DIGESTS_DIR = path.join(JOB_SEARCH_DIR, "digests");

type AlgoliaStory = {
  objectID: string;
  title: string;
  created_at: string;
  num_comments: number;
};

type AlgoliaComment = {
  objectID: string;
  author: string;
  comment_text: string;
  created_at: string;
  parent_id: number;
  story_id: number;
};

type ScoredLead = {
  id: string;
  headline: string;
  score: number;
  remoteFit: "global" | "remote" | "us-restricted";
  matchedTags: string[];
  emails: string[];
  urls: string[];
  ageHours: number;
  hnUrl: string;
  excerpt: string;
};

function stripHtml(html: string): string {
  return html
    .replace(/<p>/gi, "\n")
    .replace(/<a\s+[^>]*href="([^"]+)"[^>]*>.*?<\/a>/gi, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, "/")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function getFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) return undefined;
  return args[index + 1];
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: { "User-Agent": "usmangurowa-job-hunt-cli/1.0" },
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} from ${url}`);
  return response.json() as Promise<T>;
}

const SIGNAL_RULES: { label: string; regex: RegExp; weight: number }[] = [
  { label: "TypeScript", regex: /\btypescript\b|\bts\b/i, weight: 3 },
  { label: "React/Next.js", regex: /\breact\b|\bnext\.?js\b/i, weight: 2 },
  { label: "React Native/Expo", regex: /\breact\s*native\b|\bexpo\b/i, weight: 3 },
  { label: "AI/Agents/LLM", regex: /\b(ai|llm|agent|agentic|mcp|rag|evals?|anthropic|claude|openai|gemini)\b/i, weight: 4 },
  { label: "Node/Postgres", regex: /\b(node\.?js|hono|postgres|postgresql|supabase|drizzle|prisma)\b/i, weight: 2 },
  { label: "Full-Stack/Product", regex: /\b(full[\s-]?stack|product\s+engineer|founding\s+engineer)\b/i, weight: 3 },
  { label: "Fintech/Payments", regex: /\b(fintech|payments?|billing|stripe|wallet|saas)\b/i, weight: 2 },
  { label: "Contract/Consulting", regex: /\b(contract|contractor|consulting|freelance)\b/i, weight: 2 },
];

function scoreComment(comment: AlgoliaComment, nowMs: number): ScoredLead | null {
  if (!comment.comment_text) return null;
  const text = stripHtml(comment.comment_text);
  const firstLine = text.split("\n")[0]?.slice(0, 140) ?? "Untitled";

  // Filter out candidate self-posts ("Who wants to be hired?" style comments posted in Who is Hiring).
  if (/^(location:|seeking\s+work|for\s+hire)/i.test(firstLine) || /\bwilling\s+to\s+relocate\s*:/i.test(text.slice(0, 260))) {
    return null;
  }

  // Require remote signal and reject onsite/hybrid-only headlines (even if "(hybrid: remote most of week)").
  const headlineHasRemote = /\b(remote|worldwide|anywhere|distributed)\b/i.test(firstLine);
  const headlineExplicitOrRemote = /\b(or\s+remote|remote\s+ok|remote\s+optional)\b/i.test(firstLine);
  const headlineIsOnsiteOrHybrid = /\b(onsite|on-site|in-person|hybrid)\b/i.test(firstLine) && !headlineExplicitOrRemote;
  if (headlineIsOnsiteOrHybrid) return null;
  if (!headlineHasRemote && !/\bfully\s+remote\b|\b100%\s+remote\b|\bremote[\s-]first\b/i.test(text)) {
    return null;
  }

  const headChunk = `${firstLine}\n${text.slice(0, 350)}`;
  const headlineGeoLocked =
    /\b(?:us[\s-]only|usa[\s-]only|us\s+remote\s+only|united\s+states\s+only|us\s+work\s+authorization|us\s+citizens?\s+only|north\s+america\s+only|(?:los\s+angeles|san\s+francisco|nyc|new\s+york|london|sf)\s+only)\b|\bremote\s*\(\s*(?:us|usa|uk(?:\s+only)?|india|germany|canada|us\s*\/\s*canada)\s*\)/i.test(
      headChunk,
    );
  const globalFriendly =
    /\b(?:worldwide|almost\s+anywhere|anywhere|emea|africa|utc\s*[+-]?\s*[0-2]|async[\s-]first|international\s+remote)\b|\bremote\s*\(\s*(?:global|worldwide|anywhere|emea|europe\/africa)\s*\)/i.test(
      headChunk,
    );

  let score = globalFriendly ? 4 : 1;
  if (headlineGeoLocked) score -= 5;

  const matchedTags: string[] = [];
  for (const rule of SIGNAL_RULES) {
    if (rule.regex.test(text)) {
      score += rule.weight;
      matchedTags.push(rule.label);
    }
  }
  if (matchedTags.length < 2) return null;

  const emails = Array.from(new Set(text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) ?? []));
  if (emails.length) score += 2; // Direct founder/hiring-manager email bonus.

  const urls = Array.from(new Set(text.match(/https?:\/\/[^\s)>,]+/g) ?? [])).slice(0, 4);
  const ageHours = Math.max(0, Math.round((nowMs - Date.parse(comment.created_at)) / 3_600_000));
  if (ageHours <= 48) score += 2;

  return {
    id: comment.objectID,
    headline: firstLine,
    score,
    remoteFit: headlineGeoLocked ? "us-restricted" : globalFriendly ? "global" : "remote",
    matchedTags,
    emails,
    urls,
    ageHours,
    hnUrl: `https://news.ycombinator.com/item?id=${comment.objectID}`,
    excerpt: text.replace(/\s+/g, " ").slice(0, 260),
  };
}

export async function scanHackerNews({
  monthQuery,
  limit = 20,
  excludeUsOnly = true,
}: {
  monthQuery?: string;
  limit?: number;
  excludeUsOnly?: boolean;
} = {}) {
  const storySearch = await fetchJson<{ hits: AlgoliaStory[] }>(
    "https://hn.algolia.com/api/v1/search_by_date?tags=story,author_whoishiring&query=Who%20is%20hiring&hitsPerPage=12",
  );
  const stories = storySearch.hits.filter((hit) => /^Ask HN:\s*Who is hiring\?/i.test(hit.title));
  const target = monthQuery
    ? stories.find((s) => s.title.toLowerCase().includes(monthQuery.toLowerCase())) ?? stories[0]
    : stories[0];
  if (!target) throw new Error('Could not locate an "Ask HN: Who is hiring?" thread via Algolia.');

  const storyId = Number(target.objectID);
  const comments: AlgoliaComment[] = [];
  for (let page = 0; page < 3; page++) {
    const res = await fetchJson<{ hits: AlgoliaComment[]; nbPages: number }>(
      `https://hn.algolia.com/api/v1/search_by_date?tags=comment,story_${storyId}&hitsPerPage=500&page=${page}`,
    );
    comments.push(...res.hits.filter((c) => c.parent_id === storyId));
    if (page + 1 >= res.nbPages) break;
  }

  const nowMs = Date.now();
  const leads = comments
    .map((c) => scoreComment(c, nowMs))
    .filter((lead): lead is ScoredLead => lead !== null)
    .filter((lead) => (!excludeUsOnly || lead.remoteFit !== "us-restricted"))
    .sort((a, b) => b.score - a.score || a.ageHours - b.ageHours)
    .slice(0, limit);

  return { story: target, totalTopLevel: comments.length, leads };
}

export function buildUncrowdedChannelPack() {
  const gWeek = (q: string) => `https://www.google.com/search?q=${encodeURIComponent(q)}&tbs=qdr:w`;
  const gDay = (q: string) => `https://www.google.com/search?q=${encodeURIComponent(q)}&tbs=qdr:d`;

  return [
    {
      group: "Direct ATS Google Searches (Past Week — Beat LinkedIn by Days)",
      links: [
        { label: "Ashby · Full-Stack / Product (Remote, Past Week)", url: gWeek('site:jobs.ashbyhq.com ("full stack" OR "product engineer") "remote" ("TypeScript" OR "React" OR "Next.js")') },
        { label: "Ashby · AI-Native Engineer (Remote, Past Week)", url: gWeek('site:jobs.ashbyhq.com ("AI engineer" OR "agent" OR "LLM") "TypeScript" "remote"') },
        { label: "Lever · Full-Stack / Product (Remote, Past Week)", url: gWeek('site:jobs.lever.co ("full stack" OR "product engineer") "remote" ("TypeScript" OR "React")') },
        { label: "Greenhouse · Full-Stack / Product (Remote, Past Week)", url: gWeek('site:boards.greenhouse.io ("full stack" OR "product engineer") "remote" ("TypeScript" OR "React")') },
        { label: "All 3 ATS · React Native / Expo (Remote, Past Week)", url: gWeek('(site:jobs.ashbyhq.com OR site:jobs.lever.co OR site:boards.greenhouse.io) ("React Native" OR "Expo") "TypeScript" "remote"') },
        { label: "All 3 ATS · Ultra-Fresh Full-Stack + AI (Past 24h)", url: gDay('(site:jobs.ashbyhq.com OR site:jobs.lever.co OR site:boards.greenhouse.io) ("product engineer" OR "full stack") ("TypeScript" OR "AI") "remote"') },
      ],
    },
    {
      group: "LinkedIn Posts (Not Jobs Tab — Direct CTO/Founder Roles)",
      links: [
        {
          label: "LinkedIn Posts · Past 24h (DM/Email Founders)",
          url: `https://www.linkedin.com/search/results/content/?datePosted=%22past-24h%22&keywords=${encodeURIComponent('"hiring" AND ("full stack" OR "product engineer") AND ("DM me" OR "email me")')}&sortBy=%22date_posted%22`,
        },
        {
          label: "LinkedIn Posts · Past Week (AI / TypeScript Founding Roles)",
          url: `https://www.linkedin.com/search/results/content/?datePosted=%22past-week%22&keywords=${encodeURIComponent('"hiring" AND ("AI engineer" OR "founding engineer" OR "product engineer") AND "TypeScript" AND "remote"')}&sortBy=%22date_posted%22`,
        },
      ],
    },
    {
      group: "X (Twitter) Live Founder Announcements",
      links: [
        {
          label: "X Latest · Hiring Product / Full-Stack Engineer Remote",
          url: `https://x.com/search?q=${encodeURIComponent('"hiring" ("product engineer" OR "full stack" OR "founding engineer") "remote" -filter:retweets')}&f=live`,
        },
        {
          label: "X Latest · Hiring TypeScript / AI / Expo Engineer",
          url: `https://x.com/search?q=${encodeURIComponent('"hiring" ("TypeScript" OR "Expo" OR "AI engineer") ("DM" OR "email") -filter:retweets')}&f=live`,
        },
      ],
    },
    {
      group: "Startup & Global Remote Boards (High Signal, Distributed Friendly)",
      links: [
        { label: "YC Work at a Startup (Remote Full-Stack / AI)", url: "https://www.workatastartup.com/jobs" },
        { label: "Wellfound (Remote Full-Stack & Startup Roles)", url: "https://wellfound.com/jobs" },
        { label: "Arc.dev (Global Remote Outside US/EU)", url: "https://arc.dev/remote-jobs" },
        { label: "Welcome to the Jungle / Otta", url: "https://app.welcometothejungle.com/" },
        { label: "We Work Remotely (Full-Stack Programming)", url: "https://weworkremotely.com/categories/remote-full-stack-programming-jobs" },
      ],
    },
  ];
}

function renderHnMarkdown(result: Awaited<ReturnType<typeof scanHackerNews>>): string {
  const lines = [
    `# HN "Who is Hiring?" Lead Digest (${todayIso()})`,
    "",
    `- **Thread:** [${result.story.title}](https://news.ycombinator.com/item?id=${result.story.objectID})`,
    `- **Scanned:** ${result.totalTopLevel} top-level job posts · **Top Remote-Eligible Matches:** ${result.leads.length}`,
    "",
  ];
  result.leads.forEach((lead, idx) => {
    const fresh = lead.ageHours <= 48 ? " · **<48h FRESH**" : ` · ${Math.round(lead.ageHours / 24)}d ago`;
    lines.push(`### ${idx + 1}. ${lead.headline}`);
    lines.push(
      `- **Score:** ${lead.score} · **Remote:** ${lead.remoteFit}${fresh} · **Signals:** ${lead.matchedTags.join(", ")}`,
    );
    if (lead.emails.length) lines.push(`- **Direct Email:** ${lead.emails.join(", ")}`);
    if (lead.urls.length) lines.push(`- **Links:** ${lead.urls.join(" · ")}`);
    lines.push(`- **HN Post:** ${lead.hnUrl}`);
    lines.push(`- **Excerpt:** ${lead.excerpt}...`);
    lines.push("");
  });
  return lines.join("\n");
}

function renderChannelsMarkdown(): string {
  const pack = buildUncrowdedChannelPack();
  const lines = [
    `# Uncrowded Sourcing Channels (${todayIso()})`,
    "",
    "Run these daily before touching generic job boards. Apply within **48 hours** of posting and log every lead via `pnpm jobs:pipeline add`.",
    "",
  ];
  for (const section of pack) {
    lines.push(`## ${section.group}`, "");
    for (const link of section.links) {
      lines.push(`- [${link.label}](${link.url})`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

async function cmdHn(args: string[]) {
  const monthQuery = getFlag(args, "--month");
  const limit = Number(getFlag(args, "--limit") ?? 20);
  const excludeUsOnly = !args.includes("--include-us-only");
  const today = todayIso();

  console.log(`Scanning HN "Who is Hiring?"${monthQuery ? ` (${monthQuery})` : ""}...`);
  const result = await scanHackerNews({ monthQuery, limit, excludeUsOnly });
  const markdown = renderHnMarkdown(result);
  await fs.mkdir(DIGESTS_DIR, { recursive: true });
  const outPath = path.join(DIGESTS_DIR, `hn-${today}.md`);
  await fs.writeFile(outPath, markdown, "utf8");
  const obsidianPath = await syncObsidianNote(
    `notes/digests/hn-${today}.md`,
    { title: `HN Who is Hiring Digest (${today})`, status: "building", updated: today, tags: ["job-hunt", "hn", "digest"] },
    markdown,
  );
  const pipeline = await loadPipeline();
  await syncObsidianIndex({
    updated: today,
    phaseName: activePhase(today).name,
    totalTracked: pipeline.entries.length,
    dueFollowUps: getDueFollowUps(pipeline, today).length,
  });

  console.log(`Thread: ${result.story.title} (${result.totalTopLevel} top-level posts)`);
  console.log(`Saved full digest to: ${path.relative(ROOT, outPath)}`);
  if (obsidianPath) console.log(`Synced to Obsidian: ${obsidianPath}`);
  console.log("");
  result.leads.slice(0, 10).forEach((lead, i) => {
    const emailNote = lead.emails.length ? ` | email: ${lead.emails[0]}` : "";
    console.log(`${i + 1}. [score ${lead.score} · ${lead.remoteFit}] ${lead.headline}`);
    console.log(`   Tags: ${lead.matchedTags.join(", ")}${emailNote}`);
    console.log(`   ${lead.hnUrl}`);
  });
}

async function cmdChannels() {
  const today = todayIso();
  const markdown = renderChannelsMarkdown();
  await fs.mkdir(DIGESTS_DIR, { recursive: true });
  const outPath = path.join(DIGESTS_DIR, `channels-${today}.md`);
  await fs.writeFile(outPath, markdown, "utf8");
  const obsidianPath = await syncObsidianNote(
    `notes/digests/channels-${today}.md`,
    { title: `Uncrowded Sourcing Channels (${today})`, status: "building", updated: today, tags: ["job-hunt", "sourcing"] },
    markdown,
  );
  console.log(`Saved fresh channel search pack to: ${path.relative(ROOT, outPath)}`);
  if (obsidianPath) console.log(`Synced to Obsidian: ${obsidianPath}`);
  console.log("");
  for (const section of buildUncrowdedChannelPack()) {
    console.log(section.group);
    for (const link of section.links) {
      console.log(`  - ${link.label}\n    ${link.url}`);
    }
  }
}

async function cmdDaily(args: string[]) {
  const today = todayIso();
  const phase = activePhase(today);
  const pipeline = await loadPipeline();
  const counts = getTodayCounts(pipeline, today);
  const due = getDueFollowUps(pipeline, today);
  const monthQuery = getFlag(args, "--month");

  let hnSection = "_HN scan skipped (network unavailable)._";
  let hnCount = 0;
  try {
    const result = await scanHackerNews({ monthQuery, limit: 15, excludeUsOnly: true });
    hnCount = result.leads.length;
    hnSection = renderHnMarkdown(result).replace(/^# /, "## ");
  } catch (error) {
    hnSection = `_HN scan failed: ${error instanceof Error ? error.message : String(error)}_`;
  }

  const lines = [
    `# Daily Job-Hunt War Room Digest (${today})`,
    "",
    `## Active Phase & Quotas`,
    `- **Phase:** ${phase.name}`,
    `- **Focus:** ${phase.focus}`,
    `- **Today's Progress:** Direct ATS ${counts.ats}/${phase.quotas.ats} · Outreach ${counts.outreach}/${phase.quotas.outreach} · Follow-ups ${counts.followups}/${phase.quotas.followups}`,
    "",
    `## Due Follow-Ups (${due.length})`,
    ...(due.length
      ? due.map(
          (item) =>
            `- **${item.stage}** (${item.overdueDays > 0 ? `${item.overdueDays}d overdue` : "due today"}): **${item.entry.company}** (${item.entry.role}) · ${item.entry.contactPerson || "Hiring lead"} ${item.entry.contactInfo ? `<${item.entry.contactInfo}>` : ""} · \`pnpm jobs:pipeline followup ${item.entry.id}\``,
        )
      : ["- None due today."]),
    "",
    renderChannelsMarkdown().replace(/^# /, "## ").replace(/^## /gm, "### ").replace(/^### Uncrowded/, "## Uncrowded"),
    "---",
    "",
    hnSection,
  ];
  const markdown = lines.join("\n");

  await fs.mkdir(DIGESTS_DIR, { recursive: true });
  const outPath = path.join(DIGESTS_DIR, `daily-${today}.md`);
  await fs.writeFile(outPath, markdown, "utf8");
  const obsidianPath = await syncObsidianNote(
    `notes/digests/daily-${today}.md`,
    { title: `Daily War-Room Digest (${today})`, status: "building", updated: today, tags: ["job-hunt", "daily", "digest"] },
    markdown,
  );
  await syncObsidianIndex({
    updated: today,
    phaseName: phase.name,
    totalTracked: pipeline.entries.length,
    dueFollowUps: due.length,
  });

  console.log(`Generated daily war-room digest: ${path.relative(ROOT, outPath)}`);
  if (obsidianPath) console.log(`Synced to Obsidian: ${obsidianPath}`);
  console.log(`  Phase: ${phase.name}`);
  console.log(`  Due follow-ups: ${due.length} | Top remote HN leads: ${hnCount}`);
}

async function main() {
  const args = process.argv.slice(2).filter((a) => a !== "--");
  const cmd = args[0] ?? "daily";
  const rest = args.slice(1);
  switch (cmd) {
    case "hn":
      await cmdHn(rest);
      break;
    case "channels":
      await cmdChannels();
      break;
    case "daily":
      await cmdDaily(rest);
      break;
    default:
      console.log(`Job-Hunt Sourcing CLI

Commands:
  pnpm jobs:source daily [--month "January 2027"]   Run live HN scan + ATS/social links + follow-up briefing
  pnpm jobs:source hn [--month "December 2026"] [--limit 25] [--include-us-only]
  pnpm jobs:source channels                         Generate fresh Ashby/Lever/Greenhouse/LinkedIn/X search URLs`);
      if (cmd !== "--help" && cmd !== "-h") process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
