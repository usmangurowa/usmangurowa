import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { syncObsidianIndex, syncObsidianNote } from "./obsidian";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
export const JOB_SEARCH_DIR = path.join(ROOT, ".job-search");
export const PIPELINE_JSON = path.join(JOB_SEARCH_DIR, "pipeline.json");
export const PIPELINE_MD = path.join(JOB_SEARCH_DIR, "pipeline.md");

export type Channel =
  | "ats-ashby"
  | "ats-lever"
  | "ats-greenhouse"
  | "hn"
  | "linkedin-post"
  | "x"
  | "wellfound"
  | "yc"
  | "arc"
  | "otta"
  | "wwr"
  | "cold-email"
  | "referral"
  | "contract-wedge";

export type ApplicationStatus =
  | "target"
  | "applied"
  | "outreach-sent"
  | "follow-up-1"
  | "follow-up-2"
  | "screen"
  | "interview"
  | "take-home"
  | "offer"
  | "rejected"
  | "ghosted";

export type PipelineEntry = {
  id: string;
  company: string;
  role: string;
  contactPerson: string;
  contactInfo: string;
  channel: Channel;
  url: string;
  postedDate?: string;
  appliedDate?: string;
  resumeVariant: "product" | "ai" | "mobile" | "custom";
  status: ApplicationStatus;
  followUp1Date?: string;
  followUp2Date?: string;
  lastTouchDate: string;
  notes: string;
  nextAction: string;
};

export type PipelineState = {
  updatedAt: string;
  entries: PipelineEntry[];
  activityLog: { date: string; kind: "ats" | "outreach" | "followup"; entryId: string; company: string }[];
};

const ATS_CHANNELS = new Set<Channel>(["ats-ashby", "ats-lever", "ats-greenhouse", "wellfound", "yc", "arc", "otta", "wwr"]);
const OUTREACH_CHANNELS = new Set<Channel>(["cold-email", "linkedin-post", "x", "hn", "referral", "contract-wedge"]);

export function todayIso(now = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export function daysBetween(startIso: string, endIso: string): number {
  const [y1, m1, d1] = startIso.split("-").map(Number);
  const [y2, m2, d2] = endIso.split("-").map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86_400_000);
}

export function activePhase(dateIso = todayIso()) {
  if (dateIso <= "2026-12-20") {
    return {
      name: "Phase 1: Rebuild Your Arsenal (Dec 16 – Dec 20)",
      quotas: { ats: 2, outreach: 3, followups: 0 },
      focus: "Lock positioning, ship 3 portfolio case studies + 75s Loom videos, polish 4 pinned GitHub repos, update LinkedIn.",
    };
  }
  if (dateIso <= "2026-12-31") {
    return {
      name: "Phase 2: Stealth Holiday Strike (Dec 21 – Dec 31)",
      quotas: { ats: 3, outreach: 6, followups: 2 },
      focus: "Mine Dec HN thread + daily Ashby/Lever/Greenhouse searches; send 5–8 value-first cold emails/DMs to recently funded founders/CTOs.",
    };
  }
  if (dateIso <= "2027-01-15") {
    return {
      name: "Phase 3: Peak Q1 Budget Surge (Jan 1 – Jan 15)",
      quotas: { ats: 5, outreach: 5, followups: 3 },
      focus: "Hit Jan 1 HN thread within 6 hours; run daily 5 tailored ATS + 5 direct founder outreaches + 3 follow-ups + warm referrals.",
    };
  }
  return {
    name: "Phase 4: Convert Interviews & Close (Jan 16 – Jan 31)",
    quotas: { ats: 3, outreach: 3, followups: 3 },
    focus: "Split daily hours between live technical screens/take-homes/system design and keeping top-of-funnel active until offer is signed.",
  };
}

export async function loadPipeline(): Promise<PipelineState> {
  try {
    return JSON.parse(await fs.readFile(PIPELINE_JSON, "utf8")) as PipelineState;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return { updatedAt: todayIso(), entries: [], activityLog: [] };
    }
    throw error;
  }
}

export async function savePipeline(state: PipelineState) {
  state.updatedAt = todayIso();
  const markdown = renderPipelineMarkdown(state);
  await fs.mkdir(JOB_SEARCH_DIR, { recursive: true });
  await fs.writeFile(PIPELINE_JSON, `${JSON.stringify(state, null, 2)}\n`, "utf8");
  await fs.writeFile(PIPELINE_MD, markdown, "utf8");

  const phase = activePhase(state.updatedAt);
  const due = getDueFollowUps(state, state.updatedAt);
  await syncObsidianNote(
    "notes/pipeline.md",
    {
      title: "Job-Hunt Pipeline",
      status: "building",
      updated: state.updatedAt,
      tags: ["job-hunt", "pipeline"],
    },
    markdown,
  );
  await syncObsidianIndex({
    updated: state.updatedAt,
    phaseName: phase.name,
    totalTracked: state.entries.length,
    dueFollowUps: due.length,
  });
}

