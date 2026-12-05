// The legal documents of the app. Each one is a Markdown file per language in
// `src/assets/legal/` (`terms.pl.md`), turned into this shape when the app is
// built, so the browser gets finished HTML and no Markdown parser.
import type { LEGAL_SUMMARY_ICON_NAMES } from "../constants/legal";

export type LegalDocumentKind = "terms" | "privacy" | "gdpr";

export type LegalSummaryIconName = (typeof LEGAL_SUMMARY_ICON_NAMES)[number];

// One point of the plain-language summary above a document: an icon, a short
// heading, one or two sentences, and the anchor of the section it sums up.
export interface LegalSummaryItem {
  icon: LegalSummaryIconName;
  heading: string;
  text: string;
  section: string;
}

// A heading of the document body: its anchor, its text without markup and
// its level (2 for the sections, 3 for their parts).
export interface LegalHeading {
  id: string;
  text: string;
  level: number;
}

// One published version: its number, the date it took effect and what
// changed, in the language of the document.
export interface LegalHistoryEntry {
  version: string;
  date: string;
  note: string;
}

// The front matter of a legal document as read from its file, before it is
// validated, and the Markdown after it. A key given once holds its text; a
// key given more than once holds the list of its texts, in order.
export interface FrontMatter {
  data: Record<string, string | string[]>;
  body: string;
}

export interface LegalDocumentData {
  title: string;
  // What the document is about, for search results and link previews.
  description: string;
  version: string;
  // ISO dates (YYYY-MM-DD). The date a version takes effect is set when it is
  // published, so a version that is not published yet has none.
  lastUpdated: string;
  effectiveFrom?: string;
  history: LegalHistoryEntry[];
  // The plain-language summary, part of the same version as the text. Not
  // binding; empty for a document without one.
  summary: LegalSummaryItem[];
  html: string;
  headings: LegalHeading[];
}
