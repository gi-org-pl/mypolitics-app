// Relative imports: React Router loads this file for its config, where the
// `@` alias is not resolved.
import { checkInitialScriptBudget } from "./checkInitialScriptBudget";
import { measureInitialScripts } from "./measureInitialScripts";

// Measures the initial JavaScript of the given built pages, writes the
// numbers to the log, and fails when a page goes over the budget, so that the
// build - and with it the pull request check - fails.
export const assertScriptBudget = async (
  directory: string,
  pages: readonly string[],
  budgetBytes: number,
  log: (message: string) => void,
): Promise<void> => {
  const sizes = await Promise.all(
    pages.map((page) => measureInitialScripts(directory, page)),
  );
  const empty = sizes.filter((size) => size.files === 0);

  // A page whose HTML names no script means the HTML or the asset paths
  // changed shape, not that the page is light: fail instead of passing at 0.
  if (empty.length > 0) {
    throw new Error(
      `No scripts found in ${empty.map((size) => size.htmlFile).join(", ")}: the budget cannot measure them`,
    );
  }

  const { report, isOver } = checkInitialScriptBudget(sizes, budgetBytes);

  log(`Initial JavaScript budget:\n${report}`);

  if (isOver) {
    throw new Error(
      `A page loads more JavaScript than the budget allows:\n${report}`,
    );
  }
};
