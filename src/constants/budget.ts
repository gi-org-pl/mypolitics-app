// The budget of JavaScript a page may load before it can run, compressed with
// gzip (#295). The build fails when a page of `BUDGET_PAGES` goes over it.
export const INITIAL_SCRIPT_BUDGET_BYTES = 170 * 1024;

// The built pages the budget is measured on. Until the pages are prerendered
// (#285), `index.html` is the shell every address starts from.
export const BUDGET_PAGES: readonly string[] = ["index.html"];
