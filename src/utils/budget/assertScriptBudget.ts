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
  const { report, isOver } = checkInitialScriptBudget(sizes, budgetBytes);

  log(`Initial JavaScript budget:\n${report}`);

  if (isOver) {
    throw new Error(
      `A page loads more JavaScript than the budget allows:\n${report}`,
    );
  }
};
