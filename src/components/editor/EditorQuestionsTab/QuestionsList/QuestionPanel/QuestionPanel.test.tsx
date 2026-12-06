import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AnswerListProps } from "@/components/editor/AnswerList/AnswerList.types";
import type { AnswerMatchingProps } from "@/components/editor/AnswerMatching/AnswerMatching.types";
import {
  ANSWER_CUSTOM,
  createTestDraft,
  ORIENTATION_A,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionPanel } from "./QuestionPanel";
import type { QuestionPanelProps } from "./QuestionPanel.types";

const lists = vi.hoisted(() => [] as AnswerListProps[]);
const matchings = vi.hoisted(() => [] as AnswerMatchingProps[]);

vi.mock("@/components/editor/AnswerList/AnswerList", () => ({
  AnswerList: (props: AnswerListProps) => {
    lists.push(props);
    return <p>Odpowiedzi</p>;
  },
}));
vi.mock("@/components/editor/AnswerMatching/AnswerMatching", () => ({
  AnswerMatching: (props: AnswerMatchingProps) => {
    matchings.push(props);
    return <p>Dopasowanie</p>;
  },
}));

const createActions = () =>
  ({
    setAnswerText: vi.fn(),
    setAnswerStep: vi.fn(),
    setAnswerWeight: vi.fn(),
    reorderAnswers: vi.fn(),
    addAnswer: vi.fn(),
    addScale: vi.fn(),
    setMatching: vi.fn(),
  }) as unknown as QuestionPanelProps["actions"];

const setup = (props: Partial<QuestionPanelProps> = {}) => {
  const actions = createActions();

  renderWithI18n(
    <EditorDraftScene draft={createTestDraft()}>
      <QuestionPanel
        questionId={QUESTION_ID}
        panel="answers"
        groups={[]}
        orientations={
          new Map([[ORIENTATION_A, { id: ORIENTATION_A, name: "Pieszy" }]])
        }
        isReadOnly={false}
        actions={actions}
        {...props}
      />
    </EditorDraftScene>,
  );

  return actions;
};

describe("<QuestionPanel />", () => {
  describe("given the Odpowiedzi sub-tab", () => {
    it("shows the answers of the question and routes their changes to the actions", () => {
      const actions = setup();
      const list = lists.at(-1) as AnswerListProps;

      expect(screen.getByText("Odpowiedzi")).toBeVisible();
      expect(screen.queryByText("Dopasowanie")).toBeNull();
      expect(list.questionId).toBe(QUESTION_ID);
      expect(list.answers.map(({ text }) => text)).toEqual([
        "Zdecydowanie się zgadzam",
        "To zależy",
      ]);

      list.onTextChange(ANSWER_CUSTOM, "Różnie");
      list.onStepChange(ANSWER_CUSTOM, "agree");
      list.onWeightChange(ANSWER_CUSTOM, 3);
      list.onReorder(["b", "a"]);
      list.onAdd("Nowa");
      list.onAddScale();

      expect(actions.setAnswerText).toHaveBeenCalledWith(
        QUESTION_ID,
        ANSWER_CUSTOM,
        "Różnie",
      );
      expect(actions.setAnswerStep).toHaveBeenCalledWith(
        QUESTION_ID,
        ANSWER_CUSTOM,
        "agree",
      );
      expect(actions.setAnswerWeight).toHaveBeenCalledWith(
        QUESTION_ID,
        ANSWER_CUSTOM,
        3,
      );
      expect(actions.reorderAnswers).toHaveBeenCalledWith(QUESTION_ID, [
        "b",
        "a",
      ]);
      expect(actions.addAnswer).toHaveBeenCalledWith(QUESTION_ID, "Nowa");
      expect(actions.addScale).toHaveBeenCalledWith(QUESTION_ID);
    });
  });

  describe("given the Dopasowanie sub-tab", () => {
    it("shows the answers with their orientations and routes a change to the actions", () => {
      const actions = setup({ panel: "matching" });
      const matching = matchings.at(-1) as AnswerMatchingProps;

      expect(screen.getByText("Dopasowanie")).toBeVisible();
      expect(screen.queryByText("Odpowiedzi")).toBeNull();
      expect(matching.questionId).toBe(QUESTION_ID);
      expect(matching.answers[0].orientations).toEqual([
        { id: ORIENTATION_A, name: "Pieszy" },
      ]);

      matching.onChange(ANSWER_CUSTOM, [ORIENTATION_A]);

      expect(actions.setMatching).toHaveBeenCalledWith(
        QUESTION_ID,
        ANSWER_CUSTOM,
        [ORIENTATION_A],
      );
    });
  });

  describe("given a quiz waiting for review", () => {
    it("is inert", () => {
      setup({ isReadOnly: true });

      expect(screen.getByText("Odpowiedzi").parentElement).toHaveAttribute(
        "inert",
      );
    });
  });

  describe("given a question that is gone", () => {
    it("shows nothing", () => {
      setup({ questionId: "gone" });

      expect(screen.queryByText("Odpowiedzi")).toBeNull();
    });
  });
});
