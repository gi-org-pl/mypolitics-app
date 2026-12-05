// Relative import: React Router loads this file for its config, where the
// `@` alias is not resolved.
import { SPA_FALLBACK_FILE } from "./seo";

// The budget of JavaScript a page may load before it can run, compressed with
// gzip (#295). The build fails when a page of `BUDGET_PAGES` goes over it.
//
// The target of #295 is 170 KB. The first measured build (index.html of
// `main` with the auth dialog already loaded on demand) was 222.6 KB, so the
// budget starts there with a little room and stops the size from growing;
// lower it as the JavaScript of the first load shrinks, down to the target.
// `main` itself, which has no budget yet, grew to 232.8 KB (the merge of
// 2026-12-05, `1685128`), so the budget moved up to that with the same room.
export const INITIAL_SCRIPT_BUDGET_BYTES = 236 * 1024;
export const INITIAL_SCRIPT_TARGET_BYTES = 170 * 1024;

// The built pages the budget is measured on: the empty shell every address
// without a page of its own starts from. Before the prerender of #285 that
// was `index.html`, the page the budget above was measured on; now
// `index.html` is the prerendered home page and the shell is
// `__spa-fallback.html`. Measuring home as well is part of #452.
export const BUDGET_PAGES: readonly string[] = [SPA_FALLBACK_FILE];
