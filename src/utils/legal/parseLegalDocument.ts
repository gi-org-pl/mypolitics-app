import { Marked } from "marked";

import type { LegalDocumentData, LegalHeading } from "../../types/legal";
import { legalFrontMatterSchema } from "./legalFrontMatterSchema";
import { readFrontMatter } from "./readFrontMatter";
import { readHeadingAnchors } from "./readHeadingAnchors";
import { renderLegalTable } from "./renderLegalTable";

// The title of the page is the document's one first-level heading, so the
// body starts at the second level.
const FIRST_BODY_LEVEL = 2;

// Turns the source of a legal document - front matter and GitHub-flavoured
// Markdown - into what the page shows: the fields of the front matter, the
// HTML of the body, and its headings for the table of contents. Every
// heading gets the `id` written at its end (`{#user-rights}`, English), and the list of headings is read
// from the same pass, so an anchor of the table of contents always exists in
// the body. A point of the summary that leads to an anchor the body does not
// have stops the build, so renaming a section cannot break the summary
// silently. It runs when the app is built (`legalDocumentPlugin`), never in
// the browser.
export const parseLegalDocument = (source: string): LegalDocumentData => {
  const { data, body: written } = readFrontMatter(source);
  const { body, anchors } = readHeadingAnchors(written);
  const frontMatter = legalFrontMatterSchema.parse(data);
  const headings: LegalHeading[] = [];
  const marked = new Marked({ gfm: true, async: false });

  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        if (depth < FIRST_BODY_LEVEL) {
          throw new Error(
            "The body of a legal document starts at the second heading level",
          );
        }

        const html = this.parser.parseInline(tokens);
        const text = this.parser
          .parseInline(tokens, this.parser.textRenderer)
          .trim();
        const id = anchors[headings.length];

        headings.push({ id, text, level: depth });

        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
      table: renderLegalTable,
    },
  });

  const html = marked.parse(body, { async: false });

  for (const item of frontMatter.summary) {
    if (!headings.some((heading) => heading.id === item.section)) {
      throw new Error(
        `The summary point "${item.heading}" leads to #${item.section}, which is not a heading of the document`,
      );
    }
  }

  return { ...frontMatter, html, headings };
};
