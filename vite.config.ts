import path from "node:path";
import { lingui } from "@lingui/vite-plugin";
import { reactRouter } from "@react-router/dev/vite";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

import { compileMessagesPlugin } from "./src/utils/i18n/compileMessagesPlugin";
import { legalDocumentPlugin } from "./src/utils/legal/legalDocumentPlugin";
import { spaFallbackPreview } from "./src/utils/seo/spaFallbackPreview";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    legalDocumentPlugin(),
    babel({
      // The Polish text of a message stays where it is used, compiled
      // (`compileMessagesPlugin`).
      plugins: [
        ["@lingui/babel-plugin-lingui-macro", { descriptorFields: "message" }],
        compileMessagesPlugin,
      ],
    }),
    reactRouter(),
    lingui(),
    tailwindcss(),
    spaFallbackPreview(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
