import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationDetailsDialog } from "./OrientationDetailsDialog";
import type { OrientationDetailsDialogProps } from "./OrientationDetailsDialog.types";

const ORIENTATION = createOrientation("green", "Zielony postępowiec", {
  color: "#4eb96f",
  imageUrl: "https://example.com/green.svg",
});

const renderDialog = (props: Partial<OrientationDetailsDialogProps> = {}) => {
  const onClose = vi.fn();

  renderWithI18n(
    <OrientationDetailsDialog
      orientation={ORIENTATION}
      details={{
        name: "Zielony postępowiec",
        slogan: "Przyroda przede wszystkim",
        text: "Pierwszy wiersz.\nDrugi wiersz.",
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
    it("is a dialog named after the orientation, with its mark", () => {
      renderDialog();

      const dialog = screen.getByRole("dialog", {
        name: "Zielony postępowiec",
      });
      const mark = screen.getByTestId("orientation-avatar");

      expect(dialog).toContainElement(mark);
      expect(mark).toHaveClass("size-8");
      expect(mark.querySelector("img")).toHaveAttribute(
        "src",
        "https://example.com/green.svg",
      );
    });

    it("shows the slogan and the description, keeps the line breaks, and is described by them", () => {
      renderDialog();

      expect(screen.getByText("Przyroda przede wszystkim")).toBeVisible();
      expect(
        screen.getByText(/Pierwszy wiersz\.\s+Drugi wiersz\./),
      ).toHaveClass("whitespace-pre-line");
      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        /Przyroda przede wszystkim/,
      );
    });

    it("leaves out what the orientation does not have", () => {
      renderDialog({ details: { name: "Liberał", text: "Opis." } });

      expect(screen.getByText("Opis.")).toBeVisible();
      expect(screen.queryByText("Przyroda przede wszystkim")).toBeNull();
    });

    it("draws the texts of the author as text, never as markup", () => {
      renderDialog({
        details: { name: "<b>Liberał</b>", text: '<img src="x"> opis' },
      });

      expect(
        screen.getByRole("dialog", { name: "<b>Liberał</b>" }),
      ).toBeInTheDocument();
      expect(screen.getByText('<img src="x"> opis')).toBeInTheDocument();
    });
  });

  describe("given it is closed", () => {
    it("renders nothing", () => {
      renderDialog({ isOpen: false });

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  describe('when "Zamknij" is pressed', () => {
    it("calls onClose", () => {
      const { onClose } = renderDialog();

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
