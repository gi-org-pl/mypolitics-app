import { act, fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CLICK_ANIMATION_MS } from "@/components/survey/SurveyAnswer/SurveyAnswer.constants";
import { HOME_FIRST_QUESTION } from "@/constants/home";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeFirstQuestion } from "./HomeFirstQuestion";

const QUESTION = "Rząd powinien promować postawy patriotyczne wśród obywateli.";

const renderSection = () =>
  renderWithI18n(
    <MemoryRouter>
      <HomeFirstQuestion
        quiz={createCatalogueQuiz()}
        question={HOME_FIRST_QUESTION}
      />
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

describe("<HomeFirstQuestion />", () => {
  afterEach(() => {
    vi.useRealTimers();
    sessionStorage.clear();
  });

  describe("given the identity quiz's first question", () => {
    it("is a section named by its heading", () => {
      renderSection();

      expect(
        screen.getByRole("region", { name: "Zacznij quiz tutaj" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 2, name: "Zacznij quiz tutaj" }),
      ).toBeInTheDocument();
    });

    it("asks it as the questionnaire does, with its four answers as one radio group", () => {
      renderSection();

      expect(screen.getByText("pytanie 1 z 102")).toBeInTheDocument();
      expect(screen.getByText(QUESTION)).toBeInTheDocument();
      expect(
        screen.getAllByRole("radio").map((radio) => radio.textContent),
      ).toEqual([
        "Zdecydowanie za",
        "Częściowo za",
        "Częściowo przeciw",
        "Zdecydowanie przeciw",
      ]);
      expect(screen.getByRole("status")).toBeEmptyDOMElement();
    });
  });

  describe("when an answer is chosen", () => {
    it("replaces the answers with the result and its map, and says so", async () => {
      renderSection();

      answer("Częściowo za");

      expect(screen.queryByRole("radiogroup")).not.toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent(
        "Zapisaliśmy odpowiedź - kontynuuj quiz",
      );
      expect(
        screen.getByText("Zostało 101 pytań do Twojej tożsamości."),
      ).toBeInTheDocument();
      expect(
        await screen.findByRole("img", {
          name: "Mapa poglądów z Twoją kropką na środku",
        }),
      ).toBeInTheDocument();
    });

    it("puts the focus on the way on, which hands the answer to the quiz", () => {
      renderSection();

      answer("Zdecydowanie przeciw");

      const next = screen.getByRole("link", { name: "Dalej - pytanie 2" });

      expect(next).toHaveFocus();

      fireEvent.click(next);

      expect(Object.values({ ...sessionStorage })).toEqual([
        "94ce6676-e17d-40ea-9e97-dfdc0b35b8eb",
      ]);
    });
  });
});
