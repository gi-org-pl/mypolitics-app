import { getLegalMarkdown } from "@/utils/legal/getLegalMarkdown";

// The terms as Markdown, at /terms.md, for language models (#411). Written
// when the app is built and served as a file.
export const loader = () =>
  new Response(getLegalMarkdown("terms"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
