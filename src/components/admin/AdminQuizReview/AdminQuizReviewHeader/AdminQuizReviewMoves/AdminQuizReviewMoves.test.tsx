import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { SurveyReviewStatus } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizReviewMoves } from "./AdminQuizReviewMoves";

const isPhone = vi.hoisted(() => ({ current: false }));

vi.mock("@/utils/dom/useMediaQuery", () => ({
  useMediaQuery: () => isPhone.current,
}));

const setup = (
  status: SurveyReviewStatus = "READY_FOR_REVIEW",
  onShowAddresses?: () => void,
) => {
  const onOpen = vi.fn();

  renderWithI18n(
    <AdminQuizReviewMoves
      status={status}
      onShowAddresses={onShowAddresses}
      onOpen={onOpen}
    />,
  );

  return onOpen;
};

const buttonNames = () =>
  screen
    .getAllByRole("button")
    .map((button) => button.getAttribute("aria-label") ?? button.textContent);

describe("<AdminQuizReviewMoves />", () => {
  beforeEach(() => {
    isPhone.current = false;
  });

  describe("given a quiz in review", () => {
    it("offers every move side by side, publishing last", () => {
      setup();

      expect(buttonNames()).toEqual([
        "Odrzuć",
        "Odeślij do poprawy",
        "Opublikuj",
      ]);
    });

    it("keeps only publishing in the row of a phone, the rest in a menu", () => {
      isPhone.current = true;

      const onOpen = setup();

      expect(buttonNames()).toEqual(["Opublikuj", "Więcej: Decyzja"]);

      fireEvent.click(screen.getByRole("button", { name: "Więcej: Decyzja" }));
      expect(screen.getByRole("menuitem", { name: "Odrzuć" })).toHaveClass(
        "text-gi-red",
      );
      fireEvent.click(
        screen.getByRole("menuitem", { name: "Odeślij do poprawy" }),
      );

      expect(onOpen).toHaveBeenCalledWith("send-back");
    });
  });

  describe("given a published quiz on a phone", () => {
    it("shows its only move without a menu", () => {
      isPhone.current = true;
      setup("PUBLISHED");

      expect(buttonNames()).toEqual(["Usuń z publikacji"]);
    });
  });

  describe("given a quiz without an address on a phone", () => {
    it("cannot be published, and what is missing leads to the field", () => {
      const onShowAddresses = vi.fn();

      isPhone.current = true;
      setup("READY_FOR_REVIEW", onShowAddresses);

      const publish = screen.getByRole("button", { name: "Opublikuj" });

      expect(publish).toBeDisabled();
      expect(publish).toHaveAccessibleDescription("Brak adresu");

      fireEvent.click(screen.getByRole("button", { name: "Ustaw adres" }));

      expect(onShowAddresses).toHaveBeenCalledOnce();
    });
  });

  describe("given a status without moves", () => {
    it("shows nothing", () => {
      setup("REJECTED");

      expect(screen.queryByRole("button")).toBeNull();
    });
  });
});
