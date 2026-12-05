import { getLegalMarkdown } from "@/utils/legal/getLegalMarkdown";

// How personal data is processed, as Markdown, at /gdpr.md, for language
// models (#411). Written when the app is built and served as a file.
export const loader = () =>
  new Response(getLegalMarkdown("gdpr"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
