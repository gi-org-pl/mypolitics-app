import type { LlmsTxt } from "@/types/llms";

// The text of `/llms.txt` in the format of the proposal (https://llmstxt.org):
// the name of the site as the H1, its summary as a blockquote, then an H2 per
// section with one `- [name](url): description` line per link.
export const toLlmsTxt = ({ title, summary, sections }: LlmsTxt): string =>
  [
    `# ${title}`,
    "",
    `> ${summary}`,
    ...sections.flatMap((section) => [
      "",
      `## ${section.title}`,
      "",
      ...section.links.map(
        ({ name, url, description }) =>
          `- [${name}](${url})${description ? `: ${description}` : ""}`,
      ),
    ]),
    "",
  ].join("\n");
