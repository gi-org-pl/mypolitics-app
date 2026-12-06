import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizMoveDialog } from "./AdminQuizMoveDialog";
import type { AdminQuizMoveDialogProps } from "./AdminQuizMoveDialog.types";

const setup = (props: Partial<AdminQuizMoveDialogProps> = {}) => {
  const handlers = { onConfirm: vi.fn(), onCancel: vi.fn() };

  renderWithI18n(
    <AdminQuizMoveDialog
      move="approve"
      isSending={false}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

const field = () => screen.getByRole("textbox") as HTMLTextAreaElement;

describe("<AdminQuizMoveDialog />", () => {
  describe("given the approve move", () => {
    it("starts with the usual reason and approves with it", () => {
      const { onConfirm } = setup();

      expect(screen.getByText("Zatwierdzić quiz?")).toBeTruthy();
      expect(field().value).toBe("Zgodny z zasadami myPolitics.");

      fireEvent.click(screen.getByRole("button", { name: "Zatwierdź" }));

      expect(onConfirm).toHaveBeenCalledWith("Zgodny z zasadami myPolitics.");
    });
  });

  describe("given the send-back move", () => {
    it("asks for the note and sends it", () => {
      const { onConfirm } = setup({ move: "send-back" });
      const send = screen.getByRole("button", {
        name: "Odeślij",
      }) as HTMLButtonElement;

      expect(field().value).toBe("");
      expect(send.disabled).toBe(true);

      fireEvent.change(field(), { target: { value: "Popraw pytanie 4." } });
      fireEvent.click(send);

      expect(onConfirm).toHaveBeenCalledWith("Popraw pytanie 4.");
    });
  });

  describe("given the unpublish move", () => {
    it("holds the slide until the note is typed, then unpublishes with it", () => {
      const { onConfirm } = setup({ move: "unpublish" });
      const slider = () =>
        screen.getByRole("slider", { name: "Przesuń, aby wycofać" });

      expect(slider().getAttribute("aria-disabled")).toBe("true");

      fireEvent.change(field(), { target: { value: "Wynik liczy się źle." } });
      fireEvent.keyDown(slider(), { key: "End" });

      expect(onConfirm).toHaveBeenCalledWith("Wynik liczy się źle.");
    });
  });

  describe.each([
    "approve",
    "unpublish",
  ] as const)("given a failure of the last %s", (move) => {
    it("says why", () => {
      setup({ move, failure: { kind: "failed" } });

      expect(screen.getByRole("alert").textContent).toBe(
        "Nie udało się. Spróbuj ponownie.",
      );
    });
  });
});
