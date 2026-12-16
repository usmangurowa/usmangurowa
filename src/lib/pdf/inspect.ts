import { getDocument, OPS } from "pdfjs-dist/legacy/build/pdf.mjs";
import type { TextItem } from "pdfjs-dist/types/src/display/api";
import type { ResumeVariant } from "../../data/resumes";
import { type Career, bulletText, expectedContent, expectedLinks, featuredJobs, selectedProjects } from "./data";
import { pdfTheme } from "./theme";

const normalized = (text: string) => text.normalize("NFKC").replace(/\s+/g, "");
const normalizedUrl = (url: string) => new URL(url).href;

export type ResumeReport = {
  id: string;
  pages: number;
  minSize: number;
  links: number;
  fonts: string[];
  fillPercent: number;
  plainText: string;
};

// Parse the real PDF page tree, text matrices, and annotations.
// Enforces a strict single-column 1-page A4 ATS contract with zero raster/hidden elements.
export async function inspectResume(buffer: Uint8Array, data: Career, variant: ResumeVariant): Promise<ResumeReport> {
  const task = getDocument({
    data: new Uint8Array(buffer), useSystemFonts: false, isEvalSupported: false,
    fontExtraProperties: true, disableFontFace: true,
  });
  const pdf = await task.promise;
  try {
    if (pdf.numPages !== 1) {
      throw new Error(`${variant.id} resume requires ${pdf.numPages} pages; must fit on exactly 1 page`);
    }
    let minSize = Infinity;
    let lowestY = Infinity;
    const links = new Set<string>();
    const fonts = new Set<string>();
    const imageOps = new Set(Object.entries(OPS)
      .filter(([name]) => name.startsWith("paintImage") || name.startsWith("paintInlineImage"))
      .map(([, code]) => code));

    const page = await pdf.getPage(1);
    const [x0, y0, x1, y1] = page.view;
    if (Math.abs(x1 - x0 - 595.276) > 0.1 || Math.abs(y1 - y0 - 841.89) > 0.1) {
      throw new Error(`${variant.id}: page 1 is not A4`);
    }
    const content = await page.getTextContent();
    const items = content.items.filter((item): item is TextItem => "str" in item && !!item.str.trim());
    if (!items.length) throw new Error(`${variant.id}: page 1 has no real text`);

    const operators = await page.getOperatorList();
    if (operators.fnArray.some((op, index) => imageOps.has(op)
      || (op === OPS.setTextRenderingMode && operators.argsArray[index][0] !== 0))) {
      throw new Error(`${variant.id}: raster images or non-filled/hidden text are not allowed`);
    }

    for (const item of items) {
      const size = Math.hypot(item.transform[2], item.transform[3]);
      minSize = Math.min(minSize, size);
      if (size < pdfTheme.bodySize - 0.001) {
        throw new Error(`${variant.id}: text below ${pdfTheme.bodySize}pt: ${item.str}`);
      }
      const [, , , , x, y] = item.transform;
      const font = content.styles[item.fontName];
      const embedded = page.commonObjs.get(item.fontName) as { name?: string; data?: Uint8Array };
      const family = embedded.name?.replace(/^[A-Z]{6}\+/, "").replace(/[\s-]/g, "");
      if (!embedded.data?.length || !family || !Object.values(pdfTheme.fonts)
        .some((name) => family.startsWith(name.replace(/\s/g, "")))) {
        throw new Error(`${variant.id}: missing or unexpected embedded font: ${embedded.name}`);
      }
      fonts.add(embedded.name!);
      const top = y + (font.ascent ?? 1) * size;
      const bottom = y + (font.descent ?? -0.25) * size;
      lowestY = Math.min(lowestY, bottom);
      if (x < pdfTheme.margin - 0.5 || x + item.width > x1 - pdfTheme.margin + 0.5
        || bottom < pdfTheme.margin - 0.5 || top > y1 - pdfTheme.margin + 0.5) {
        throw new Error(`${variant.id}: text outside printable bounds on page 1: ${item.str} (${x},${bottom} to ${x + item.width},${top})`);
      }
    }

    const annotations = await page.getAnnotations();
    for (const annotation of annotations) {
      if (annotation.subtype === "Link" && annotation.url) {
        const [left, bottom, right, top] = annotation.rect;
        if (left < pdfTheme.margin - 0.5 || right > x1 - pdfTheme.margin + 0.5
          || bottom < pdfTheme.margin - 0.5 || top > y1 - pdfTheme.margin + 0.5) {
          throw new Error(`${variant.id}: link outside body bounds: ${annotation.url}`);
        }
        links.add(normalizedUrl(annotation.url));
      }
    }

    const plainText = items.map((item) => item.str).join(" ");
    const compactText = normalized(items.map((item) => item.str).join(""));

    // Verify native content order; each fragment is consumed once.
    let cursor = 0;
    for (const fragment of expectedContent(data, variant)) {
      const needle = normalized(fragment);
      const index = compactText.indexOf(needle, cursor);
      if (index < 0) throw new Error(`${variant.id}: missing or out-of-order text: ${fragment}`);
      cursor = index + needle.length;
    }

    // Verify featured jobs and selected projects are intact.
    for (const job of featuredJobs(data, variant)) {
      if (!compactText.includes(normalized(`${job.role} — ${job.company}`))
        || (variant.bullets[job.id] ?? []).some((ref) => !compactText.includes(normalized(bulletText(job, ref))))) {
        throw new Error(`${variant.id}: incomplete employer block: ${job.company}`);
      }
    }
    for (const project of selectedProjects(data, variant)) {
      if (![project.name, project.when, project.blurb, ...project.stack, ...project.links.map((link) => link.label)]
        .every((fragment) => compactText.includes(normalized(fragment)))) {
        throw new Error(`${variant.id}: incomplete project block: ${project.name}`);
      }
    }

    for (const href of expectedLinks(data, variant)) {
      if (!links.has(normalizedUrl(href))) throw new Error(`${variant.id}: missing live link: ${href}`);
    }

    const { info } = await pdf.getMetadata();
    const metadata = info as { CreationDate?: string; ModDate?: string };
    const fixedDate = `D:${data.updatedAt.replaceAll("-", "")}000000Z`;
    if (metadata.CreationDate !== fixedDate || metadata.ModDate !== fixedDate) {
      throw new Error(`${variant.id}: PDF metadata date must equal career.updatedAt`);
    }
    if (!await page.getStructTree()) {
      throw new Error(`${variant.id}: missing PDF structure tags`);
    }

    const usableHeight = (y1 - pdfTheme.margin) - pdfTheme.margin;
    const usedHeight = (y1 - pdfTheme.margin) - lowestY;
    const fillPercent = Math.round((usedHeight / usableHeight) * 100);

    return {
      id: variant.id,
      pages: pdf.numPages,
      minSize,
      links: links.size,
      fonts: Array.from(fonts),
      fillPercent,
      plainText,
    };
  } finally {
    await pdf.destroy();
  }
}
