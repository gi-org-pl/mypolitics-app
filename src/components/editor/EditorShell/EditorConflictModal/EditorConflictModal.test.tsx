import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { renderWithInlineClose } from "@/utils/vitest/renderWithInlineClose";

import { EditorConflictModal } from "./EditorConflictModal";

describe("<EditorConflictModal />", () => {
  describe("given a conflict", () => {
    it("offers to load the stored draft or to export this tab's version", () => {
      const onReload = vi.fn();
      const onExport = vi.fn();
      renderWithI18n(
        <EditorConflictModal isOpen onReload={onReload} onExport={onExport} />,
      );

      expect(
        screen.getByText("Szkic zmienił się w innej karcie"),
      ).toBeVisible();
      fireEvent.click(
        screen.getByRole("button", { name: "Eksportuj tę wersję" }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Wczytaj zapisany szkic" }),
      );

      expect(onExport).toHaveBeenCalledTimes(1);
      expect(onReload).toHaveBeenCalledTimes(1);
    });
  });

  describe("given another device's change of the account's copy", () => {
    it("offers to load the account's version or to export this one", () => {
      const onReload = vi.fn();
      renderWithI18n(
        <EditorConflictModal
          isOpen
          isFromAccount
          onReload={onReload}
          onExport={vi.fn()}
        />,
      );

      expect(
        screen.getByText("Quiz zmienił się na innym urządzeniu"),
      ).toBeVisible();
      expect(screen.getByText(/nie zostały zapisane na koncie/)).toBeVisible();
      fireEvent.click(
        screen.getByRole("button", { name: "Wczytaj wersję z konta" }),
      );

      expect(onReload).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a load that could not read the draft", () => {
    it.each([
      [true, "Nie udało się wczytać wersji z konta - spróbuj za chwilę"],
      [false, "Nie udało się wczytać szkicu - spróbuj za chwilę"],
    ])("says so (from the account: %s)", (isFromAccount, text) => {
      renderWithI18n(
        <EditorConflictModal
          isOpen
          isFromAccount={isFromAccount}
          isReloadFailed
          onReload={vi.fn()}
          onExport={vi.fn()}
        />,
      );

      expect(screen.getByRole("alert")).toHaveTextContent(text);
    });
  });

  describe("given no conflict", () => {
    it("is not shown", () => {
      renderWithI18n(
        <EditorConflictModal
          isOpen={false}
          onReload={vi.fn()}
          onExport={vi.fn()}
        />,
      );

      expect(screen.queryByText("Szkic zmienił się w innej karcie")).toBeNull();
    });
  });

  describe("when the parent renders again with a new close callback", () => {
    it("leaves the focus where it was", () => {
      const { rerender } = renderWithInlineClose((close) => (
        <EditorConflictModal isOpen onReload={close} onExport={vi.fn()} />
      ));
      const control = screen.getByRole("button", {
        name: "Wczytaj zapisany szkic",
      });

      control.focus();
      rerender();

      expect(control).toHaveFocus();
    });
  });
});
