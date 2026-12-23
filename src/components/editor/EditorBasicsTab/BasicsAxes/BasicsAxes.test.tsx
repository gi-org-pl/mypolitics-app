import { act, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AxisRowProps } from "@/components/editor/AxisRow/AxisRow.types";
import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import type { GhostAxisProps } from "@/components/editor/GhostAxis/GhostAxis.types";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { BasicsAxes } from "./BasicsAxes";

const rows = vi.hoisted(() => new Map<string, AxisRowProps>());
const ghosts = vi.hoisted(() => [] as (GhostAxisProps & { key?: string })[]);

vi.mock("@/components/editor/AxisRow/AxisRow", () => ({
  AxisRow: (props: AxisRowProps) => {
    rows.set(props.axis.id, props);
    return (
      <span data-editor-entity={props.axis.id}>
        {props.axis.name || "untitled"}
      </span>
    );
  },
}));

vi.mock("@/components/editor/GhostAxis/GhostAxis", () => ({
  GhostAxis: (props: GhostAxisProps) => {
    ghosts.push(props);
    return <span>outline</span>;
  },
}));

const SECOND = "00000000-0000-4000-8000-0000000000f2";
const ORIENTATIONS = new Map([
  [ORIENTATION_A, { id: ORIENTATION_A, name: "Miasto pieszych" }],
  [ORIENTATION_B, { id: ORIENTATION_B, name: "Miasto kierowców" }],
]);

const createDraft = (): QuizDraft => {
  const draft = createTestDraft();

  return {
    ...draft,
    axes: [
      ...draft.axes,
      {
        ...draft.axes[0],
        id: SECOND,
        position: 1,
        kind: "compass_x",
        categoryId: null,
        sides: { start: [], end: [] },
        copies: [],
      },
    ],
    resultModules: [{ ...draft.resultModules[0], axisIds: [AXIS_ID] }],
  };
};

const setup = () => {
  const onChange = vi.fn();
  const onCreateAxis = vi.fn();

  rows.clear();
  ghosts.length = 0;
  renderWithI18n(
    <EditorDraftScene draft={createDraft()} onChange={onChange}>
      <EditorDragAndDrop onDrop={vi.fn()}>
        <BasicsAxes
          groups={[]}
          orientations={ORIENTATIONS}
          onCreateAxis={onCreateAxis}
        />
      </EditorDragAndDrop>
    </EditorDraftScene>,
  );

  const last = () => onChange.mock.lastCall?.[0] as QuizDraft;

  return { onCreateAxis, last };
};

describe("<BasicsAxes />", () => {
  describe("given the quiz's axes", () => {
    it("lists them in order with their count under the glossary term, then the outline", () => {
      const { onCreateAxis } = setup();

      expect(screen.getByRole("region", { name: "Osie" })).toHaveAttribute(
        "data-editor-entity",
        "limit.axes",
      );
      expect(screen.getByRole("button", { name: /Osie/ })).toBeVisible();
      expect(screen.getByText("2")).toBeVisible();
      expect(
        screen
          .getAllByText(/Transport|untitled|outline/)
          .map((each) => each.textContent),
      ).toEqual(["Transport", "untitled", "outline"]);
      expect(rows.get(AXIS_ID)).toMatchObject({
        axis: {
          name: "Transport",
          category: { categoryId: CATEGORY_ID, groupLead: false },
          sides: {
            start: [{ name: "Miasto pieszych" }],
            end: [{ name: "Miasto kierowców" }],
          },
        },
        categories: [{ id: CATEGORY_ID, name: "Transport" }],
        usedBy: ["Nagłówek"],
      });
      expect(rows.get(SECOND)?.usedBy).toEqual([]);
      expect(ghosts.at(-1)?.onCreate).toBe(onCreateAxis);
    });
  });

  describe("when a row is changed", () => {
    it("renames, recategorises, retypes, refills an end and deletes the axis", () => {
      const { last } = setup();
      const row = () => rows.get(AXIS_ID) as AxisRowProps;

      act(() => row().onRename("Ruch"));
      expect(last().axes[0].copies).toContainEqual({
        key: "name",
        lang: "pl",
        value: "Ruch",
      });

      act(() => row().onCategoryChange({ categoryId: null, groupLead: false }));
      expect(last().axes[0].categoryId).toBeNull();

      act(() => row().onKindChange("compass_y"));
      expect(last().axes[0].kind).toBe("compass_y");

      act(() => row().onSideChange("start", [ORIENTATION_B]));
      expect(last().axes[0].sides.start).toEqual([]);

      act(() => row().onSideChange("start", []));
      act(() => row().onDelete());
      expect(last().axes.map(({ id }) => id)).toEqual([SECOND]);
    });

    it("moves an axis down without dragging", () => {
      const { last } = setup();

      act(() => rows.get(AXIS_ID)?.controls?.moveDown?.());

      expect(last().axes.map(({ id }) => id)).toEqual([SECOND, AXIS_ID]);
    });
  });

  describe("when an axis is deleted", () => {
    it("moves the focus to the axis beside it, and to the section after the last one", () => {
      setup();

      act(() => rows.get(AXIS_ID)?.onDelete());
      expect(screen.getByText("untitled")).toHaveFocus();

      act(() => screen.getByText("untitled").blur());
      act(() => rows.get(SECOND)?.onDelete());
      expect(screen.getByRole("region", { name: "Osie" })).toHaveFocus();
    });
  });
});
