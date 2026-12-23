const LIST_MARK = /^\s*[*-](?:\s+|$)/;
const BOLD_MARK = /(?<!\\)\*\*/g;

// A pair of asterisks around words. One inside a word is not a mark: Polish
// writes inclusive forms with it.
const ITALIC =
  /(?<![\\*\p{L}\p{N}])\*(?=\S)((?:\\.|[^\\*])+)(?<=\S)\*(?![*\p{L}\p{N}])/gu;

// The address may have a pair of brackets in it. The text has a limit, so
// that a long line of opening brackets is read in a moment.
const LINK =
  /(?<!\\)!?\[((?:\\.|[^\\\]]){1,500})\]\((?:https?:|mailto:)(?:\([^\s()]*\)|[^\s()])+(?: "[^"]*")?\)/g;

// A line of Markdown without the marks of a list, bold and italic text, and
// with a link as its text. Escaped characters stay escaped.
export const stripMarkdownMarks = (line: string): string =>
  line
    .replace(LIST_MARK, "")
    .replace(BOLD_MARK, "")
    .replace(ITALIC, "$1")
    .replace(LINK, "$1");
