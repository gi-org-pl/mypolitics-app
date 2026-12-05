import { act, renderHook } from "@testing-library/react";
import { Editor } from "@tiptap/react";
import { afterEach, describe, expect, it } from "vitest";

import { createRichTextExtensions } from "@/utils/rich-text/createRichTextExtensions";

import { useToolbarState } from "./useToolbarState";

let editor: Editor;

afterEach(() => editor.destroy());

describe("useToolbarState()", () => {
  describe("given a selection in a bulleted link", () => {
    it("reports the list, the link and its address, and follows the selection", () => {
      editor = new Editor({
        extensions: createRichTextExtensions(),
        content: "- [opis](https://x.pl)\n\nzwykły",
        contentType: "markdown",
      });
      act(() => {
        editor.commands.setTextSelection(4);
      });
      const { result } = renderHook(() => useToolbarState(editor));

      expect(result.current).toEqual({
        bold: false,
        italic: false,
        link: true,
        list: true,
        href: "https://x.pl",
      });

      act(() => {
        editor.commands.setTextSelection(editor.state.doc.content.size - 1);
      });
      expect(result.current).toMatchObject({
        link: false,
        list: false,
        href: "",
      });
    });
  });
});
