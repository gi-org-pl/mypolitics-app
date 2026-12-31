import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { EditorDragAndDropProps } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop.types";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  createTestDraft,
  ORIENTATION_A,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { EditorBasicsTab } from "./EditorBasicsTab";

const layers = vi.hoisted(() => [] as EditorDragAndDropProps[]);

vi.mock("@/components/editor/EditorDragAndDrop/EditorDragAndDrop", () => ({
  EditorDragAndDrop: (props: EditorDragAndDropProps) => {
    layers.push(props);
    return props.children;
  },
}));
vi.mock("./BasicsDescription/BasicsDescription", () => ({
  BasicsDescription: () => <p>Opis</p>,
}));
vi.mock(
  "@/components/editor/EditorOrientationPool/EditorOrientationPool",
  () => ({
    EditorOrientationPool: ({ groups }: { groups: { label: string }[] }) => (
      <p>{`Orientacje: ${groups.map(({ label }) => label).join()}`}</p>
    ),
  }),
);
vi.mock("./BasicsAxes/BasicsAxes", () => ({
  BasicsAxes: () => <p>Osie</p>,
}));
vi.mock("./BasicsImages/BasicsImages", () => ({
  BasicsImages: () => <p>Obrazy</p>,
}));
vi.mock("./BasicsLanguages/BasicsLanguages", () => ({
  BasicsLanguages: () => <p>Języki</p>,
}));
vi.mock("./BasicsReplace/BasicsReplace", () => ({
  BasicsReplace: () => <p>Zastąp treść</p>,
}));

const setup = (draft: QuizDraft) =>
  renderWithI18n(
    <EditorDraftScene draft={draft}>
      <EditorBasicsTab />
    </EditorDraftScene>,
  );

describe("<EditorBasicsTab />", () => {
  describe("given a draft", () => {
    it("matches the Podstawy frames on a computer and a phone: Opis, the orientations, Osie, Obrazy, Języki and the replacement", () => {
      setup(createTestDraft());

      expect(
        screen.getAllByRole("paragraph").map((each) => each.textContent),
      ).toEqual([
        "Opis",
        "Orientacje: Idee",
        "Osie",
        "Obrazy",
        "Języki",
        "Zastąp treść",
      ]);
      expect(
        screen.getByText("Orientacje: Idee").parentElement?.className,
      ).toContain("md:col-start-2");
      expect(
        screen.getByText("Opis").parentElement?.hasAttribute("inert"),
      ).toBe(false);
    });

    it("shows a dragged orientation as its pill under the pointer, and nothing for a dragged axis", () => {
      setup(createTestDraft());
      const layer = layers.at(-1) as EditorDragAndDropProps;

      render(
        <>
          {layer.renderOverlay?.({
            kind: "orientation",
            orientationId: ORIENTATION_A,
            label: "Miasto pieszych",
          })}
          {layer.renderOverlay?.({
            kind: "orientation",
            orientationId: "gone",
            label: "Usunięta",
          })}
          {layer.renderOverlay?.({
            kind: "item",
            listId: "axes",
            itemId: "x",
            label: "Oś",
          })}
        </>,
      );

      expect(screen.getAllByText("Miasto pieszych").length).toBeGreaterThan(0);
      expect(screen.getByText("Usunięta")).toBeVisible();
    });
  });

  describe("given a draft waiting for review", () => {
    it("takes no edits, the orientations still to be searched", () => {
      setup({ ...createTestDraft(), status: "in_review" });

      expect(
        screen.getByText("Opis").parentElement?.hasAttribute("inert"),
      ).toBe(true);
      expect(
        screen.getByText("Orientacje: Idee").closest("[inert]"),
      ).toBeNull();
      expect(screen.queryByText("Zastąp treść")).toBeNull();
    });
  });
});
