import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { EditorDragAndDropProps } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop.types";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  createSampleQuiz,
  SAMPLE_ORIENTATION_IDS,
  SAMPLE_QUESTION_IDS,
} from "@/utils/quiz-draft/sampleQuiz";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorQuestionsTab } from "./EditorQuestionsTab";
import type { QuestionsListProps } from "./QuestionsList/QuestionsList.types";

const layers = vi.hoisted(() => [] as EditorDragAndDropProps[]);
const lists = vi.hoisted(() => [] as QuestionsListProps[]);
const isPhone = vi.hoisted(() => ({ current: false }));

vi.mock("@/utils/dom/useMediaQuery", () => ({
  useMediaQuery: () => isPhone.current,
}));
vi.mock("@/components/editor/EditorDragAndDrop/EditorDragAndDrop", () => ({
  EditorDragAndDrop: (props: EditorDragAndDropProps) => {
    layers.push(props);
    return props.children;
  },
}));
vi.mock(
  "@/components/editor/EditorOrientationPool/EditorOrientationPool",
  () => ({
    EditorOrientationPool: ({
      groups,
      isPhone: phone,
    }: {
      groups: { label: string }[];
      isPhone: boolean;
    }) => (
      <p>{`Orientacje: ${groups.map(({ label }) => label).join()} ${phone}`}</p>
    ),
  }),
);
vi.mock("./QuestionsList/QuestionsList", () => ({
  QuestionsList: (props: QuestionsListProps) => {
    lists.push(props);
    return <p>{`Lista: ${props.questions.length}`}</p>;
  },
}));
vi.mock("./QuestionsCategories/QuestionsCategories", () => ({
  QuestionsCategories: ({ onClose }: { onClose: () => void }) => (
    <button type="button" onClick={onClose}>
      Zamknij kategorie
    </button>
  ),
}));

const setup = (draft: QuizDraft = createSampleQuiz()) => {
  const onChange = vi.fn();

  renderWithI18n(
    <EditorDraftScene draft={draft} onChange={onChange}>
      <EditorQuestionsTab />
    </EditorDraftScene>,
  );

  return { onChange, last: () => onChange.mock.lastCall?.[0] as QuizDraft };
};

const getPool = () => screen.queryByText(/^Orientacje:/);

