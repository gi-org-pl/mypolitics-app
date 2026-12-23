import { act, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { EditorSortableListProps } from "@/components/editor/EditorSortableList/EditorSortableList.types";
import type { QuestionCardProps } from "@/components/editor/QuestionCard/QuestionCard.types";
import type { QuizDraft } from "@/types/quiz-draft";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import {
  createSampleQuiz,
  SAMPLE_CATEGORY_IDS,
  SAMPLE_QUESTION_IDS,
} from "@/utils/quiz-draft/sampleQuiz";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionsList } from "./QuestionsList";
import type { QuestionsListProps } from "./QuestionsList.types";

const lists = vi.hoisted(() => [] as EditorSortableListProps[]);
const cards = vi.hoisted(() => [] as QuestionCardProps[]);
const panels = vi.hoisted(() => [] as Record<string, unknown>[]);

vi.mock("@/components/editor/EditorSortableList/EditorSortableList", () => ({
  EditorSortableList: (props: EditorSortableListProps) => {
    lists.push(props);
    return props.ids.map((id) => (
      <div key={id}>
        {props.renderItem(id, {
          setNodeRef: () => undefined,
          style: {},
          handleProps: { ref: () => undefined },
          isDragging: false,
        })}
      </div>
    ));
  },
}));
vi.mock("@/components/editor/QuestionCard/QuestionCard", () => ({
  QuestionCard: (props: QuestionCardProps) => {
    cards.push(props);
    return (
      <section
        aria-label={`Karta ${props.question.number}`}
        data-editor-entity={props.question.id}
      >
        {props.isExpanded && props.renderPanel("answers")}
      </section>
    );
  },
}));
vi.mock("./QuestionPanel/QuestionPanel", () => ({
  QuestionPanel: (props: Record<string, unknown>) => {
    panels.push(props);
    return <p>Panel</p>;
  },
}));

const [Q0, Q1, Q2] = SAMPLE_QUESTION_IDS;

const rows = (): QuestionsListProps["questions"] =>
  [Q0, Q1, Q2].map((id, index) => ({
    id,
    number: index + 1,
    text: `Pytanie ${index + 1}`,
    explanation: "",
    categoryId: null,
    answerCount: 4,
  }));

// The list with the questions the draft has now, as the questions tab
// passes them; each keeps the number it had first.
const DraftQuestions = (props: QuestionsListProps) => {
  const { draft } = useEditorDraft();

  return (
    <div role="tabpanel">
      <QuestionsList
        {...props}
        questions={draft.questions.map(({ id }) => ({
          ...rows()[0],
          id,
          number: SAMPLE_QUESTION_IDS.indexOf(id) + 1,
        }))}
      />
    </div>
  );
};

const setup = (
  props: Partial<QuestionsListProps> = {},
  List: (props: QuestionsListProps) => ReactNode = QuestionsList,
  questionCount?: number,
) => {
  const draft = createSampleQuiz();
  const onChange = vi.fn();
  const onExpandedChange = vi.fn();
  const onTabChange = vi.fn();

  cards.length = 0;
  panels.length = 0;
  renderWithI18n(
    <EditorDraftScene
      draft={{ ...draft, questions: draft.questions.slice(0, questionCount) }}
      onChange={onChange}
    >
      <List
        questions={rows()}
        categories={[]}
        issues={new Map([[Q1, ["Wpisz treść pytania"]]])}
        expandedId={null}
        tab="answers"
        groups={[]}
        orientations={new Map()}
        isReadOnly={false}
        onExpandedChange={onExpandedChange}
        onTabChange={onTabChange}
        {...props}
      />
    </EditorDraftScene>,
  );

  return {
    card: (index: number) => cards[index],
    last: () => onChange.mock.lastCall?.[0] as QuizDraft,
    onChange,
    onExpandedChange,
    onTabChange,
  };
};

