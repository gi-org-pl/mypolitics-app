import { Marked } from "marked";

import type { LegalDocumentData, LegalHeading } from "../../types/legal";
import { toSlug } from "../text/toSlug";
import { legalFrontMatterSchema } from "./legalFrontMatterSchema";
import { readFrontMatter } from "./readFrontMatter";
import { toUniqueAnchor } from "./toUniqueAnchor";

// The title of the page is the document's one first-level heading, so the
// body starts at the second level.
const FIRST_BODY_LEVEL = 2;

// Turns the source of a legal document - front matter and GitHub-flavoured
// Markdown - into what the page shows: the fields of the front matter, the
// HTML of the body, and its headings for the table of contents. Every
// heading gets an `id` made from its text, and the list of headings is read
// from the same pass, so an anchor of the table of contents always exists in
// the body. It runs when the app is built (`legalDocumentPlugin`), never in
// the browser.
export const parseLegalDocument = (source: string): LegalDocumentData => {
  const { data, body } = readFrontMatter(source);
  const frontMatter = legalFrontMatterSchema.parse(data);
  const headings: LegalHeading[] = [];
  const usedAnchors = new Set<string>();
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
        const id = toUniqueAnchor(toSlug(text), usedAnchors);

        headings.push({ id, text, level: depth });

        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
    },
  });

  const html = marked.parse(body, { async: false });

  return { ...frontMatter, html, headings };
};
