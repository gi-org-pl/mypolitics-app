import { act, fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { AxisRowProps } from "@/components/editor/AxisRow/AxisRow.types";
import type { QuizDraft } from "@/types/quiz-draft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";
import {
  createReadySampleQuiz,
  SAMPLE_AXIS_IDS,
} from "@/utils/quiz-draft/sampleQuiz";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisDrawer } from "./AxisDrawer";

const rows = vi.hoisted(() => new Map<string, AxisRowProps>());

vi.mock("@/components/editor/AxisRow/AxisRow", () => ({
  AxisRow: (props: AxisRowProps) => {
    rows.set(props.axis.id, props);
    return <span data-testid="axis-row">{props.axis.name}</span>;
  },
}));

const [TRANSPORT, BUDGET, WHO] = SAMPLE_AXIS_IDS;

const renderDrawer = (axisIds: readonly string[]) => {
  const onClose = vi.fn();
  const drafts: QuizDraft[] = [];

  renderWithI18n(
    <EditorDraftScene
      draft={createReadySampleQuiz()}
      onChange={(draft) => drafts.push(draft)}
    >
      <AxisDrawer axisIds={axisIds} onClose={onClose} />
    </EditorDraftScene>,
  );

  return { onClose, lastDraft: () => drafts.at(-1) };
};

const axisName = (draft: QuizDraft | undefined, id: string) =>
  readCopy(
    draft?.axes.find((axis) => axis.id === id)?.copies ?? [],
    "name",
    "pl",
    "pl",
  );

describe("<AxisDrawer />", () => {
  beforeEach(() => rows.clear());

  describe("given a module with one axis", () => {
    it("is the dialog of the module's axis with its row", () => {
      renderDrawer([WHO]);

      expect(screen.getByRole("dialog", { name: "Oś modułu" })).toBeTruthy();
      expect(
        screen.getAllByTestId("axis-row").map(({ textContent }) => textContent),
      ).toEqual(["Kto decyduje?"]);
      expect(rows.get(WHO)?.controls).toBeUndefined();
    });
  });

  describe("given a module with several axes", () => {
    it("names the axes and lists their rows in the module's order", () => {
      renderDrawer([BUDGET, TRANSPORT]);

      expect(screen.getByRole("dialog", { name: "Osie modułu" })).toBeTruthy();
      expect(
        screen.getAllByTestId("axis-row").map(({ textContent }) => textContent),
      ).toEqual(["Budżet", "Transport"]);
    });

    it("leaves out an axis the draft no longer has", () => {
      renderDrawer([BUDGET, "00000000-0000-4000-8000-00000000dead"]);

      expect(screen.getAllByTestId("axis-row")).toHaveLength(1);
    });
  });

  describe("given a module with no axis", () => {
    it("says that the module shows none", () => {
      renderDrawer([]);

      expect(
        screen.getByText("Ten moduł nie pokazuje jeszcze żadnej osi."),
      ).toBeTruthy();
    });
  });

  describe("when a row changes its axis", () => {
    it("Changes apply to the axis everywhere", () => {
      const { lastDraft } = renderDrawer([WHO]);

      act(() => rows.get(WHO)?.onRename("Kto rządzi?"));

      expect(axisName(lastDraft(), WHO)).toBe("Kto rządzi?");
      expect(screen.getByTestId("axis-row").textContent).toBe("Kto rządzi?");
    });

    it("writes the category, the kind and an end into the draft", () => {
      const { lastDraft } = renderDrawer([WHO]);
      const start = rows.get(BUDGET)?.axis.sides.start ?? [];

      act(() =>
        rows.get(WHO)?.onCategoryChange({ categoryId: null, groupLead: false }),
      );
      expect(
        lastDraft()?.axes.find(({ id }) => id === WHO)?.categoryId,
      ).toBeNull();

      act(() => rows.get(WHO)?.onKindChange("compass_x"));
      expect(lastDraft()?.axes.find(({ id }) => id === WHO)?.kind).toBe(
        "compass_x",
      );

      act(() =>
        rows.get(WHO)?.onSideChange(
          "start",
          start.map(({ id }) => id),
        ),
      );
      expect(
        lastDraft()?.axes.find(({ id }) => id === WHO)?.sides.start,
      ).toEqual(start.map(({ id }) => id));
    });

    it("drops a deleted axis from the drawer", () => {
      const { lastDraft } = renderDrawer([WHO]);

      expect(rows.get(WHO)?.usedBy?.length).toBeGreaterThan(0);
      act(() => rows.get(WHO)?.onDelete());

      expect(lastDraft()?.axes.some(({ id }) => id === WHO)).toBe(false);
      expect(screen.queryByTestId("axis-row")).toBeNull();
    });
  });

  describe("when it is closed", () => {
    it("closes on the cross", () => {
      const { onClose } = renderDrawer([WHO]);

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("closes on Escape", () => {
      const { onClose } = renderDrawer([WHO]);

      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("closes on a press on the dimmed editor, not inside", () => {
      const { onClose } = renderDrawer([WHO]);
      const dialog = screen.getByRole("dialog");

      fireEvent.mouseDown(dialog);
      expect(onClose).not.toHaveBeenCalled();

      fireEvent.mouseDown(dialog.parentElement as HTMLElement);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
