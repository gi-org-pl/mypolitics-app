import path from "node:path";
import type { Config } from "@react-router/dev/config";

import {
  BUDGET_PAGES,
  INITIAL_SCRIPT_BUDGET_BYTES,
} from "./src/constants/budget";
import { DEFAULT_SITE_URL } from "./src/constants/document";
import { INDEXABLE_PATHS, PRERENDER_PATHS } from "./src/constants/seo";
import { assertScriptBudget } from "./src/utils/budget/assertScriptBudget";
import { isNoIndexBuild } from "./src/utils/seo/isNoIndexBuild";
import { writeCrawlerFiles } from "./src/utils/seo/writeCrawlerFiles";
import { toOrigin } from "./src/utils/url/toOrigin";

export default {
  appDirectory: "src",
  buildDirectory: "build",
  ssr: false,
  // Pages written to HTML when the app is built, so that search engines and
  // link previews get their text and head tags without running the scripts:
  // home, every quiz, the legal documents and sign-in. With "/" in the list,
  // `index.html` is the home page, and the empty shell that serves every
  // other address (a result) is written as `__spa-fallback.html`; the host
  // has to answer unknown addresses with that file.
  prerender: [...PRERENDER_PATHS],
  // After the prerender: robots.txt and the sitemap, from the same list of
  // pages as the prerender (the variables of the build are read from Vite's
  // resolved config, which has those of `.env` files too), then the budget
  // of JavaScript of the first load (#295), which fails the build - and with
  // it the build check of a pull request - when a page goes over it.
  buildEnd: async ({ reactRouterConfig, viteConfig }) => {
    const directory = path.join(reactRouterConfig.buildDirectory, "client");

    await writeCrawlerFiles({
      directory,
      siteUrl: toOrigin(viteConfig.env.VITE_SITE_URL) ?? DEFAULT_SITE_URL,
      noIndex: isNoIndexBuild(viteConfig.env.VITE_NOINDEX),
      paths: INDEXABLE_PATHS,
    });
    await assertScriptBudget(
      directory,
      BUDGET_PAGES,
      INITIAL_SCRIPT_BUDGET_BYTES,
      (message) => viteConfig.logger.info(message),
    );
  },
} satisfies Config;
