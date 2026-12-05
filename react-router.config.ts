import type { Config } from "@react-router/dev/config";

import { LEGAL_DOCUMENT_PATHS } from "./src/constants/legal";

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
} satisfies Config;
