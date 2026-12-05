import { act, fireEvent, screen } from "@testing-library/react";
import { Editor } from "@tiptap/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";

import { createRichTextExtensions } from "@/utils/rich-text/createRichTextExtensions";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { RichTextToolbar } from "./RichTextToolbar";

// jsdom lays nothing out; ProseMirror measures the selection when it focuses.
beforeAll(() => {
  const noRects = () =>
    Object.assign([], { item: () => null }) as unknown as DOMRectList;

  Range.prototype.getClientRects = noRects;
  Range.prototype.getBoundingClientRect = () => new DOMRect();
  Element.prototype.getClientRects = noRects;
  document.elementFromPoint = () => null;
});

let editor: Editor;

const setup = (content: string) => {
  editor = new Editor({
    extensions: createRichTextExtensions(),
    content,
    contentType: "markdown",
  });
  renderWithI18n(<RichTextToolbar editor={editor} />);
};

afterEach(() => editor.destroy());

describe("<RichTextToolbar />", () => {
  describe("given text with a format at the selection", () => {
    it("presses that format's button", () => {
      setup("**tekst**");
      act(() => {
        editor.commands.selectAll();
      });

      expect(
        screen
          .getByRole("button", { name: "Pogrubienie" })
          .getAttribute("aria-pressed"),
      ).toBe("true");
      expect(
        screen
          .getByRole("button", { name: "Kursywa" })
          .getAttribute("aria-pressed"),
      ).toBe("false");
    });
  });

  describe("when a format button is pressed", () => {
    it("applies the format to the selection", () => {
      setup("tekst");
      act(() => {
        editor.commands.selectAll();
      });

      act(() => {
        fireEvent.click(screen.getByRole("button", { name: "Kursywa" }));
      });
      act(() => {
        fireEvent.click(screen.getByRole("button", { name: "Lista" }));
      });

      expect(editor.getMarkdown().trimEnd()).toBe("- *tekst*");
    });
  });

  describe("when another link is selected while the form is open", () => {
    it("shows that link's address", () => {
      setup("[a](https://a.pl) i [b](https://b.pl)");
      act(() => {
        editor.commands.setTextSelection(2);
      });
      fireEvent.click(screen.getByRole("button", { name: "Link" }));
      expect(
        (
          screen.getByRole("textbox", {
            name: "Adres linku",
          }) as HTMLInputElement
        ).value,
      ).toBe("https://a.pl");

      act(() => {
        editor.commands.setTextSelection(7);
      });

      expect(
        (
          screen.getByRole("textbox", {
            name: "Adres linku",
          }) as HTMLInputElement
        ).value,
      ).toBe("https://b.pl");
    });
  });

  describe("when a link is saved, or removed", () => {
    it("sets it on the selection, then takes it off, closing the form each time", () => {
      setup("tekst");
      act(() => {
        editor.commands.selectAll();
      });

      fireEvent.click(screen.getByRole("button", { name: "Link" }));
      fireEvent.change(screen.getByRole("textbox", { name: "Adres linku" }), {
        target: { value: "https://x.pl" },
      });
      act(() => {
        fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));
      });
      expect(editor.getMarkdown()).toBe("[tekst](https://x.pl)");
      expect(screen.queryByRole("textbox", { name: "Adres linku" })).toBeNull();

      act(() => {
        editor.commands.selectAll();
      });
      fireEvent.click(screen.getByRole("button", { name: "Link" }));
      act(() => {
        fireEvent.click(screen.getByRole("button", { name: "Usuń link" }));
      });
      expect(editor.getMarkdown()).toBe("tekst");
    });
  });

  describe("when the form is cancelled", () => {
    it("closes it", () => {
      setup("tekst");

      fireEvent.click(screen.getByRole("button", { name: "Link" }));
      fireEvent.keyDown(screen.getByRole("textbox", { name: "Adres linku" }), {
        key: "Escape",
      });

      expect(screen.queryByRole("textbox", { name: "Adres linku" })).toBeNull();
    });
  });
});