export function getDueFollowUps(state: PipelineState, dateIso = todayIso()) {
  const due: { entry: PipelineEntry; stage: "Day 4" | "Day 10"; dueDate: string; overdueDays: number }[] = [];
  for (const entry of state.entries) {
    if (entry.status === "applied" || entry.status === "outreach-sent") {
      if (entry.followUp1Date && entry.followUp1Date <= dateIso) {
        due.push({
          entry,
          stage: "Day 4",
          dueDate: entry.followUp1Date,
          overdueDays: daysBetween(entry.followUp1Date, dateIso),
        });
      }
    } else if (entry.status === "follow-up-1") {
      if (entry.followUp2Date && entry.followUp2Date <= dateIso) {
        due.push({
          entry,
          stage: "Day 10",
          dueDate: entry.followUp2Date,
          overdueDays: daysBetween(entry.followUp2Date, dateIso),
        });
      }
    }
  }
  return due.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}

export function getTodayCounts(state: PipelineState, dateIso = todayIso()) {
  const today = state.activityLog.filter((item) => item.date === dateIso);
  return {
    ats: today.filter((item) => item.kind === "ats").length,
    outreach: today.filter((item) => item.kind === "outreach").length,
    followups: today.filter((item) => item.kind === "followup").length,
  };
}

export function renderPipelineMarkdown(state: PipelineState): string {
  const today = todayIso();
  const phase = activePhase(today);
  const counts = getTodayCounts(state, today);
  const due = getDueFollowUps(state, today);
  const lines: string[] = [
    `# Job-Hunt Pipeline (${today})`,
    "",
    `- **Active Phase:** ${phase.name}`,
    `- **Today's Quotas:** ATS ${counts.ats}/${phase.quotas.ats} · Outreach ${counts.outreach}/${phase.quotas.outreach} · Follow-ups ${counts.followups}/${phase.quotas.followups}`,
    `- **Due Follow-Ups:** ${due.length}`,
    `- **Total Tracked:** ${state.entries.length}`,
    "",
  ];

  if (due.length) {
    lines.push("## Follow-Ups Due Now", "");
    for (const item of due) {
      const overdue = item.overdueDays > 0 ? ` (${item.overdueDays}d overdue)` : " (due today)";
      lines.push(
        `- **${item.stage}${overdue}** — **${item.entry.company}** (${item.entry.role}) · Contact: ${item.entry.contactPerson || "Hiring Team"} ${item.entry.contactInfo ? `(${item.entry.contactInfo})` : ""} · ID: \`${item.entry.id}\``,
      );
    }
    lines.push("");
  }

  lines.push(
    "## Full Pipeline",
    "",
    "| ID | Company | Role | Contact | Channel | Applied | Follow-Up 1 | Follow-Up 2 | Status | Next Action |",
    "|---|---|---|---|---|---|---|---|---|---|",
  );
  for (const e of state.entries) {
    lines.push(
      `| \`${e.id}\` | ${e.company} | ${e.role} | ${e.contactPerson || "—"} | ${e.channel} | ${e.appliedDate || "—"} | ${e.followUp1Date || "—"} | ${e.followUp2Date || "—"} | ${e.status} | ${e.nextAction || "—"} |`,
    );
  }
  if (!state.entries.length) {
    lines.push("| — | *(No entries yet — run `pnpm jobs:pipeline add ...`)* | — | — | — | — | — | — | — | — |");
  }
  lines.push("");
  return lines.join("\n");
}

function getFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) return undefined;
  return args[index + 1];
}

function makeId(company: string, existing: PipelineEntry[]): string {
  const base = company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 18) || "role";
  let candidate = base;
  let n = 2;
  const taken = new Set(existing.map((e) => e.id));
  while (taken.has(candidate)) {
    candidate = `${base}-${n++}`;
  }
  return candidate;
}

