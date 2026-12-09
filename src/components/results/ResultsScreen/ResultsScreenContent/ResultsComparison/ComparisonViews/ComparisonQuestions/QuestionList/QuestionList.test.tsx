import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  exampleQuiz,
  orientationPeople,
  orientationQuestions,
} from "../ComparisonQuestions.fixtures";
import { QuestionList } from "./QuestionList";
import type { QuestionListProps } from "./QuestionList.types";

const renderList = (props: Partial<QuestionListProps> = {}) =>
  renderWithI18n(
    <QuestionList
      questions={orientationQuestions}
      people={orientationPeople}
      {...props}
    />,
  );

const queryList = () => screen.queryByRole("list", { name: "Pytania" });
const getRows = () =>
  within(queryList() as HTMLElement).getAllByRole("listitem");
const getLine = () => screen.getByRole("status");

describe("<QuestionList />", () => {
  describe("given questions", () => {
    it("is a list, named, with one item per question", () => {
      renderList();

      const list = queryList() as HTMLElement;

      expect(list.tagName).toBe("UL");
      expect([...list.children].every((item) => item.tagName === "LI")).toBe(
        true,
      );
      expect(list.children).toHaveLength(exampleQuiz.questions.length);
    });

    it("lists them in the order given, each a row with its text and everyone's answers", () => {
      renderList();

      expect(getRows().map((row) => row.textContent)).toEqual(
        orientationQuestions.map(({ question }) =>
          expect.stringContaining(question.text),
        ),
      );
      expect(screen.getAllByTestId("answer-scale")).toHaveLength(
        orientationQuestions.length,
      );
    });

    it("has no control: nothing opens", () => {
      renderList();

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("says nothing in the line for an empty list", () => {
      renderList();

      expect(getLine()).toBeEmptyDOMElement();
      expect(getLine()).toHaveClass("empty:hidden");
    });

    it("takes the width of what it is put in", () => {
      const { container } = renderList();

      expect(container.firstElementChild).toHaveClass("w-full", "min-w-0");
    });
  });

  describe("given nothing to list", () => {
    it("says so in a line, in place of the list", () => {
      renderList({ questions: [] });

      expect(getLine()).toHaveTextContent("Brak pytań do pokazania.");
      expect(queryList()).not.toBeInTheDocument();
    });

    it("keeps the line a status that was already there, so it is read out", () => {
      const { rerender } = renderList();
      const line = getLine();

      rerender(
        <I18nProvider i18n={i18n}>
          <QuestionList questions={[]} people={orientationPeople} />
        </I18nProvider>,
      );

      expect(getLine()).toBe(line);
      expect(line).toHaveTextContent("Brak pytań do pokazania.");
    });
  });
});
