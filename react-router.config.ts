import path from "node:path";
import type { Config } from "@react-router/dev/config";
import {
  BUDGET_PAGES,
  INITIAL_SCRIPT_BUDGET_BYTES,
} from "./src/constants/budget";
import { LEGAL_DOCUMENT_PATHS } from "./src/constants/legal";
import { assertScriptBudget } from "./src/utils/budget/assertScriptBudget";

export default {
  appDirectory: "src",
  buildDirectory: "build",
  ssr: false,
  // Pages written to HTML when the app is built, so that search engines and
  // link previews get their text and head tags without running the scripts.
  // The legal documents only, for now; the rest of the site is #285. With no
  // "/" in the list, `index.html` stays the empty shell that serves every
  // other address.
  prerender: Object.values(LEGAL_DOCUMENT_PATHS),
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