export async function printTodaySummary() {
  const state = await loadPipeline();
  const today = todayIso();
  const phase = activePhase(today);
  const counts = getTodayCounts(state, today);
  const due = getDueFollowUps(state, today);
  const targets = state.entries.filter((e) => e.status === "target");

  console.log(`\n=== WAR ROOM BRIEFING · ${today} ===`);
  console.log(`Phase: ${phase.name}`);
  console.log(`Focus: ${phase.focus}`);
  console.log(
    `Today's Rhythm: Direct ATS ${counts.ats}/${phase.quotas.ats} | Founder Outreach ${counts.outreach}/${phase.quotas.outreach} | Follow-Ups ${counts.followups}/${phase.quotas.followups}`,
  );

  console.log(`\nFollow-Ups Due (${due.length}):`);
  if (!due.length) {
    console.log("  None due today.");
  } else {
    for (const item of due) {
      const lag = item.overdueDays > 0 ? `${item.overdueDays}d overdue` : "due today";
      console.log(
        `  [${item.entry.id}] ${item.stage} (${lag}) — ${item.entry.company} · ${item.entry.role} · Contact: ${item.entry.contactPerson || "Hiring lead"} ${item.entry.contactInfo ? `<${item.entry.contactInfo}>` : ""}`,
      );
      console.log(`    Tip: Send a brief value note (never "just checking in"), then run: pnpm jobs:pipeline followup ${item.entry.id}`);
    }
  }

  console.log(`\nFresh Targets Queued (${targets.length}):`);
  if (!targets.length) {
    console.log("  None queued. Run `pnpm jobs:source daily` to find roles <48h old.");
  } else {
    for (const target of targets) {
      const age = target.postedDate ? daysBetween(target.postedDate, today) : undefined;
      const freshness = age === undefined ? "" : age <= 2 ? ` [FRESH ${age}d]` : ` [STALE ${age}d — deprioritize]`;
      console.log(`  [${target.id}] ${target.company} — ${target.role} (${target.channel})${freshness} ${target.url}`);
    }
  }

  const byStatus = new Map<string, number>();
  for (const e of state.entries) byStatus.set(e.status, (byStatus.get(e.status) ?? 0) + 1);
  if (state.entries.length) {
    const summary = Array.from(byStatus.entries()).map(([k, v]) => `${k}: ${v}`).join(" · ");
    console.log(`\nFunnel (${state.entries.length} total): ${summary}`);
  }
  console.log("");
}

async function cmdAdd(args: string[]) {
  const company = getFlag(args, "--company");
  const role = getFlag(args, "--role");
  const channel = (getFlag(args, "--channel") ?? "ats-ashby") as Channel;
  if (!company || !role) {
    throw new Error('Usage: pnpm jobs:pipeline add --company "Acme" --role "Full-Stack Product Engineer" --channel ats-ashby [--contact "Jane"] [--email "jane@acme.com"] [--url "..."] [--posted YYYY-MM-DD] [--status target|applied|outreach-sent] [--resume product|ai|mobile|custom]');
  }
  const state = await loadPipeline();
  const today = todayIso();
  const status = (getFlag(args, "--status") ?? (OUTREACH_CHANNELS.has(channel) ? "outreach-sent" : "applied")) as ApplicationStatus;
  const postedDate = getFlag(args, "--posted");
  const appliedDate = status === "target" ? undefined : (getFlag(args, "--applied") ?? today);
  const id = makeId(company, state.entries);

  const entry: PipelineEntry = {
    id,
    company,
    role,
    contactPerson: getFlag(args, "--contact") ?? "",
    contactInfo: getFlag(args, "--email") ?? "",
    channel,
    url: getFlag(args, "--url") ?? "",
    postedDate,
    appliedDate,
    resumeVariant: (getFlag(args, "--resume") ?? "product") as PipelineEntry["resumeVariant"],
    status,
    followUp1Date: appliedDate ? addDays(appliedDate, 4) : undefined,
    followUp2Date: appliedDate ? addDays(appliedDate, 10) : undefined,
    lastTouchDate: today,
    notes: getFlag(args, "--notes") ?? "",
    nextAction: status === "target" ? "Tailor 1-page resume & apply within 48h" : `Day 4 value follow-up on ${addDays(appliedDate!, 4)}`,
  };

  state.entries.push(entry);
  if (status === "applied" || status === "outreach-sent") {
    const kind = ATS_CHANNELS.has(channel) && status === "applied" ? "ats" : "outreach";
    state.activityLog.push({ date: today, kind, entryId: id, company });
  }

  await savePipeline(state);
  console.log(`Added [${id}] ${company} — ${role} (${status}, channel=${channel})`);
  if (postedDate) {
    const age = daysBetween(postedDate, today);
    if (age > 2) console.log(`  WARNING: Role posted ${age} days ago (>48h rule). Pair with direct founder outreach.`);
  }
  if (entry.followUp1Date) {
    console.log(`  Follow-ups scheduled: Day 4 -> ${entry.followUp1Date} | Day 10 -> ${entry.followUp2Date}`);
  }
}

