import { brand } from "../../data/brand";

// All document/component dimensions are points, converted by pdfcn primitives.
// Tuned for a clean, single-column, strict 1-page A4 ATS layout.
export const pdfTheme = {
  colors: brand.light,
  fonts: brand.fonts,
  bodySize: 9.0,
  lineHeight: 1.21,
  nameSize: 20.5,
  headingSize: 10.5,
  margin: 32,
  sectionGap: 7.5,
  paragraphGap: 2.5,
  entryGap: 5,
} as const;
