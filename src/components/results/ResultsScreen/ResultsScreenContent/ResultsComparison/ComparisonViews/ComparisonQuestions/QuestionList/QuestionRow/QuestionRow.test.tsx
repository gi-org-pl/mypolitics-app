import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Agreement } from "@/types/comparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  findCompared,
  friendPeople,
  friendQuestions,
  groupPeople,
  groupQuestions,
} from "../../ComparisonQuestions.fixtures";
import { QuestionRow } from "./QuestionRow";
import { ROW_TINT_CLASS_NAMES } from "./QuestionRow.constants";
import type { QuestionRowProps } from "./QuestionRow.types";

const renderRow = (props: Partial<QuestionRowProps> = {}) =>
  renderWithI18n(
    <QuestionRow
      compared={findCompared(friendQuestions, "democracy")}
      people={friendPeople}
      {...props}
    />,
  );

const withFriend = (questionId: string) => ({
  compared: findCompared(friendQuestions, questionId),
});

describe("<QuestionRow />", () => {
  describe("given a question", () => {
    it("writes its text in full, on as many lines as it takes", () => {
      renderRow();

      const text = screen.getByText(
        "Unia Europejska dba o demokrację w Polsce.",
      );

      expect(text).toHaveClass("wrap-break-word");
      expect(text).not.toHaveClass("truncate");
    });

    it("takes the width of what it is put in", () => {
      const { container } = renderRow();

      expect(container.firstElementChild).toHaveClass("w-full", "min-w-0");
    });

    it("opens nothing: it has no control at all", () => {
      renderRow();

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given how the taker and the other side stand on it", () => {
    it.each([
      ["democracy", Agreement.Agree, "Zgodność"],
      ["future", Agreement.Disagree, "Niezgodność"],
    ] as [string, Agreement, string][])(
      "tints the card and marks the question, read out as a word: %s is %s",
      (questionId, agreement, word) => {
        const { container } = renderRow(withFriend(questionId));

        expect(findCompared(friendQuestions, questionId).agreement).toBe(
          agreement,
        );
        expect(container.firstElementChild).toHaveClass(
          ROW_TINT_CLASS_NAMES[agreement],
        );
        expect(screen.getByRole("img", { name: word })).toHaveClass("size-6");
      },
    );

    it("neither tints nor marks a question that cannot be compared, and says so in words", () => {
      const { container } = renderRow(withFriend("rents"));

      expect(container.firstElementChild?.className).not.toMatch(/\bbg-/);
      expect(
        screen.queryByRole("img", { name: /Zgodność|Niezgodność/ }),
      ).not.toBeInTheDocument();
      expect(screen.getByText("Brak porównania")).toHaveClass("sr-only");
    });
  });

  describe("given everyone's answers", () => {
    it("draws them under the question, and says each in words", () => {
      renderRow(withFriend("future"));

      expect(screen.getByTestId("answer-scale")).toBeInTheDocument();
      expect(screen.getByTestId("answer-words")).toHaveTextContent(
        /^Ty: .+\. Znajomy: .+\.$/,
      );
    });

    it("draws everyone of a group", () => {
      renderRow({
        compared: findCompared(groupQuestions, "future"),
        people: groupPeople,
      });

      expect(screen.getByTestId("answer-words")).toHaveTextContent(
        /^Ty: .+\. Znajomy A: .+\. Znajomy B: .+\.$/,
      );
    });
  });
});
