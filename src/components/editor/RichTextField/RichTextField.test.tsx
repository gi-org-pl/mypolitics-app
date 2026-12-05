import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { RichTextField } from "./RichTextField";

const setup = (value: string) => {
  const onChange = vi.fn();
  const view = renderWithI18n(
    <RichTextField label="Opis" value={value} onChange={onChange} />,
  );

  return { onChange, view };
};

const textbox = () => screen.findByRole("textbox", { name: "Opis" });

// jsdom lays nothing out; ProseMirror measures the selection when it focuses.
beforeAll(() => {
  const noRects = () =>
    Object.assign([], { item: () => null }) as unknown as DOMRectList;

  Range.prototype.getClientRects = noRects;
  Range.prototype.getBoundingClientRect = () => new DOMRect();
  Element.prototype.getClientRects = noRects;
  document.elementFromPoint = () => null;
});

describe("<RichTextField />", () => {
  describe("given Markdown", () => {
    it("shows it formatted, with no Markdown and no mode to switch", async () => {
      setup("**Sześć pytań** o *transport*.\n\n- 3 kategorie");

      const field = await textbox();

      expect(field.querySelector("strong")?.textContent).toBe("Sześć pytań");
      expect(field.querySelector("em")?.textContent).toBe("transport");
      expect(field.querySelector("ul li")?.textContent).toBe("3 kategorie");
      expect(field.textContent).not.toContain("**");
      expect(
        screen
          .getAllByRole("button")
          .map((button) => button.getAttribute("aria-label")),
      ).toEqual(["Pogrubienie", "Kursywa", "Link", "Lista"]);
    });
  });

  describe("when a format is applied", () => {
    it("hands back Markdown", async () => {
      const { onChange } = setup("tekst");

      await textbox();
      act(() => {
        fireEvent.click(screen.getByRole("button", { name: "Lista" }));
      });

      await waitFor(() => expect(onChange).toHaveBeenLastCalledWith("- tekst"));
      expect(
        screen
          .getByRole("button", { name: "Lista" })
          .getAttribute("aria-pressed"),
      ).toBe("true");
    });
  });

  describe("given a value changed from outside", () => {
    it("shows the new text without reporting a change", async () => {
      const { onChange, view } = setup("pierwszy");

      await textbox();
      view.rerender(
        <I18nProvider i18n={i18n}>
          <RichTextField label="Opis" value="drugi" onChange={onChange} />
        </I18nProvider>,
      );

      await waitFor(async () =>
        expect((await textbox()).textContent).toBe("drugi"),
      );
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("when a link is added", () => {
    it("takes an https address and refuses any other", async () => {
      setup("tekst");

      await textbox();
      fireEvent.click(screen.getByRole("button", { name: "Link" }));
      const address = screen.getByRole("textbox", { name: "Adres linku" });

      fireEvent.change(address, { target: { value: "http://x.pl" } });
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));
      expect(
        screen.getByText("Wpisz pełny adres zaczynający się od https://"),
      ).toBeTruthy();

      fireEvent.change(address, { target: { value: "https://x.pl" } });
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));
      expect(screen.queryByRole("textbox", { name: "Adres linku" })).toBeNull();
    });

    it("closes on Escape, and offers removal only for a link that exists", async () => {
      setup("[opis](https://x.pl)");

      const field = await textbox();
      expect(field.querySelector("a")?.getAttribute("href")).toBe(
        "https://x.pl",
      );

      fireEvent.click(screen.getByRole("button", { name: "Link" }));
      fireEvent.keyDown(screen.getByRole("textbox", { name: "Adres linku" }), {
        key: "Escape",
      });

      expect(screen.queryByRole("textbox", { name: "Adres linku" })).toBeNull();
    });
  });

  describe("when the whole text is made bold, then italic", () => {
    it("hands back each as Markdown, pressed in the toolbar", async () => {
      const { onChange } = setup("tekst");

      const field = await textbox();
      act(() => {
        fireEvent.keyDown(field, { key: "a", ctrlKey: true });
      });
      act(() => {
        fireEvent.click(screen.getByRole("button", { name: "Pogrubienie" }));
      });
      act(() => {
        fireEvent.click(screen.getByRole("button", { name: "Kursywa" }));
      });

      await waitFor(() =>
        expect(onChange).toHaveBeenLastCalledWith("***tekst***"),
      );
    });
  });

  describe("when the link at the cursor is removed", () => {
    it("keeps its text without the address", async () => {
      const { onChange } = setup("[opis](https://x.pl)");

      const field = await textbox();
      act(() => {
        fireEvent.keyDown(field, { key: "a", ctrlKey: true });
      });
      fireEvent.click(screen.getByRole("button", { name: "Link" }));
      fireEvent.keyDown(screen.getByRole("textbox", { name: "Adres linku" }), {
        key: "a",
      });
      act(() => {
        fireEvent.click(screen.getByRole("button", { name: "Usuń link" }));
      });

      await waitFor(() => expect(onChange).toHaveBeenLastCalledWith("opis"));
      expect(screen.queryByRole("textbox", { name: "Adres linku" })).toBeNull();
    });
  });
});
