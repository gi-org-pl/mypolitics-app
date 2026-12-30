// Relative import: React Router loads this file for its config, where the
// `@` alias is not resolved.
import { SPA_FALLBACK_FILE } from "./seo";

// The budget of JavaScript a page may load before it can run, compressed with
// gzip (#295). The build fails when a page of `BUDGET_PAGES` goes over it.
//
// It is a guard against growth nobody meant, not the target: the size last
// measured on `main` plus about 4 KB of room, which also covers the e2e build
// (VITE_EDITOR=true, under 1 KB more). On 2026-12-30 the shell went from
// 259.2 KB to 222.5 KB, when the texts moved out of the `pl` catalogue it
// loaded and into the chunks that show them (#1235).
// A change that adds more than the room fails the build and has to say why.
// The target of #295, 170 KB, is tracked in #295 and #452 (bundle analysis,
// athena tree-shaking) and kept here as `INITIAL_SCRIPT_TARGET_BYTES`.
export const INITIAL_SCRIPT_BUDGET_BYTES = 227 * 1024;
export const INITIAL_SCRIPT_TARGET_BYTES = 170 * 1024;

// The built pages the budget is measured on: the empty shell every address
// without a page of its own starts from. Before the prerender of #285 that
// was `index.html`, the page the budget above was measured on; now
// `index.html` is the prerendered home page and the shell is
// `__spa-fallback.html`. Measuring home as well is part of #452.
export const BUDGET_PAGES: readonly string[] = [SPA_FALLBACK_FILE];
