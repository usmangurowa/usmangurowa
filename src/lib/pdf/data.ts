import { career } from "../../data/career";
import { resumes, type ResumeBulletRef, type ResumeVariant } from "../../data/resumes";

export type Career = typeof career;
export const variantIds = ["product", "ai", "mobile"] as const;
export const formatEnd = (end: string) => (end === "Now" ? "Present" : end);
export const dateRange = (start: string, end: string) => `${start} – ${formatEnd(end)}`;

export function bulletText(job: Career["work"][number], ref: ResumeBulletRef): string {
  if (typeof ref === "object" && ref !== null) {
    if (!ref.text.trim()) throw new Error(`Empty inline bullet in ${job.id}`);
    return ref.text;
  }
  const value = Object.entries(job.bullets).find(([key]) => key === ref)?.[1];
  if (typeof value !== "string") throw new Error(`Missing bullet ${job.id}/${ref}`);
  return value;
}

export function featuredJobs(data: Career, variant: ResumeVariant) {
  return variant.featuredWork.map((id) => {
    const job = data.work.find((item) => item.id === id);
    if (!job) throw new Error(`Missing featured work ${variant.id}/${id}`);
    return job;
  });
}

export function selectedProjects(data: Career, variant: ResumeVariant) {
  return variant.projects.map((id) => {
    const project = data.projects.find((item) => item.id === id);
    if (!project) throw new Error(`Missing project ${variant.id}/${id}`);
    return project;
  });
}

export function validateVariant(
  data: Career,
  variant: ResumeVariant,
  { allowCustomId = false }: { allowCustomId?: boolean } = {},
) {
  if (!variant.id || !/^[a-z0-9-]+$/.test(variant.id)) {
    throw new Error(`Invalid resume id: ${variant.id}`);
  }
  if (!allowCustomId && !variantIds.some((id) => id === variant.id)) {
    throw new Error(`Unknown resume id: ${variant.id}`);
  }
  if (!variant.title || !variant.summary || !Array.isArray(variant.skills) || variant.skills.length === 0) {
    throw new Error(`Incomplete resume variant: ${variant.id}`);
  }
  const workById = new Map(data.work.map((job) => [job.id, job]));
  if (!Array.isArray(variant.featuredWork) || variant.featuredWork.length === 0
    || new Set(variant.featuredWork).size !== variant.featuredWork.length) {
    throw new Error(`Empty or duplicate featuredWork in ${variant.id}`);
  }
  for (const jobId of variant.featuredWork) {
    const job = workById.get(jobId);
    if (!job) throw new Error(`Unknown featured work ${variant.id}/${jobId}`);
    const selected = variant.bullets[jobId];
    if (!Array.isArray(selected)) {
      throw new Error(`Missing bullet selection for ${variant.id}/${jobId}`);
    }
    const seenRefs = new Set<string>();
    for (const ref of selected) {
      const key = typeof ref === "string" ? `key:${ref}` : `text:${ref?.text ?? ""}`;
      if (seenRefs.has(key)) {
        throw new Error(`Invalid bullet selection for ${variant.id}/${jobId}`);
      }
      seenRefs.add(key);
      // Throws if key is absent or inline text is blank.
      bulletText(job, ref);
    }
  }
  for (const key of Object.keys(variant.bullets)) {
    if (!workById.has(key)) {
      throw new Error(`Unknown work id in bullets for ${variant.id}: ${key}`);
    }
  }
  if (!Array.isArray(variant.projects) || variant.projects.length === 0
    || new Set(variant.projects).size !== variant.projects.length) {
    throw new Error(`Empty or duplicate project selection in ${variant.id}`);
  }
  const projectIds = new Set(data.projects.map((project) => project.id));
  for (const id of variant.projects) {
    if (!projectIds.has(id)) throw new Error(`Missing project ${variant.id}/${id}`);
  }
}

export function validateData(data: Career = career, variants: ResumeVariant[] = resumes) {
  const metadataDate = new Date(`${data.updatedAt}T00:00:00.000Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.updatedAt)
    || Number.isNaN(metadataDate.getTime())
    || metadataDate.toISOString().slice(0, 10) !== data.updatedAt) {
    throw new Error(`Invalid career.updatedAt: ${data.updatedAt}`);
  }
  if (data.work.length === 0) throw new Error("At least one work entry is required");
  const workIds = new Set<string>();
  for (const job of data.work) {
    if (!job.id || !/^[a-z0-9-]+$/.test(job.id) || workIds.has(job.id)) {
      throw new Error(`Invalid or duplicate work id: ${job.id}`);
    }
    workIds.add(job.id);
    if (!job.role || !job.company || !job.start || !job.end) {
      throw new Error(`Incomplete work entry: ${job.id}`);
    }
  }
  const projectIds = new Set<string>();
  for (const project of data.projects) {
    if (!project.id || !/^[a-z0-9-]+$/.test(project.id) || projectIds.has(project.id)) {
      throw new Error(`Invalid or duplicate project id: ${project.id}`);
    }
    projectIds.add(project.id);
  }
  const seen = new Set<string>();
  for (const variant of variants) {
    if (seen.has(variant.id)) {
      throw new Error(`Invalid or duplicate resume id: ${variant.id}`);
    }
    seen.add(variant.id);
    validateVariant(data, variant);
  }
  if (variants.length !== variantIds.length) {
    throw new Error(`Expected three resume variants, found ${variants.length}`);
  }
}

// Ordered content contract, independent of the document's layout.
export function expectedContent(data: Career, variant: ResumeVariant): string[] {
  const jobs = featuredJobs(data, variant);
  return [
    data.name,
    variant.title,
    data.email,
    data.phone,
    data.location,
    data.url.replace(/^https?:\/\//, ""),
    "GitHub",
    "LinkedIn",
    "Summary",
    variant.summary,
    "Technical Skills",
    ...variant.skills.flatMap((group) => [group.label, ...group.items]),
    "Experience",
    ...jobs.flatMap((job) => [
      job.role,
      job.company,
      dateRange(job.start, job.end),
      ...(variant.bullets[job.id] ?? []).map((ref) => bulletText(job, ref)),
    ]),
    ...(variant.earlierExperience ? ["Earlier experience:", variant.earlierExperience] : []),
    "Selected Projects",
    ...selectedProjects(data, variant).flatMap((project) => [
      project.name,
      project.when,
      ...project.links.map((link) => link.label),
      project.blurb,
      "Stack:",
      ...project.stack,
    ]),
    "Education & Recognition",
    ...data.education.flatMap((item) => [
      item.name,
      item.detail,
      dateRange(item.start, item.end),
    ]),
    data.award,
  ];
}

export function expectedLinks(data: Career, variant: ResumeVariant): string[] {
  return [
    `mailto:${data.email}`,
    `tel:${data.phone.replaceAll(" ", "")}`,
    data.url,
    data.socials.github,
    data.socials.linkedin,
    ...featuredJobs(data, variant).flatMap((job) => (job.href ? [job.href] : [])),
    ...selectedProjects(data, variant).flatMap((project) => project.links.map((link) => link.href)),
    ...data.education.flatMap((item) => (item.href ? [item.href] : [])),
  ];
}
