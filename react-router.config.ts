import path from "node:path";
import type { Config } from "@react-router/dev/config";

import { DEFAULT_SITE_URL } from "./src/constants/document";
import { INDEXABLE_PATHS, PRERENDER_PATHS } from "./src/constants/seo";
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
  // robots.txt and the sitemap, from the same list of pages as the
  // prerender. The variables of the build are read from Vite's resolved
  // config, which has those of `.env` files too.
  buildEnd: ({ reactRouterConfig, viteConfig }) =>
    writeCrawlerFiles({
      directory: path.join(reactRouterConfig.buildDirectory, "client"),
      siteUrl: toOrigin(viteConfig.env.VITE_SITE_URL) ?? DEFAULT_SITE_URL,
      noIndex: isNoIndexBuild(viteConfig.env.VITE_NOINDEX),
      paths: INDEXABLE_PATHS,
    }),
} satisfies Config;
