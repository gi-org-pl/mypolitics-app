import { DEFAULT_LANGUAGE } from "@/constants/common";
import type { LegalDocumentKind } from "@/types/legal";

import { getLegalDocument } from "./getLegalDocument";
import { readFrontMatter } from "./readFrontMatter";

// The Markdown files of the legal documents as they are written, read as text
// (`?raw` passes by `legalDocumentPlugin`). If the documents move, this path
// and the one of `getLegalDocument` move together.
const SOURCES = import.meta.glob<string>("/src/assets/legal/*.md", {
  eager: true,
  import: "default",
  query: "?raw",
});

// A legal document as Markdown for language models (`/terms.md`, #411): its
// title as the heading, then its text as it is written, without the front
// matter, in the default language.
export const getLegalMarkdown = (kind: LegalDocumentKind): string => {
  const source = SOURCES[`/src/assets/legal/${kind}.${DEFAULT_LANGUAGE}.md`];

  if (source === undefined) throw new Error(`No legal document "${kind}"`);

  const { title } = getLegalDocument(kind);

  return `# ${title}\n\n${readFrontMatter(source).body.trim()}\n`;
};
