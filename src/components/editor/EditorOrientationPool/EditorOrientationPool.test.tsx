import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import {
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorOrientationPool } from "./EditorOrientationPool";

const groups = [
  {
    id: "idea",
    label: "Idee",
    orientations: [{ id: ORIENTATION_A, name: "Wolny rynek" }],
  },
  {
    id: "pole",
    label: "Bieguny",
    orientations: [{ id: ORIENTATION_B, name: "Miasto pieszych" }],
  },
];

const setup = (isPhone: boolean) =>
  renderWithI18n(
    <EditorDraftScene draft={createTestDraft()}>
      <EditorOrientationPool groups={groups} isPhone={isPhone} />
    </EditorDraftScene>,
  );

describe("<EditorOrientationPool />", () => {
  describe("on a computer", () => {
    it("offers the pills to drag, under the glossary term, where Do uzupełnienia points", () => {
      const { container } = setup(false);

      expect(screen.getByRole("button", { name: /Orientacje/ })).toBeVisible();
      expect(screen.getByLabelText("Przeciągnij: Wolny rynek")).toBeVisible();
      expect(
        container.querySelector('[data-editor-entity="orientations.none"]'),
      ).toBeTruthy();
      expect(
        container.querySelector('[data-editor-entity="limit.orientations"]')
          ?.className,
      ).toContain("md:sticky");
    });
  });

  describe("on a phone", () => {
    it("shows the first kind's pills without dragging them, the other kinds closed", () => {
      setup(true);

      expect(screen.getByText("Wolny rynek")).toBeVisible();
      expect(screen.queryByText("Miasto pieszych")).toBeNull();
      expect(screen.queryByLabelText(/Przeciągnij/)).toBeNull();
    });
  });

  describe("when + Nowa is pressed", () => {
    it("opens the form for a new orientation", () => {
      setup(false);

      fireEvent.click(screen.getByRole("button", { name: "Nowa" }));

      expect(screen.getByText("Nowa orientacja")).toBeInTheDocument();
    });
  });

  describe("when a pill is pressed", () => {
    it("opens the form for its orientation", () => {
      setup(true);

      fireEvent.click(
        screen.getByRole("button", { name: "Edytuj orientację: Wolny rynek" }),
      );

      expect(screen.getByText("Edytuj orientację")).toBeInTheDocument();
    });
  });

  describe("when the form is closed", () => {
    it("takes it away", () => {
      setup(false);

      fireEvent.click(screen.getByRole("button", { name: "Nowa" }));
      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  describe("when an orientation is deleted in its form", () => {
    it("moves the focus to the pool", () => {
      const DraftPool = () => {
        const { draft } = useEditorDraft();

        return (
          <EditorOrientationPool
            groups={groups.map((group) => ({
              ...group,
              orientations: group.orientations.filter(({ id }) =>
                draft.orientations.some((each) => each.id === id),
              ),
            }))}
            isPhone
          />
        );
      };
      renderWithI18n(
        <EditorDraftScene draft={createTestDraft()}>
          <DraftPool />
        </EditorDraftScene>,
      );
      const pill = screen.getByRole("button", {
        name: "Edytuj orientację: Wolny rynek",
      });

      act(() => pill.focus());
      fireEvent.click(pill);
      fireEvent.click(screen.getByRole("button", { name: "Usuń" }));
      fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });

      expect(screen.queryByText("Wolny rynek")).toBeNull();
      expect(screen.getByRole("region", { name: "Orientacje" })).toHaveFocus();
    });
  });
});
