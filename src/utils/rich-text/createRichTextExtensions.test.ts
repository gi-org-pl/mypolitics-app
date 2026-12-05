import { Editor } from "@tiptap/core";
import { afterEach, describe, expect, it } from "vitest";

import { createRichTextExtensions } from "./createRichTextExtensions";

let editor: Editor | undefined;

const open = (
  content: string,
  contentType: "markdown" | "html" = "markdown",
) => {
  editor = new Editor({
    extensions: createRichTextExtensions(),
    content,
    contentType,
  });

  return editor;
};

describe("createRichTextExtensions()", () => {
  afterEach(() => {
    editor?.destroy();
  });

  describe("given Markdown in the four formats", () => {
    it("reads it and writes it back the same", () => {
      const markdown =
        "**Sześć pytań** o *transport*.\n\nZobacz [opis](https://mypolitics.pl).\n\n- 3 kategorie\n- wynik na kompasie";

      expect(open(markdown).getMarkdown()).toBe(markdown);
    });
  });

  describe("given pasted rich text with other formats", () => {
    it("keeps only the four and https links; a numbered list becomes a bulleted one", () => {
      const html =
        "<h1>Tytuł</h1><p><u>a</u> <s>b</s> <code>c</code></p><ol><li>d</li></ol><p><a href='http://x.pl'>e</a> <a href='https://x.pl'>f</a></p>";

      expect(open(html, "html").getMarkdown()).toBe(
        "Tytuł\n\na b c\n\n- d\n\ne [f](https://x.pl)",
      );
    });
  });
});
