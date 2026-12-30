import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "@lingui/cli";
import { formatter } from "@lingui/format-po";

import { getLinguiCatalogs } from "./src/utils/i18n/getLinguiCatalogs";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  sourceLocale: "pl",
  locales: ["en", "pl"],
  format: formatter({
    // No source file and no line number for a message, and entries sorted by message id.
    // Both change with every edit or move of the code and made the catalogues conflict on
    // almost every merge of main.
    origins: false,
    lineNumbers: false,
    // One date in the header of every catalogue, so a new catalogue file is the same whoever
    // creates it.
    customHeaderAttributes: { "POT-Creation-Date": "2026-04-30 02:22+0200" },
  }),
  orderBy: "messageId",
  // A catalogue file per unit of the code - a component folder of a domain, a folder of
  // src/utils, a file of src/constants or src/pages - and one for the rest (app.po), so pull
  // requests that add texts to different parts of the app change different files
  // (src/utils/i18n/getCatalogueUnits.ts).
  catalogs: getLinguiCatalogs(rootDir),
  // `lingui compile` merges the catalogues of a language into one
  // src/locales/{locale}/messages.ts, which Storybook and the translation tests load.
  catalogsMergePath: "<rootDir>/src/locales/{locale}/messages",
});
