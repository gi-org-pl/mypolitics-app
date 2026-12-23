import { Markdown } from "@tiptap/markdown";
import StarterKit from "@tiptap/starter-kit";

import { isHttpsAddress } from "@/utils/url/isHttpsAddress";

import { getPlainTextMarked } from "./getPlainTextMarked";

// The formats a quiz text may have - bold, italic, a link and a bulleted
// list - and Markdown, which the text is stored as. Everything else is left
// out of the schema, so pasted rich text keeps only these four: a heading
// becomes a paragraph, a table its text. A link is kept only to an https
// address.
export const createRichTextExtensions = () => [
  StarterKit.configure({
    blockquote: false,
    code: false,
    codeBlock: false,
    heading: false,
    horizontalRule: false,
    orderedList: false,
    strike: false,
    underline: false,
    link: {
      openOnClick: false,
      autolink: true,
      defaultProtocol: "https",
      isAllowedUri: (url) => isHttpsAddress(url),
    },
  }),
  Markdown.configure({ marked: getPlainTextMarked() }),
];
