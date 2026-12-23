import { MarkdownManager } from "@tiptap/markdown";

// A line of a bulleted list, and not a rule of three or more marks.
const BULLET = /^ {0,3}([*-])(?!(?:[\t ]*\1){2,}[\t ]*(?:\n|$))/;

// An https address written without a link. One with a backslash has an
// escaped character in it, which the default tokenizer would not unescape.
const BARE_ADDRESS = /^https:\/\/[^\s\\]+(?:\s|$)/;

const { instance } = new MarkdownManager();

// A tokenizer that returns nothing leaves its characters to the paragraph.
// Reading a block or a mark the editor has no node for would drop its text,
// and the next key would store the text without it.
instance.use({
  tokenizer: {
    code: () => undefined,
    codespan: () => undefined,
    def: () => undefined,
    fences: () => undefined,
    heading: () => undefined,
    hr: () => undefined,
    lheading: () => undefined,
    list: (src) => (BULLET.test(src) ? false : undefined),
    table: () => undefined,
    url: (src) => (BARE_ADDRESS.test(src) ? false : undefined),
  },
});

// The Markdown parser of the rich text field: it knows only the formats a
// quiz text may have. A numbered line, a line starting with a hash or a rule
// stays a paragraph, written as it was.
export const getPlainTextMarked = () => instance;
