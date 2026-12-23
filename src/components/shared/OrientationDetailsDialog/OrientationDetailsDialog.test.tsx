import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { renderWithInlineClose } from "@/utils/vitest/renderWithInlineClose";

import { OrientationDetailsDialog } from "./OrientationDetailsDialog";
import type { OrientationDetailsDialogProps } from "./OrientationDetailsDialog.types";

const ORIENTATION = createOrientation("green", "Zielony postępowiec", {
  color: "#4eb96f",
});

const renderDialog = (props: Partial<OrientationDetailsDialogProps> = {}) => {
  const onClose = vi.fn();

  renderWithI18n(
    <OrientationDetailsDialog
      orientation={ORIENTATION}
      details={{
        name: "Zielony postępowiec",
        shortText: "Przyroda przede wszystkim.",
        longText: "Przyroda i klimat przede wszystkim.",
      }}
      isOpen
      onClose={onClose}
      {...props}
    />,
  );

  return { onClose };
};

describe("<OrientationDetailsDialog />", () => {
  describe("given it is open", () => {
    it("is a dialog named after the orientation, headed by its chip and described by its description", () => {
      renderDialog();

      const dialog = screen.getByRole("dialog", {
        name: "Zielony postępowiec",
      });

      expect(dialog).toContainElement(screen.getByTestId("orientation-chip"));
      expect(dialog).toHaveAccessibleDescription("Przyroda przede wszystkim.");
      expect(dialog).toContainElement(
        screen.getByRole("button", { name: "Pokaż pełny opis" }),
      );
    });

    it("draws the texts of the author as text, never as markup", () => {
      renderDialog({
        details: { name: "<b>Liberał</b>", shortText: '<img src="x"> opis' },
      });

      expect(
        screen.getByRole("dialog", { name: "<b>Liberał</b>" }),
      ).toBeInTheDocument();
      expect(screen.getByText('<img src="x"> opis')).toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });

  describe("given the result can be compared with it", () => {
    it('offers "Porównaj" at its foot', () => {
      const onCompare = vi.fn();

      renderDialog({ onCompare });

      fireEvent.click(screen.getByRole("button", { name: "Porównaj" }));

      expect(onCompare).toHaveBeenCalledTimes(1);
    });
  });

  describe("given an orientation with no description", () => {
    it('is the head and "Porównaj" alone: no description box, no control, no description', () => {
      renderDialog({ details: { name: "Liberał" }, onCompare: vi.fn() });

      expect(
        screen.getByRole("dialog", { name: "Liberał" }),
      ).not.toHaveAttribute("aria-describedby");
      expect(
        screen.queryByTestId("orientation-details-body"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Pokaż pełny opis" }),
      ).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Porównaj" })).toBeVisible();
    });
  });

  describe("given it cannot", () => {
    it('has no "Porównaj"', () => {
      renderDialog();

      expect(
        screen.queryByRole("button", { name: "Porównaj" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given it is closed", () => {
    it("renders nothing", () => {
      renderDialog({ isOpen: false });

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  describe("when Escape is pressed", () => {
    it("calls onClose", () => {
      const { onClose } = renderDialog();

      fireEvent.keyDown(document, { key: "Escape" });

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the parent renders again with a new close callback", () => {
    it("leaves the focus where it was", () => {
      const { rerender } = renderWithInlineClose((close) => (
        <OrientationDetailsDialog
          orientation={ORIENTATION}
          details={{ name: "Liberał" }}
          isOpen
          onClose={close}
          onCompare={vi.fn()}
        />
      ));
      const control = screen.getByRole("button", { name: "Porównaj" });

      control.focus();
      rerender();

      expect(control).toHaveFocus();
    });
  });
});
