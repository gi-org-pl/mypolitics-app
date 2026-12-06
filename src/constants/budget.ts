// Relative import: React Router loads this file for its config, where the
// `@` alias is not resolved.
import { SPA_FALLBACK_FILE } from "./seo";

// The budget of JavaScript a page may load before it can run, compressed with
// gzip (#295). The build fails when a page of `BUDGET_PAGES` goes over it.
//
// It is a guard against growth nobody meant, not the target: the size the
// shell was last measured at, plus a fixed 4 KB of room. A change that adds
// more fails the build and has to say why. Measured at 245.7 KB with this
// budget's pull request (#443) on `main`, and at 252.6 KB with the quiz
// landing page (#454, #498) merged in: the root route loads both language
// catalogues, which grow with the landing page's texts, and the modules the
// root shares with the landing page's chunks are split out of the root
// chunk. Loading the catalogues per language is part of #452. When the first load shrinks,
// lower it with it. The target of #295, 170 KB, is tracked in #295 and #452
// (bundle analysis, athena tree-shaking) and kept here as
// `INITIAL_SCRIPT_TARGET_BYTES`.
export const INITIAL_SCRIPT_BUDGET_BYTES = 257 * 1024;
export const INITIAL_SCRIPT_TARGET_BYTES = 170 * 1024;

// The built pages the budget is measured on: the empty shell every address
// without a page of its own starts from. Before the prerender of #285 that
// was `index.html`, the page the budget above was measured on; now
// `index.html` is the prerendered home page and the shell is
// `__spa-fallback.html`. Measuring home as well is part of #452.
export const BUDGET_PAGES: readonly string[] = [SPA_FALLBACK_FILE];