describe("<EditorQuestionsTab />", () => {
  afterEach(() => {
    isPhone.current = false;
  });

  describe("given a draft on a computer", () => {
    it("shows the filter, the list, the outline question and the orientations beside them", () => {
      setup();

      expect(screen.getByRole("searchbox")).toBeVisible();
      expect(screen.getByRole("button", { name: "Kategorie" })).toBeVisible();
      expect(screen.getByText("Lista: 6")).toBeVisible();
      expect(screen.getByText("Pytanie 7")).toBeVisible();
      expect(getPool()).toHaveTextContent("Orientacje: Organizacje,Idee");
      expect(getPool()).toHaveTextContent("false");
      expect(getPool()?.parentElement).not.toHaveAttribute("inert");
      expect(screen.queryByText(/Żadne pytanie/)).toBeNull();
    });
  });

  describe("given a draft on a phone", () => {
    it("has no pool of orientations", () => {
      isPhone.current = true;
      setup();

      expect(getPool()).toBeNull();
      expect(screen.getByText("Lista: 6")).toBeVisible();
    });
  });

  describe("when 'Kategorie' is clicked", () => {
    it("shows the categories in the place of the orientations, until they are closed", () => {
      setup();

      fireEvent.click(screen.getByRole("button", { name: "Kategorie" }));

      expect(getPool()).toBeNull();

      fireEvent.click(
        screen.getByRole("button", { name: "Zamknij kategorie" }),
      );

      expect(getPool()).toBeVisible();
      expect(
        screen.queryByRole("button", { name: "Zamknij kategorie" }),
      ).toBeNull();
    });

    it("shows them on a phone too", () => {
      isPhone.current = true;
      setup();

      fireEvent.click(screen.getByRole("button", { name: "Kategorie" }));

      expect(
        screen.getByRole("button", { name: "Zamknij kategorie" }),
      ).toBeVisible();
    });
  });

  describe("when the search matches no question", () => {
    it("says so and shows an empty list", () => {
      setup();

      fireEvent.change(screen.getByRole("searchbox"), {
        target: { value: "zzzz" },
      });

      expect(screen.getByText("Lista: 0")).toBeVisible();
      expect(
        screen.getByText("Żadne pytanie nie pasuje do wyszukiwania."),
      ).toBeVisible();
    });
  });

  describe("given a quiz with no question", () => {
    it("has no such line, only the search and the first outline question", () => {
      setup({ ...createSampleQuiz(), questions: [] });

      expect(screen.queryByText(/Żadne pytanie/)).toBeNull();
      expect(screen.getByText("Pytanie 1")).toBeVisible();
      expect(screen.queryByRole("button", { name: "Kategorie" })).toBeNull();
    });
  });

  describe("when the outline question is typed into", () => {
    it("adds a question with the text and the outline moves on to the next number", () => {
      const { last } = setup();

      fireEvent.change(
        screen.getByRole("textbox", { name: "Treść nowego pytania" }),
        { target: { value: "Czy" } },
      );

      expect(last().questions).toHaveLength(7);
      expect(last().questions[6].copies).toContainEqual({
        key: "text",
        lang: "pl",
        value: "Czy",
      });
      expect(screen.getByText("Pytanie 8")).toBeVisible();
    });

    it("clears the search so the new question is shown", () => {
      setup();

      fireEvent.change(screen.getByRole("searchbox"), {
        target: { value: "zzzz" },
      });
      fireEvent.change(
        screen.getByRole("textbox", { name: "Treść nowego pytania" }),
        { target: { value: "Czy" } },
      );

      expect(screen.getByRole("searchbox")).toHaveValue("");
      expect(screen.getByText("Lista: 7")).toBeVisible();
    });
  });

  describe("given a draft waiting for review", () => {
    it("has no 'Kategorie', no outline question and an inert pool", () => {
      setup({ ...createSampleQuiz(), status: "in_review" });

      expect(screen.queryByRole("button", { name: "Kategorie" })).toBeNull();
      expect(
        screen.queryByRole("textbox", { name: "Treść nowego pytania" }),
      ).toBeNull();
      expect(getPool()?.parentElement).toHaveAttribute("inert");
      expect(lists.at(-1)?.isReadOnly).toBe(true);
    });
  });

  describe("when a drag is finished", () => {
    it("hands it to the drop handler of Pytania", () => {
      const { last } = setup();
      const [first, second] = SAMPLE_QUESTION_IDS;

      act(() =>
        layers.at(-1)?.onDrop({
          type: "reorder",
          listId: "questions",
          activeId: first,
          overId: second,
        }),
      );

      expect(last().questions[1].id).toBe(first);
    });
  });

  describe("while an orientation is dragged", () => {
    it("shows its pill under the pointer, and nothing for a dragged question", () => {
      setup();
      const layer = layers.at(-1) as EditorDragAndDropProps;

      render(
        <>
          {layer.renderOverlay?.({
            kind: "orientation",
            orientationId: SAMPLE_ORIENTATION_IDS[0],
            label: "Komitet Zielone Miasto",
          })}
          {layer.renderOverlay?.({
            kind: "orientation",
            orientationId: "gone",
            label: "Usunięta",
          })}
          {layer.renderOverlay?.({
            kind: "item",
            listId: "questions",
            itemId: "x",
            label: "Pytanie",
          })}
        </>,
      );

      expect(
        screen.getAllByText("Komitet Zielone Miasto").length,
      ).toBeGreaterThan(0);
      expect(screen.getByText("Usunięta")).toBeVisible();
    });
  });
});
