import { defineConfig } from "@lingui/cli";
import { formatter } from "@lingui/format-po";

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
    },
  ],
});
