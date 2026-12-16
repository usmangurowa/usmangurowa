# Resume PDFs

`ResumeDocument` is the single-column, strict **1-page A4** ATS document used for all three canonical master variants (`product`, `ai`, `mobile`) as well as ad-hoc JD-tailored resumes (`pnpm resume:tailor`).
Canonical content comes from `src/data/career.ts` and `src/data/resumes.ts`;
the light palette and font families come from `src/data/brand.ts`.
No content is fetched or uploaded while rendering.

## Master variants

- `public/resume/product.pdf` — **Full-Stack Product Engineer** (B2B SaaS, fintech, consumer startups)
- `public/resume/ai.pdf` — **AI-Native Full-Stack Engineer** (AI-first startups, agent workflows, developer tools)
- `public/resume/mobile.pdf` — **Mobile & Full-Stack Engineer** (React Native, Expo, cross-platform apps)

## pdfcn provenance

The locally owned `pdfcn/` components adapt these MIT-licensed registry sources,
retrieved on 2026-09-11:

- <https://pdfcn.dev/r/takumi/text.json>
- <https://pdfcn.dev/r/takumi/heading.json>
- <https://pdfcn.dev/r/takumi/utils.json> (`lib/pdf-primitives.tsx`)

Upstream: <https://github.com/shadcn-labs/pdfcn>. The upstream copyright and
license are preserved in `pdfcn/LICENSE`.

## Rendering and integrity

- `pnpm resumes:generate`: render and inspect all three 1-page buffers, then atomically rename into `public/resume/{id}.pdf`.
- `pnpm resumes:check`: regenerate and compare **exact bytes**, without writes.
- `pnpm resumes:test`: isolated Node regressions covering determinism, foreign cwd, missing/stale checks, validation, strict 1-page overflow rejection, and JD-tailored inline bullet overrides.
- `pnpm resume:tailor`: render a role-tailored 1-page PDF into `.job-search/resumes/` with ATS keyword audit against a job description.

`src/lib/pdf/inspect.ts` parses emitted PDFs with PDF.js and enforces exact A4 geometry, **strictly 1 page**, embedded local Inter/Bricolage Grotesque fonts (`>= 9.0pt`), zero raster images or hidden text, live links within bounds, ordered text verification, structure tags, and deterministic metadata dates.
