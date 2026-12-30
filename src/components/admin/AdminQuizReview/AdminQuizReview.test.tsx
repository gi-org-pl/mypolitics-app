import { fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { AdminQuizState } from "@/types/admin";
import { toReviewedVersions } from "@/utils/admin/quizzes/reviewedQuizzes.fixtures";
import { createProjectStatistics } from "@/utils/admin/statistics/statistics.fixtures";
import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { AdminQuizReview } from "./AdminQuizReview";
import type { AdminQuizReviewProps } from "./AdminQuizReview.types";

const READY = {
  kind: "ready",
  status: "READY_FOR_REVIEW",
  details: {
    survey: createSurvey({
      id: "s1",
      name: "Jak oszczędzać wodę w mieście?",
    }),
    isPublic: true,
    slugs: ["woda"],
  },
  tags: ["history"],
} satisfies AdminQuizState;

const WAITING_VERSION: AdminQuizState = {
  ...READY,
  details: {
    ...READY.details,
    survey: { ...READY.details.survey, id: "waiting-2" },
  },
};

const setup = (
  props: Partial<AdminQuizReviewProps> = {},
  address = "/admin/quizzes/s1",
) => {
  const handlers = {
    onRetry: vi.fn(),
    onOpen: vi.fn(),
    onToggleTag: vi.fn(),
  };
  const onSlugsChange = vi.fn(async () => true);

  renderWithI18n(
    <MemoryRouter initialEntries={[address]}>
      <AdminQuizReview
        state={READY}
        tags={["history"]}
        slugs={{
          slugs: ["woda", "deszczowka"],
          isSaving: false,
          onChange: onSlugsChange,
        }}
        versions={[]}
        statistics={{ state: { kind: "loading" }, onRetry: vi.fn() }}
        {...handlers}
        {...props}
      />
    </MemoryRouter>,
  );

  return { ...handlers, onSlugsChange };
};

describe("<AdminQuizReview />", () => {
  describe("while the quiz is read", () => {
    it("shows grey blocks, busy", () => {
      setup({ state: { kind: "loading" } });

      expect(
        screen.getByLabelText("Wczytujemy quiz").getAttribute("aria-busy"),
      ).toBe("true");
    });

    it("stands still under reduced motion", () => {
      setup({ state: { kind: "loading" } });

      for (const bar of screen.getByLabelText("Wczytujemy quiz").children) {
        expect(bar).toHaveClass("animate-pulse", "motion-reduce:animate-none");
      }
    });
  });

  describe("given a quiz in review without an address", () => {
    const withoutAddress = {
      slugs: { slugs: [], isSaving: false, onChange: vi.fn() },
    };

    it("keeps it from being published and leads to the address field", () => {
      setup(withoutAddress);

      expect(screen.getByRole("button", { name: "Opublikuj" })).toBeDisabled();

      fireEvent.click(screen.getByRole("button", { name: "Ustaw adres" }));

      expect(screen.getByRole("textbox", { name: "Nowy adres" })).toHaveFocus();
    });

    it("leads to the address field from the results too", () => {
      setup(withoutAddress, "/admin/quizzes/s1?view=results");

      expect(screen.queryByRole("textbox", { name: "Nowy adres" })).toBeNull();

      fireEvent.click(screen.getByRole("button", { name: "Ustaw adres" }));

      expect(screen.getByRole("tab", { name: "Ustawienia" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
      expect(screen.getByRole("textbox", { name: "Nowy adres" })).toHaveFocus();
    });

    it("lets a new version that takes over an address be published", () => {
      setup({
        ...withoutAddress,
        state: { ...READY, takenOverAddress: { slugs: ["woda"] } },
      });

      expect(screen.getByRole("button", { name: "Opublikuj" })).toBeEnabled();
      expect(screen.queryByText("Brak adresu")).not.toBeInTheDocument();
      expect(screen.getByText("woda")).toBeInTheDocument();
    });
  });

  describe("given the parts of the quiz", () => {
    it("shows how much it is solved in a tab of its own", () => {
      setup(
        {
          statistics: {
            state: { kind: "ready", statistics: createProjectStatistics(1240) },
            onRetry: vi.fn(),
          },
        },
        "/admin/quizzes/s1?view=statistics",
      );

      expect(
        screen.getByRole("tabpanel", { name: "Statystyki" }),
      ).toHaveTextContent(/1\s?240/);
    });

    it("opens the settings first and the results in their place", () => {
      setup({
        state: {
          ...READY,
          details: { ...READY.details, survey: identityResultQuiz },
        },
      });

      expect(
        screen.getByRole("tabpanel", { name: "Ustawienia" }),
      ).toContainElement(screen.getByRole("region", { name: "Adresy" }));

      fireEvent.click(screen.getByRole("tab", { name: "Wyniki" }));

      expect(screen.getByRole("tabpanel", { name: "Wyniki" })).toContainElement(
        screen.getByRole("button", { name: "Losuj wynik" }),
      );
      expect(screen.queryByRole("region", { name: "Adresy" })).toBeNull();
    });
  });

  describe("given a quiz that could not be read", () => {
    it("offers a retry", () => {
      const { onRetry } = setup({ state: { kind: "failed" } });

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });

  describe("given no such quiz", () => {
    it("says so and leads back to the list", () => {
      setup({ state: { kind: "not-found" } });

      expect(screen.getByText("Nie ma takiego quizu")).toBeTruthy();
      expect(
        screen
          .getByRole("link", { name: "Wróć do listy quizów" })
          .getAttribute("href"),
      ).toBe("/admin/quizzes");
    });
  });

  describe("given the quiz and a step just done", () => {
    it("shows the header and the notice, leads to the content and opens the dialogs", () => {
      const { onOpen } = setup({ notice: "approve" });

      expect(
        screen.getByRole("heading", { name: "Jak oszczędzać wodę w mieście?" }),
      ).toBeTruthy();
      expect(screen.getByRole("status").textContent).toBe(
        "Quiz opublikowany. Przyjmuje już odpowiedzi.",
      );
      expect(
        screen.getByRole("link", { name: "Otwórz w edytorze" }),
      ).toHaveAttribute("href", "/admin/quizzes/s1/editor");

      fireEvent.click(
        screen.getByRole("button", { name: "Odeślij do poprawy" }),
      );

      expect(onOpen).toHaveBeenCalledWith("send-back");
    });
  });

  describe("given the tags of the quiz", () => {
    it("shows them pressed and passes a toggle on", () => {
      const { onToggleTag } = setup({ tagsFailure: { kind: "failed" } });

      expect(screen.getByRole("button", { name: "Historia" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      expect(screen.getByRole("alert")).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Wybory" }));

      expect(onToggleTag).toHaveBeenCalledWith("elections");
    });

    it("shows the special tags apart, as switches", () => {
      const { onToggleTag } = setup({ tags: ["history", "listing"] });
      const special = screen.getByRole("region", { name: "Tagi specjalne" });

      expect(
        within(special).getByRole("switch", { name: "Na liście" }),
      ).toBeChecked();

      fireEvent.click(
        within(special).getByRole("switch", { name: "Główny quiz" }),
      );

      expect(onToggleTag).toHaveBeenCalledWith("hero");
    });
  });

  describe("given the slugs of the quiz", () => {
    it("lists their addresses and passes a change on", () => {
      const { onSlugsChange } = setup();
      const addresses = screen.getByRole("region", { name: "Adresy" });

      expect(addresses).toHaveTextContent("/quizzes/woda");

      fireEvent.click(
        screen.getByRole("button", {
          name: "Ustaw jako główny: /quizzes/deszczowka",
        }),
      );

      expect(onSlugsChange).toHaveBeenCalledWith(["deszczowka", "woda"]);
    });
  });

  describe("given the type of the quiz, and none for a reviewer", () => {
    it("offers it and passes a change on", () => {
      const onChange = vi.fn();

      setup({
        type: {
          type: "COMMUNITY",
          isLocked: false,
          isSaving: false,
          onChange,
          onSendAgain: vi.fn(),
        },
      });
      fireEvent.click(screen.getByRole("radio", { name: "Oficjalny" }));

      expect(onChange).toHaveBeenCalledWith("OFFICIAL");
    });

    it("shows no type without one", () => {
      setup();

      expect(screen.queryByRole("region", { name: "Rodzaj quizu" })).toBeNull();
    });
  });

  describe("given an admin and a reviewer who is not one", () => {
    it("lets the admin change the account of the quiz", () => {
      const { onOpen } = setup({
        owner: { kind: "none" },
        canChangeOwner: true,
      });

      fireEvent.click(screen.getByRole("button", { name: "Przypisz konto" }));

      expect(onOpen).toHaveBeenCalledWith("owner");
    });

    it("shows no account to the reviewer", () => {
      setup();

      expect(screen.queryByRole("region", { name: "Konto" })).toBeNull();
    });
  });

  describe("given a quiz with several authors on somebody's account", () => {
    it("keeps all the authors when the account changes", () => {
      const { survey } = READY.details;

      setup({
        state: {
          ...READY,
          details: {
            ...READY.details,
            survey: {
              ...survey,
              authors: [
                { id: "a1", name: "Ala Nowak" },
                { id: "a2", name: "Koło Naukowe Socjologii" },
              ],
            },
          },
        },
        owner: { kind: "none" },
        canChangeOwner: true,
      });

      expect(screen.getByText("Bez konta")).toBeInTheDocument();
      expect(screen.getByText("Ala Nowak")).toBeInTheDocument();
      expect(screen.getByText("Koło Naukowe Socjologii")).toBeInTheDocument();
    });
  });

  describe("given a quiz with more versions", () => {
    it("tells which one this is", () => {
      setup({ versions: toReviewedVersions(3), state: WAITING_VERSION });

      expect(
        screen.getByRole("button", { name: "Wersja 3 z 3" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a quiz sent back in this visit", () => {
    it("names it Do poprawy and shows the note", () => {
      setup({
        state: {
          ...READY,
          status: "BACK_FOR_FIXES",
          reviewNote: "Popraw pytanie 4.",
        },
      } as Partial<AdminQuizReviewProps>);

      expect(screen.getByText("Do poprawy")).toBeTruthy();
      expect(screen.getByText("Popraw pytanie 4.")).toBeInTheDocument();
    });
  });
});
