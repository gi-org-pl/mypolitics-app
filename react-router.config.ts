import path from "node:path";
import type { Config } from "@react-router/dev/config";

import {
  BUDGET_PAGES,
  INITIAL_SCRIPT_BUDGET_BYTES,
} from "./src/constants/budget";
import { assertScriptBudget } from "./src/utils/budget/assertScriptBudget";

export default {
  appDirectory: "src",
  buildDirectory: "build",
  ssr: false,
  // The budget of JavaScript of the first load (#295): the build fails when a
  // page goes over it, so the build check of a pull request does too.
  buildEnd: ({ reactRouterConfig, viteConfig }) =>
    assertScriptBudget(
      path.join(reactRouterConfig.buildDirectory, "client"),
      BUDGET_PAGES,
      INITIAL_SCRIPT_BUDGET_BYTES,
      (message) => viteConfig.logger.info(message),
    ),
} satisfies Config;
