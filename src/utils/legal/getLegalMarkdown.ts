import { DEFAULT_LANGUAGE } from "@/constants/common";
import type { LegalDocumentKind } from "@/types/legal";

import { getLegalDocument } from "./getLegalDocument";
import { readFrontMatter } from "./readFrontMatter";
import { readHeadingAnchors } from "./readHeadingAnchors";

// The Markdown files of the legal documents as they are written, read as text
// (`?raw` passes by `legalDocumentPlugin`). If the documents move, this path
// and the one of `getLegalDocument` move together.
const SOURCES = import.meta.glob<string>("/content/legal/*.md", {
  eager: true,
  import: "default",
  query: "?raw",
});

// A legal document as Markdown for language models (`/terms.md`, #411): its
// title as the heading, then its text as it is written, without the front
// matter and the anchors of the headings, in the default language.
export const getLegalMarkdown = (kind: LegalDocumentKind): string => {
  const source = SOURCES[`/content/legal/${kind}.${DEFAULT_LANGUAGE}.md`];

  if (source === undefined) throw new Error(`No legal document "${kind}"`);

  const { title } = getLegalDocument(kind);

  return `# ${title}\n\n${readHeadingAnchors(readFrontMatter(source).body).body.trim()}\n`;
};
