import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getProjectId } from "@/utils/survey/getProjectId";
import { getHandedOverAnswerKey } from "@/utils/survey/hand-over/getHandedOverAnswerKey";
import { renderInRoutes } from "@/utils/vitest/renderInRoutes";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";
import { stubViewTransitions } from "@/utils/vitest/stubViewTransitions";

import { HomeFirstQuestionResult } from "./HomeFirstQuestionResult";

const renderResult = (questionsLeft = 101) =>
  renderWithI18n(
    <MemoryRouter>
      <HomeFirstQuestionResult
        slug="mypolitics"
        answerId="answer"
        questionsLeft={questionsLeft}
        map={<div data-testid="map" />}
      />
    </MemoryRouter>,
  );

const getNext = () => screen.getByRole("link", { name: "Dalej - pytanie 2" });

describe("<HomeFirstQuestionResult />", () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  describe("given an answer to the first question", () => {
    it("says it is saved and what is left, beside the map", () => {
      renderResult();

      expect(
        screen.getByRole("heading", {
          level: 3,
          name: "Zapisaliśmy odpowiedź",
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Zostało 101 pytań do Twojej tożsamości."),
      ).toBeInTheDocument();
      expect(screen.getByTestId("map")).toBeInTheDocument();
    });

    it.each([
      [1, "Zostało 1 pytanie do Twojej tożsamości."],
      [3, "Zostały 3 pytania do Twojej tożsamości."],
    ])("counts %i question(s) left in words that fit", (left, text) => {
      renderResult(left);

      expect(screen.getByText(text)).toBeInTheDocument();
    });

    it("leads on to the quiz's questionnaire, with the focus on the way", () => {
      renderResult();

      expect(getNext()).toHaveAttribute("href", "/surveys/mypolitics");
      expect(getNext()).toHaveFocus();
    });
  });

  describe("when the way on is taken", () => {
    it("hands the answer over to the quiz's session", () => {
      renderResult();

      fireEvent.click(getNext());

      expect(
        sessionStorage.getItem(
          getHandedOverAnswerKey(getProjectId("mypolitics") ?? ""),
        ),
      ).toBe("answer");
    });
  });

  describe("given a quiz the app has no project for", () => {
    it("hands nothing over", () => {
      renderWithI18n(
        <MemoryRouter>
          <HomeFirstQuestionResult
            slug="nie-ma-takiego-quizu"
            answerId="answer"
            questionsLeft={1}
          />
        </MemoryRouter>,
      );

      fireEvent.click(getNext());

      expect(sessionStorage.length).toBe(0);
    });
  });

  describe("when the quiz goes on", () => {
    let restore = () => undefined as void;

    afterEach(() => {
      restore();
      vi.unstubAllGlobals();
    });

    it.each([
      [false, 1],
      [true, 0],
    ])(
      "with reduced motion %s, follows it with %i view transitions",
      async (isReduced, count) => {
        stubReducedMotion(isReduced);
        const transitions = stubViewTransitions();

        restore = transitions.restore;
        renderInRoutes(
          <HomeFirstQuestionResult
            slug="mypolitics"
            answerId="answer"
            questionsLeft={101}
            map={<div />}
          />,
          ["/surveys/:quizSlug"],
        );
        fireEvent.click(getNext());

        expect(
          await screen.findByText("Arrived at /surveys/mypolitics"),
        ).toBeInTheDocument();
        expect(transitions.start).toHaveBeenCalledTimes(count);
      },
    );
  });
});
