import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ConsentDialogFrame } from "./ConsentDialogFrame";

const renderFrame = (onClose?: () => void) =>
  renderWithI18n(
    <ConsentDialogFrame titleId="title" onClose={onClose}>
      <h2 id="title">Cenimy Twoją prywatność</h2>
    </ConsentDialogFrame>,
  );

describe("<ConsentDialogFrame />", () => {
  describe("given its content", () => {
    it("is a modal dialog named by the title of the content, with the focus in it", () => {
      renderFrame();

      const dialog = screen.getByRole("dialog", {
        name: "Cenimy Twoją prywatność",
      });

      expect(dialog).toHaveAttribute("aria-modal", "true");
      expect(dialog).toHaveFocus();
    });

    it("carries the long logo of the foundation", () => {
      renderFrame();

      expect(
        screen.getByRole("img", { name: "Generacja Innowacja" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a way to close it", () => {
    it("has a close button that uses it", () => {
      const onClose = vi.fn();

      renderFrame(onClose);
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(onClose).toHaveBeenCalledOnce();
    });
  });

  describe("given no way to close it", () => {
    it("has no close button, and Escape does not close it", () => {
      renderFrame();

      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
  });

  describe("when Escape is pressed in a dialog that may be closed", () => {
    it("closes it", () => {
      const onClose = vi.fn();

      renderFrame(onClose);
      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

      expect(onClose).toHaveBeenCalledOnce();
    });
  });
});
