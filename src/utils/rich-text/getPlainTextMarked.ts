import { MarkdownManager } from "@tiptap/markdown";
import { Tokenizer } from "marked";

// A line of a bulleted list, and not a rule of three or more marks.
const BULLET = /^ {0,3}([*-])(?!(?:[\t ]*\1){2,}[\t ]*(?:\n|$))/;

// An https address written without a link. One with a backslash has an
// escaped character in it, which the default tokenizer would not unescape.
const BARE_ADDRESS = /^https:\/\/[^\s\\]+(?:\s|$)/;

const { instance } = new MarkdownManager();

// A tokenizer that returns nothing leaves its characters to the paragraph.
// Reading a block or a mark the editor has no node for would drop its text,
// and the next key would store the text without it. An image is read as its
// characters, or its address would be dropped.
instance.use({
  tokenizer: {
    blockquote: () => undefined,
    code: () => undefined,
    codespan: () => undefined,
    def: () => undefined,
    del: () => undefined,
    fences: () => undefined,
    heading: () => undefined,
    hr: () => undefined,
    lheading: () => undefined,
    link: (src) => (src.startsWith("!") ? undefined : false),
    list: (src) => (BULLET.test(src) ? false : undefined),
    // Asked after "link", which has left the image to it.
    reflink(src) {
      const image =
        src.startsWith("!") && Tokenizer.prototype.link.call(this, src);

      return image ? { type: "text", raw: image.raw, text: image.raw } : false;
    },
    table: () => undefined,
    url: (src) => (BARE_ADDRESS.test(src) ? false : undefined),
  },
});

// The Markdown parser of the rich text field: it knows only the formats a
// quiz text may have. A numbered line, a line starting with a hash or a rule
// stays a paragraph, written as it was.
export const getPlainTextMarked = () => instance;
