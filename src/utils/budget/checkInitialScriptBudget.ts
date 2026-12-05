// Relative imports: React Router loads this file for its config, where the
// `@` alias is not resolved.
import type { PageScriptSize } from "../../types/budget";

// A line per page with its initial JavaScript against the budget, and
// whether any page goes over it.
export const checkInitialScriptBudget = (
  pages: readonly PageScriptSize[],
  budgetBytes: number,
): { report: string; isOver: boolean } => {
  const toKb = (bytes: number) => (bytes / 1024).toFixed(1);

  return {
    report: pages
      .map(
        ({ htmlFile, files, gzipBytes }) =>
          `${gzipBytes > budgetBytes ? "OVER" : "ok"}  ${htmlFile}: ${toKb(gzipBytes)} KB gzip in ${files} files (budget ${toKb(budgetBytes)} KB)`,
      )
      .join("\n"),
    isOver: pages.some(({ gzipBytes }) => gzipBytes > budgetBytes),
  };
};
