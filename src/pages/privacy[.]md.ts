import { getLegalMarkdown } from "@/utils/legal/getLegalMarkdown";

// The privacy policy as Markdown, at /privacy.md, for language models
// (#411). Written when the app is built and served as a file.
export const loader = () =>
  new Response(getLegalMarkdown("privacy"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
