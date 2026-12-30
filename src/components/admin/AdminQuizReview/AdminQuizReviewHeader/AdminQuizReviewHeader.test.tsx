import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { SurveyReviewStatus } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizReviewHeader } from "./AdminQuizReviewHeader";
import type { AdminQuizReviewHeaderProps } from "./AdminQuizReviewHeader.types";

const setup = (props: Partial<AdminQuizReviewHeaderProps> = {}) => {
  const onOpen = vi.fn();

  renderWithI18n(
    <MemoryRouter>
      <AdminQuizReviewHeader
        title="Jak oszczędzać wodę w mieście?"
        status="READY_FOR_REVIEW"
        isPublic
        canAssignOwner
        onOpen={onOpen}
        {...props}
      />
    </MemoryRouter>,
  );

  return onOpen;
};

const buttonNames = () =>
  screen.getAllByRole("button").map((button) => button.textContent);

describe("<AdminQuizReviewHeader />", () => {
  describe("given a quiz in review", () => {
    it("shows the way back, the title, the status and its moves", () => {
      setup();

      expect(
        screen
          .getByRole("link", { name: "Quizy do sprawdzenia" })
          .getAttribute("href"),
      ).toBe("/admin/quizzes");
      expect(
        screen.getByRole("heading", { name: "Jak oszczędzać wodę w mieście?" }),
      ).toBeTruthy();
      expect(screen.getByText("Czeka na sprawdzenie")).toBeTruthy();
      expect(buttonNames()).toEqual([
        "Odrzuć",
        "Odeślij do poprawy",
        "Opublikuj",
        "Ustaw autora",
      ]);
    });
  });

  describe.each<[SurveyReviewStatus, string[]]>([
    ["DRAFT", ["Ustaw autora"]],
    ["BACK_FOR_FIXES", ["Ustaw autora"]],
    ["PUBLISHED", ["Usuń z publikacji", "Ustaw autora"]],
    ["NEWER_VERSION_PUBLISHED", ["Ustaw autora"]],
    ["REJECTED", ["Ustaw autora"]],
    ["REMOVED", ["Ustaw autora"]],
  ])("given a quiz in %s", (status, buttons) => {
    it("offers the moves of that status", () => {
      setup({ status });

      expect(buttonNames()).toEqual(buttons);
    });
  });

  describe("given a reviewer who is not an admin", () => {
    it("offers the moves without assigning an author", () => {
      setup({ canAssignOwner: false });

      expect(buttonNames()).toEqual([
        "Odrzuć",
        "Odeślij do poprawy",
        "Opublikuj",
      ]);
    });
  });

  describe("given no word on who may assign an author", () => {
    it("does not offer it", () => {
      renderWithI18n(
        <MemoryRouter>
          <AdminQuizReviewHeader status="DRAFT" onOpen={vi.fn()} />
        </MemoryRouter>,
      );

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given a published quiz that is not listed, without a title", () => {
    it("says so and names the quiz as untitled", () => {
      setup({ status: "PUBLISHED", isPublic: false, title: undefined });

      expect(screen.getByText("Tylko z linkiem")).toBeTruthy();
      expect(
        screen.getByRole("heading", { name: "Quiz bez tytułu" }),
      ).toBeTruthy();
    });
  });

  describe("when a move or the author button is pressed", () => {
    it("opens its dialog", () => {
      const onOpen = setup();

      fireEvent.click(screen.getByRole("button", { name: "Opublikuj" }));
      fireEvent.click(screen.getByRole("button", { name: "Odrzuć" }));
      fireEvent.click(screen.getByRole("button", { name: "Ustaw autora" }));

      expect(onOpen.mock.calls).toEqual([["approve"], ["reject"], ["owner"]]);
    });
  });

  describe("given a quiz in review without an address", () => {
    it("does not publish it, says what is missing and leads to it", () => {
      const onShowAddresses = vi.fn();
      const onOpen = setup({ onShowAddresses });
      const publish = screen.getByRole("button", { name: "Opublikuj" });

      expect(publish).toBeDisabled();
      expect(publish).toHaveAccessibleDescription("Brak adresu");
      expect(screen.getByRole("button", { name: "Odrzuć" })).toBeEnabled();

      fireEvent.click(publish);
      fireEvent.click(screen.getByRole("button", { name: "Ustaw adres" }));

      expect(onOpen).not.toHaveBeenCalled();
      expect(onShowAddresses).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a quiz without an address that cannot be published now", () => {
    it.each<SurveyReviewStatus>(["DRAFT", "PUBLISHED"])(
      "says nothing about it in %s",
      (status) => {
        setup({ status, onShowAddresses: vi.fn() });

        expect(screen.queryByText("Brak adresu")).not.toBeInTheDocument();
      },
    );
  });

  describe("given a way to open the quiz in the editor", () => {
    it("offers it beside assigning the author", () => {
      const onOpenInEditor = vi.fn();

      setup({ onOpenInEditor });
      fireEvent.click(
        screen.getByRole("button", { name: "Otwórz w edytorze" }),
      );

      expect(onOpenInEditor).toHaveBeenCalledTimes(1);
      expect(buttonNames()).toContain("Ustaw autora");
    });

    it("waits while the quiz is opened", () => {
      setup({ onOpenInEditor: vi.fn(), isOpeningInEditor: true });

      expect(
        screen.getByRole("button", { name: /Otwórz w edytorze/ }),
      ).toBeDisabled();
    });
  });

  describe("given no way to open the quiz in the editor", () => {
    it("has no such button", () => {
      setup();

      expect(
        screen.queryByRole("button", { name: "Otwórz w edytorze" }),
      ).toBeNull();
    });
  });
});
