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

const getLines = (opened: Editor) =>
  opened.getText({ blockSeparator: "\n" }).split("\n");

const type = (lines: string[]) => {
  const typed = open("");

  typed.commands.setContent({
    type: "doc",
    content: lines.map((text) => ({
      type: "paragraph",
      content: [{ type: "text", text }],
    })),
  });

  return typed;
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

  describe("given lines typed like Markdown the field has no format for", () => {
    it.each([
      [["Zasady:", "1. Czytaj uważnie", "2) Odpowiadaj szczerze", "Dalej"]],
      [["Wstęp", "# Nagłówek", "dalej"]],
      [["Wstęp", "---", "dalej"]],
      [["Pytanie", "==="]],
      [["Wstęp", "    wcięte"]],
      [["+ 5 punktów", "- - -"]],
      [["```", "kod", "```"]],
      [["| a | b |", "| - | - |", "| 1 | 2 |"]],
      [["Wstęp", "> cytat", "> - punkt"]],
      [["~~stare~~ nowe", "~5 i ~6"]],
      [["![opis](https://x.pl/a.png)", "![](http://x.pl)", "![a][b]"]],
      [["[x]: https://x.pl", "https://x.pl/a_b", "a_b@x.pl"]],
    ])("shows %j again when the text is reopened", (lines) => {
      const stored = type(lines).getMarkdown();

      expect(getLines(open(stored))).toEqual(lines);
    });
  });

  describe("given stored Markdown the field has no format for", () => {
    it.each([
      "## O quizie\n\nTen quiz mierzy poglądy.\n\n1. Odpowiedz\n2. Zobacz wynik",
      "Wstęp\n\n---\n\n1. **Czytaj** uważnie",
      "- punkt\n\n1. krok",
    ])("keeps all of %j when a character is added", (markdown) => {
      const opened = open(markdown);
      opened.commands.insertContentAt(opened.state.doc.content.size - 1, "X");

      expect(opened.getMarkdown()).toBe(`${markdown}X`);
    });

    it.each([
      "> cytat ze strony",
      "~~stare~~ nowe",
      "Zobacz ![opis](https://x.pl/a.png) dalej",
      "![](http://x.pl/a.png)",
    ])("shows all of %j, also after a save", (markdown) => {
      const opened = open(markdown);
      const lines = getLines(opened);
      const stored = opened.getMarkdown();

      expect(lines).toEqual([markdown]);
      expect(getLines(open(stored))).toEqual([markdown]);
    });

    it("keeps code as its characters", () => {
      expect(getLines(open("Kod `abc` i **x**"))).toEqual(["Kod `abc` i x"]);
    });
  });

  describe("given an https address without a link", () => {
    it("reads it as a link", () => {
      expect(open("Zobacz https://x.pl i").getMarkdown()).toBe(
        "Zobacz [https://x.pl](https://x.pl) i",
      );
    });
  });
});
