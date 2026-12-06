import { defineConfig } from "@lingui/cli";
import { formatter } from "@lingui/format-po";

// The developer tools of the debug mode (`?debug`): their texts are a
// catalogue of their own, loaded with the tools (`loadDebugMessages`), so
// the catalogues every page loads first do not carry them (#295 budget).
const DEBUG_SOURCES = [
  "src/components/shared/DebugMode/DebugBadge",
  "src/components/survey/SurveyDebug/SurveyDebugPanel",
];

export default defineConfig({
  sourceLocale: "pl",
  locales: ["en", "pl"],
  // No source file and no line number for a message, and entries sorted by message id.
  // Both change with every edit or move of the code and made the catalogues conflict on
  // almost every merge of main.
  format: formatter({ origins: false, lineNumbers: false }),
  orderBy: "messageId",
  catalogs: [
    {
      path: "<rootDir>/src/locales/{locale}/messages",
      include: ["src"],
      exclude: DEBUG_SOURCES,
    },
    {
      path: "<rootDir>/src/locales/{locale}/debug",
      include: DEBUG_SOURCES,
    },
  ],
});
