import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { renderWithInlineClose } from "@/utils/vitest/renderWithInlineClose";

import { SlideConfirmModal } from "./SlideConfirmModal";

const setup = (description?: string) => {
  const props = { onConfirm: vi.fn(), onCancel: vi.fn() };

  renderWithI18n(
    <SlideConfirmModal
      isOpen
      title="Usunąć oś „Transport”?"
      description={description}
      {...props}
    />,
  );

  return props;
};

describe("<SlideConfirmModal />", () => {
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

  describe("when Escape is pressed in a dialog opened from a drawer", () => {
    it("cancels once and leaves the drawer alone", () => {
      const onCancel = vi.fn();
      const onDrawerKeyDown = vi.fn();

      renderWithI18n(
        <section onKeyDown={onDrawerKeyDown}>
          <SlideConfirmModal
            isOpen
            title="Usunąć oś „Transport”?"
            onConfirm={vi.fn()}
            onCancel={onCancel}
          />
        </section>,
      );

      fireEvent.keyDown(screen.getByRole("slider"), { key: "Escape" });

      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(onDrawerKeyDown).not.toHaveBeenCalled();
    });
  });

  describe("given a field, its own words for the track and a disabled slide", () => {
    it("shows the field above the track, names the slider with the words and holds the knob", () => {
      const onConfirm = vi.fn();

      renderWithI18n(
        <SlideConfirmModal
          isOpen
          title="Zawiesić konto?"
          slideLabel="Przesuń, aby zawiesić"
          isDisabled
          onConfirm={onConfirm}
          onCancel={vi.fn()}
        >
          <label>
            Powód
            <textarea />
          </label>
        </SlideConfirmModal>,
      );

      const slider = screen.getByRole("slider", {
        name: "Przesuń, aby zawiesić",
      });

      expect(screen.getByRole("textbox", { name: "Powód" })).toBeTruthy();
      expect(slider.getAttribute("aria-disabled")).toBe("true");

      fireEvent.keyDown(slider, { key: "End" });

      expect(onConfirm).not.toHaveBeenCalled();
    });
  });

  describe("when the parent renders again with a new close callback", () => {
    it("leaves the focus where it was", () => {
      const { rerender } = renderWithInlineClose((close) => (
        <SlideConfirmModal
          isOpen
          title="Usunąć oś „Transport”?"
          onConfirm={vi.fn()}
          onCancel={close}
        />
      ));
      const control = screen.getByRole("slider");

      control.focus();
      rerender();

      expect(control).toHaveFocus();
    });
  });
});
