// Relative import: React Router loads this file for its config, where the
// `@` alias is not resolved.
import { SPA_FALLBACK_FILE } from "./seo";

// The budget of JavaScript a page may load before it can run, compressed with
// gzip (#295). The build fails when a page of `BUDGET_PAGES` goes over it.
//
// It is a guard against growth nobody meant, not the target. It was 250 KB
// (245.7 KB measured on 2026-12-06, plus 4 KB of room) and is 260 KB since
// the shell grew past it: on 2026-12-06 `main` measures 249.2 KB in CI and
// 250.0 KB in the e2e build (VITE_EDITOR=true). The growth is the whole `pl`
// translation catalogue (about 22 KB gzip) that the shell loads, so every
// string added anywhere (moderation, account and editor screens) grows it.
// This is a stopgap. The plan is to lower the budget again once the
// catalogues load lazily per area, after the per-feature catalogue split.
// A change that adds more than the room fails the build and has to say why.
// The target of #295, 170 KB, is tracked in #295 and #452 (bundle analysis,
// athena tree-shaking) and kept here as `INITIAL_SCRIPT_TARGET_BYTES`.
export const INITIAL_SCRIPT_BUDGET_BYTES = 260 * 1024;
export const INITIAL_SCRIPT_TARGET_BYTES = 170 * 1024;

// The built pages the budget is measured on: the empty shell every address
// without a page of its own starts from. Before the prerender of #285 that
// was `index.html`, the page the budget above was measured on; now
// `index.html` is the prerendered home page and the shell is
// `__spa-fallback.html`. Measuring home as well is part of #452.
export const BUDGET_PAGES: readonly string[] = [SPA_FALLBACK_FILE];
