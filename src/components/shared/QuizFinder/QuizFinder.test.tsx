import { act, fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CLICK_ANIMATION_MS } from "@/components/survey/SurveyAnswer/SurveyAnswer.constants";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizFinder } from "./QuizFinder";

const renderSection = (address = "/") =>
  renderWithI18n(
    <MemoryRouter initialEntries={[address]}>
      <QuizFinder catalogue={QUIZ_CATALOGUE} />
    </MemoryRouter>,
  );

const answer = (name: string) => {
  vi.useFakeTimers();
  fireEvent.click(screen.getByRole("radio", { name }));
  act(() => {
    vi.advanceTimersByTime(CLICK_ANIMATION_MS);
  });
  vi.useRealTimers();
};

describe("<QuizFinder />", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  describe("while the quizzes are read", () => {
    it("holds the place of the first question and announces nothing", () => {
      renderWithI18n(
        <MemoryRouter initialEntries={["/?finder=world.any.any"]}>
          <QuizFinder catalogue={[]} isLoading />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("region", { name: "Znajdź quiz dla siebie" }),
      ).toHaveAttribute("aria-busy", "true");
      expect(screen.queryByRole("radio")).not.toBeInTheDocument();
      expect(screen.getByRole("status")).toBeEmptyDOMElement();
    });
  });

  describe("given no quizzes to choose from", () => {
    it("is not there", () => {
      const { container } = renderWithI18n(
        <MemoryRouter>
          <QuizFinder catalogue={[]} />
        </MemoryRouter>,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given the catalogue of the app", () => {
    it("is a section named by its heading that asks the first of three questions", () => {
      renderSection();

      expect(
        screen.getByRole("region", { name: "Znajdź quiz dla siebie" }),
      ).toBeInTheDocument();
      expect(screen.getByText("pytanie 1 z 3")).toBeInTheDocument();
      expect(
        screen.getAllByRole("radio").map((radio) => radio.textContent),
      ).toEqual([
        "Wybory",
        "Polityka",
        "Historia",
        "Świat",
        "Rozrywka",
        "Wszystko jedno",
      ]);
      expect(
        screen.getByRole("button", { name: "Poprzednie pytanie" }),
      ).toBeDisabled();
      expect(screen.getByRole("status")).toBeEmptyDOMElement();
    });

    it("draws the pictures of the answers on their buttons and over the question", () => {
      renderSection();

      const radios = screen.getAllByRole("radio");

      for (const radio of radios) {
        expect(
          within(radio).getByTestId("orientation-avatar"),
        ).toBeInTheDocument();
      }
      // The answer that asks nothing illustrates nothing.
      expect(screen.getAllByTestId("orientation-avatar")).toHaveLength(
        radios.length * 2 - 1,
      );
    });
  });

  describe("when every question is answered", () => {
    it("folds the answers into pills and lists the quizzes that fit, the best first, with the focus on it", () => {
      renderSection();

      answer("Historia");

      expect(screen.getByText("pytanie 2 z 3")).toBeInTheDocument();
      expect(
        screen.getByRole("radiogroup", { name: "Co ma pokazać wynik?" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("radio", { name: "Tożsamość" })).toHaveFocus();

      answer("Partie");
      answer("do 10 min");

      expect(screen.queryByRole("radiogroup")).not.toBeInTheDocument();
      expect(
        within(screen.getByRole("list", { name: "Twoje odpowiedzi" }))
          .getAllByRole("button")
          .map((button) => button.textContent),
      ).toEqual(["Temat: Historia", "Wynik: Partie", "Czas: do 10 min"]);

      const first = screen.getByRole("link", { name: "Polskie Lata 90." });

      expect(first).toHaveAttribute("href", "/quizzes/test-polityczny-lat-90");
      expect(first).toHaveFocus();
      expect(screen.getByTestId("quiz-finder-surface")).toContainElement(first);
      expect(screen.getByRole("status").textContent).toMatch(/^Pasuj/);
    });
  });

  describe("when the person goes back a question", () => {
    it("asks it again with the answer given marked", () => {
      renderSection();

      answer("Historia");
      fireEvent.click(
        screen.getByRole("button", { name: "Poprzednie pytanie" }),
      );

      expect(screen.getByText("pytanie 1 z 3")).toBeInTheDocument();
      expect(screen.getByRole("radio", { name: "Historia" })).toHaveAttribute(
        "aria-checked",
        "true",
      );
      expect(screen.getByRole("radio", { name: "Historia" })).toHaveFocus();
    });
  });

  describe("given an address with every answer", () => {
    it("opens at the quizzes found, without taking the focus", () => {
      renderSection("/?finder=elections.candidate.short");

      expect(
        screen.getByRole("link", { name: "Quiz Prezydencki 2025" }),
      ).not.toHaveFocus();
      expect(
        screen.getByRole("button", {
          name: "Zmień odpowiedź - Wynik: Kandydaci",
        }),
      ).toBeInTheDocument();
    });

    it("opens a question again from its pill, and starts over from the button", () => {
      renderSection("/?finder=elections.candidate.short");

      fireEvent.click(
        screen.getByRole("button", {
          name: "Zmień odpowiedź - Czas: do 10 min",
        }),
      );

      expect(screen.getByText("pytanie 3 z 3")).toBeInTheDocument();
      expect(screen.getByRole("radio", { name: "do 10 min" })).toHaveFocus();

      answer("20+ min");

      fireEvent.click(screen.getByRole("button", { name: "Zacznij od nowa" }));

      expect(screen.getByText("pytanie 1 z 3")).toBeInTheDocument();
      expect(screen.getByRole("radio", { name: "Wybory" })).not.toHaveAttribute(
        "aria-checked",
        "true",
      );
      expect(screen.getByRole("status")).toBeEmptyDOMElement();
    });
  });
});
