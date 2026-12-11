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
    it("starts with the usual reason and publishes with it", () => {
      const { onConfirm } = setup();

      expect(screen.getByText("Opublikować quiz?")).toBeTruthy();
      expect(field().value).toBe("Zgodny z zasadami myPolitics.");

      fireEvent.click(screen.getByRole("button", { name: "Opublikuj" }));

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

  describe.each([
    ["reject", "Odrzucić quiz?", "Przesuń, aby odrzucić"],
    ["remove", "Usunąć quiz z publikacji?", "Przesuń, aby usunąć"],
  ] as const)("given the final move %s", (move, title, slide) => {
    it("says it cannot be undone and holds the slide until the reason is typed", () => {
      const { onConfirm } = setup({ move });
      const slider = () => screen.getByRole("slider", { name: slide });

      expect(screen.getByText(title)).toBeTruthy();
      expect(screen.getByText(/Tego nie da się cofnąć/)).toBeTruthy();
      expect(slider().getAttribute("aria-disabled")).toBe("true");

      fireEvent.change(field(), { target: { value: "Wynik liczy się źle." } });
      fireEvent.keyDown(slider(), { key: "End" });

      expect(onConfirm).toHaveBeenCalledWith("Wynik liczy się źle.");
    });
  });

  describe("given a move refused for want of the reviewer role", () => {
    it("says that only a reviewer can do it", () => {
      setup({ move: "send-back", failure: { kind: "reviewer-required" } });

      expect(screen.getByRole("alert").textContent).toBe(
        "Ten krok może zrobić tylko recenzent. Rolę recenzenta daje grupa w Google Workspace.",
      );
    });
  });

  describe.each(["approve", "remove"] as const)(
    "given a failure of the last %s",
    (move) => {
      it("says why", () => {
        setup({ move, failure: { kind: "failed" } });

        expect(screen.getByRole("alert").textContent).toBe(
          "Nie udało się. Spróbuj ponownie.",
        );
      });
    },
  );
});
