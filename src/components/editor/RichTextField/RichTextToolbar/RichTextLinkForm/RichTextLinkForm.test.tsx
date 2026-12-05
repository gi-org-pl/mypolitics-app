import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { RichTextLinkForm } from "./RichTextLinkForm";

const setup = (href = "") => {
  const handlers = { onSave: vi.fn(), onRemove: vi.fn(), onCancel: vi.fn() };

  renderWithI18n(<RichTextLinkForm href={href} {...handlers} />);

  return handlers;
};

describe("<RichTextLinkForm />", () => {
  describe("given no link at the selection", () => {
    it("offers the address and Zapisz, without removal", () => {
      setup();

      expect(screen.getByRole("textbox", { name: "Adres linku" })).toBeTruthy();
      expect(screen.queryByRole("button", { name: "Usuń link" })).toBeNull();
    });
  });

  describe("when an address is saved", () => {
    it("says why another protocol is refused, and hands on an https one", () => {
      const { onSave } = setup();
      const address = screen.getByRole("textbox", { name: "Adres linku" });

      fireEvent.change(address, { target: { value: "ftp://x.pl" } });
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));
      expect(
        screen.getByText("Wpisz pełny adres zaczynający się od https://"),
      ).toBeTruthy();

      fireEvent.change(address, { target: { value: "https://x.pl" } });
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));
      expect(onSave).toHaveBeenCalledWith("https://x.pl");
    });
  });

  describe("given a link at the selection", () => {
    it("starts with its address and removes it on Usuń link", () => {
      const { onRemove } = setup("https://x.pl");

      expect(
        (
          screen.getByRole("textbox", {
            name: "Adres linku",
          }) as HTMLInputElement
        ).value,
      ).toBe("https://x.pl");
      fireEvent.click(screen.getByRole("button", { name: "Usuń link" }));

      expect(onRemove).toHaveBeenCalledTimes(1);
    });
  });

  describe("when a key is pressed in the form", () => {
    it("closes on Escape only", () => {
      const { onCancel } = setup();
      const address = screen.getByRole("textbox", { name: "Adres linku" });

      fireEvent.keyDown(address, { key: "a" });
      expect(onCancel).not.toHaveBeenCalled();
      fireEvent.keyDown(address, { key: "Escape" });
      expect(onCancel).toHaveBeenCalledTimes(1);
    });
  });
});
