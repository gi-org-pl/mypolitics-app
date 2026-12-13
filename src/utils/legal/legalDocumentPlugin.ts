import type { Plugin } from "vite";

import { parseLegalDocument } from "./parseLegalDocument";

// A Markdown file of `content/legal/`, imported without a query.
const LEGAL_DOCUMENT_FILE = /\/content\/legal\/[^/]+\.md$/;

// Lets the app import a legal document as data: Vite hands the Markdown of a
// file in `content/legal/` to `parseLegalDocument` and the module exports
// the result. The Markdown is turned into HTML here, when the app is built or
// served, so the browser receives the finished document and `marked` never
// reaches it; a prerendered page gets the full text in its HTML.
export const legalDocumentPlugin = (): Plugin => ({
  name: "mypolitics:legal-document",
  enforce: "pre",
  transform(source, id) {
    if (!LEGAL_DOCUMENT_FILE.test(id.replaceAll("\\", "/"))) return null;

    return {
      code: `export default ${JSON.stringify(parseLegalDocument(source))};`,
      map: null,
      moduleType: "js",
    };
  },
});