describe("<QuestionsList />", () => {
  describe("given questions", () => {
    it("is the sortable list of the questions with a card each", () => {
      setup();
      const list = lists.at(-1) as EditorSortableListProps;

      expect(list.listId).toBe("questions");
      expect(list.ids).toEqual([Q0, Q1, Q2]);
      expect(list.getLabel(Q1)).toBe("Pytanie 2");
      expect(screen.getAllByRole("region")).toHaveLength(3);
    });

    it("gives each card its issues, expansion, sub-tab and grip", () => {
      const { card } = setup({ expandedId: Q1, tab: "matching" });

      expect(card(0).issues).toBeUndefined();
      expect(card(1).issues).toEqual(["Wpisz treść pytania"]);
      expect(card(0).isExpanded).toBe(false);
      expect(card(1).isExpanded).toBe(true);
      expect(card(1).tab).toBe("matching");
      expect(card(1).controls).toBeDefined();
      expect(card(1).isReadOnly).toBe(false);
    });

    it("fills the open card with its panel", () => {
      setup({ expandedId: Q1 });

      expect(panels).toHaveLength(1);
      expect(panels[0]).toMatchObject({
        questionId: Q1,
        panel: "answers",
        isReadOnly: false,
      });
    });
  });

  describe("given an id the questions do not have", () => {
    it("draws no card for it", () => {
      setup();
      const list = lists.at(-1) as EditorSortableListProps;

      const { container } = render(<>{list.renderItem("gone", {} as never)}</>);

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given a quiz waiting for review", () => {
    it("shows the cards without grips and read only", () => {
      const { card } = setup({ isReadOnly: true });

      expect(card(0).controls).toBeUndefined();
      expect(card(0).isReadOnly).toBe(true);
    });
  });

  describe("when a card is opened or its sub-tab is picked", () => {
    it("hands over the question and the choice", () => {
      const { card, onExpandedChange, onTabChange } = setup();

      card(1).onExpandedChange(true);
      card(1).onTabChange("explanation");

      expect(onExpandedChange).toHaveBeenCalledWith(Q1, true);
      expect(onTabChange).toHaveBeenCalledWith("explanation");
    });
  });

  describe("when a card changes its question", () => {
    it("changes the text, the explanation and the category in the draft", () => {
      const { card, last } = setup();

      act(() => card(0).onTextChange("Nowa treść"));
      expect(last().questions[0].copies).toContainEqual({
        key: "text",
        lang: "pl",
        value: "Nowa treść",
      });

      act(() => card(0).onExplanationChange("Bo tak"));
      expect(last().questions[0].copies).toContainEqual({
        key: "explanation",
        lang: "pl",
        value: "Bo tak",
      });

      act(() => card(0).onCategoryChange(SAMPLE_CATEGORY_IDS[2]));
      expect(last().questions[0].categoryId).toBe(SAMPLE_CATEGORY_IDS[2]);
    });

    it("duplicates and deletes it", () => {
      const { card, last } = setup();

      act(() => card(1).onDuplicate());
      expect(last().questions).toHaveLength(7);

      act(() => card(1).onDelete());
      expect(last().questions.map(({ id }) => id)).not.toContain(Q1);
    });
  });

  describe("when the list is reordered", () => {
    it("moves the question in the whole quiz", () => {
      const { last } = setup();
      const list = lists.at(-1) as EditorSortableListProps;

      act(() => list.onReorder([Q2, Q0, Q1]));

      expect(
        last()
          .questions.slice(0, 3)
          .map(({ id }) => id),
      ).toEqual([Q2, Q0, Q1]);
    });
  });

  describe("when a question is deleted", () => {
    it("moves the focus to the card that took its place", () => {
      const { card } = setup({}, DraftQuestions);

      act(() => card(1).onDelete());

      expect(screen.getAllByRole("region")).toHaveLength(5);
      expect(screen.getByRole("region", { name: "Karta 3" })).toHaveFocus();
    });

    it("moves the focus to the tab when no question is left", () => {
      const { card } = setup({}, DraftQuestions, 1);

      act(() => card(0).onDelete());

      expect(screen.queryByRole("region")).toBeNull();
      expect(screen.getByRole("tabpanel")).toHaveFocus();
    });
  });
});
