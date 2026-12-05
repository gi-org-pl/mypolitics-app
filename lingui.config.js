import { defineConfig } from "@lingui/cli";
import { formatter } from "@lingui/format-po";

export default defineConfig({
  sourceLocale: "pl",
  locales: ["en", "pl"],
  // Keep the source file of each message but drop the line number, and sort by message id.
  // Line numbers and extraction order change with every edit of the code and made the
  // catalogues conflict on almost every merge of main.
  format: formatter({ origins: true, lineNumbers: false }),
  orderBy: "messageId",
  catalogs: [
    {
      path: "<rootDir>/src/locales/{locale}/messages",
      include: ["src"],
    },
  ],
});
