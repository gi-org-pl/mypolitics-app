import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ConfirmDeleteModal } from "./ConfirmDeleteModal";

const setup = (description?: string) => {
  const props = { onConfirm: vi.fn(), onCancel: vi.fn() };

  renderWithI18n(
    <ConfirmDeleteModal
      isOpen
      title="Usunąć oś „Transport”?"
      description={description}
      {...props}
    />,
  );

  return props;
};

describe("<ConfirmDeleteModal />", () => {
  describe("given what is deleted and what goes with it", () => {
    it("shows the place's own question and words, and describes the dialog with them", () => {
      setup("Jest używana w module „Osie miasta”. Zniknie też z niego.");

      const dialog = screen.getByRole("dialog");
      const description = document.getElementById(
        dialog.getAttribute("aria-describedby") ?? "",
      );

      expect(screen.getByText("Usunąć oś „Transport”?")).toBeTruthy();
      expect(description?.textContent).toBe(
        "Jest używana w module „Osie miasta”. Zniknie też z niego.",
      );
    });
  });

  describe("given nothing else to say", () => {
    it("shows the question and the track only", () => {
      setup();

      expect(
        screen.getByRole("dialog").getAttribute("aria-describedby"),
      ).toBeNull();
      expect(
        screen.getByRole("slider", { name: "Przesuń, aby usunąć" }),
      ).toBeTruthy();
    });
  });

  describe("when the knob is taken to the end", () => {
    it("confirms, and there is no delete button to click", () => {
      const { onConfirm, onCancel } = setup();

      expect(screen.queryByRole("button", { name: "Usuń" })).toBeNull();

      fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });

      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(onCancel).not.toHaveBeenCalled();
    });
  });

  describe("when Anuluj is pressed", () => {
    it("cancels", () => {
      const { onConfirm, onCancel } = setup();

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(onConfirm).not.toHaveBeenCalled();
    });
  });
});