async function cmdFollowUp(args: string[]) {
  const id = args[0];
  if (!id) throw new Error("Usage: pnpm jobs:pipeline followup <id> [--note \"...\"]");
  const state = await loadPipeline();
  const entry = state.entries.find((e) => e.id === id);
  if (!entry) throw new Error(`Entry not found: ${id}`);
  const today = todayIso();
  const note = getFlag(args, "--note");

  if (entry.status === "applied" || entry.status === "outreach-sent") {
    entry.status = "follow-up-1";
    entry.nextAction = entry.followUp2Date ? `Day 10 final value note on ${entry.followUp2Date}` : "Track response";
  } else if (entry.status === "follow-up-1") {
    entry.status = "follow-up-2";
    entry.nextAction = "Archive if no response in 7 days";
  } else {
    throw new Error(`Entry ${id} is in status "${entry.status}" (expected applied, outreach-sent, or follow-up-1).`);
  }
  entry.lastTouchDate = today;
  if (note) entry.notes = entry.notes ? `${entry.notes} | ${note}` : note;
  state.activityLog.push({ date: today, kind: "followup", entryId: entry.id, company: entry.company });
  await savePipeline(state);
  console.log(`Logged follow-up for [${entry.id}] ${entry.company} -> ${entry.status}`);
}

async function cmdUpdate(args: string[]) {
  const id = args[0];
  if (!id) throw new Error("Usage: pnpm jobs:pipeline update <id> [--status ...] [--notes ...] [--next ...]");
  const state = await loadPipeline();
  const entry = state.entries.find((e) => e.id === id);
  if (!entry) throw new Error(`Entry not found: ${id}`);
  const today = todayIso();
  const nextStatus = getFlag(args, "--status") as ApplicationStatus | undefined;
  if (nextStatus) {
    const wasTarget = entry.status === "target";
    entry.status = nextStatus;
    if (wasTarget && (nextStatus === "applied" || nextStatus === "outreach-sent")) {
      entry.appliedDate = today;
      entry.followUp1Date = addDays(today, 4);
      entry.followUp2Date = addDays(today, 10);
      const kind = ATS_CHANNELS.has(entry.channel) && nextStatus === "applied" ? "ats" : "outreach";
      state.activityLog.push({ date: today, kind, entryId: entry.id, company: entry.company });
    }
  }
  const contact = getFlag(args, "--contact");
  const email = getFlag(args, "--email");
  const notes = getFlag(args, "--notes");
  const next = getFlag(args, "--next");
  if (contact !== undefined) entry.contactPerson = contact;
  if (email !== undefined) entry.contactInfo = email;
  if (notes !== undefined) entry.notes = notes;
  if (next !== undefined) entry.nextAction = next;
  entry.lastTouchDate = today;
  await savePipeline(state);
  console.log(`Updated [${entry.id}] ${entry.company} -> ${entry.status}`);
}

async function cmdList(args: string[]) {
  const state = await loadPipeline();
  const statusFilter = getFlag(args, "--status");
  const channelFilter = getFlag(args, "--channel");
  const filtered = state.entries.filter((e) =>
    (!statusFilter || e.status === statusFilter) && (!channelFilter || e.channel === channelFilter),
  );
  if (!filtered.length) {
    console.log("No matching pipeline entries.");
    return;
  }
  for (const e of filtered) {
    console.log(
      `[${e.id}] ${e.company} — ${e.role} | ${e.status} | ${e.channel} | applied: ${e.appliedDate ?? "—"} | FU1: ${e.followUp1Date ?? "—"} | FU2: ${e.followUp2Date ?? "—"}`,
    );
  }
}

async function main() {
  const args = process.argv.slice(2).filter((a) => a !== "--");
  const cmd = args[0] ?? "today";
  const rest = args.slice(1);
  switch (cmd) {
    case "today":
      await printTodaySummary();
      break;
    case "add":
      await cmdAdd(rest);
      break;
    case "followup":
      await cmdFollowUp(rest);
      break;
    case "update":
      await cmdUpdate(rest);
      break;
    case "list":
      await cmdList(rest);
      break;
    case "export": {
      const state = await loadPipeline();
      await savePipeline(state);
      console.log(`Exported Markdown pipeline to ${path.relative(ROOT, PIPELINE_MD)}`);
      break;
    }
    default:
      console.log(`Job-Hunt Pipeline CLI (gitignored state in .job-search/pipeline.json)

Commands:
  pnpm jobs:pipeline today
  pnpm jobs:pipeline add --company "..." --role "..." --channel ats-ashby|ats-lever|ats-greenhouse|hn|linkedin-post|x|cold-email|referral|contract-wedge [...]
  pnpm jobs:pipeline followup <id> [--note "..."]
  pnpm jobs:pipeline update <id> [--status ...] [--contact ...] [--email ...] [--notes "..."] [--next "..."]
  pnpm jobs:pipeline list [--status ...] [--channel ...]
  pnpm jobs:pipeline export`);
      if (cmd !== "--help" && cmd !== "-h") process.exitCode = 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
