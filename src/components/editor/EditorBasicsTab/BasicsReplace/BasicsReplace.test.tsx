import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { BasicsReplace } from "./BasicsReplace";

const FILE_DRAFT: QuizDraft = {
  ...createTestDraft(),
  id: "00000000-0000-4000-8000-0000000000aa",
  copies: [{ key: "title", lang: "pl", value: "Miasto z pliku" }],
  orientations: [],
  questions: [],
};
const EMBEDDED = {
  embeddedAssets: { image: "data:image/png;base64,cG5n" },
};

const setup = (store = createMemoryDraftStore()) => {
  const onChange = vi.fn<(draft: QuizDraft) => void>();
  const { container } = renderWithI18n(
    <EditorDraftScene
      draft={createTestDraft()}
      store={store}
      onChange={onChange}
    >
      <BasicsReplace />
    </EditorDraftScene>,
  );
  const input = container.querySelector("input") as HTMLInputElement;
  const pick = (content: unknown) =>
    fireEvent.change(input, {
      target: {
        files: [
          new File(
            [typeof content === "string" ? content : JSON.stringify(content)],
            "quiz.json",
          ),
        ],
      },
    });
  const slide = () =>
    fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });

  return { onChange, input, pick, slide };
};

describe("<BasicsReplace />", () => {
  describe("when the button is pressed", () => {
    it("opens the browser's choice of a file", () => {
      const { input } = setup();
      const click = vi.spyOn(input, "click");

      fireEvent.click(screen.getByRole("button", { name: "Wybierz plik" }));

      expect(click).toHaveBeenCalledTimes(1);
    });
  });

  describe("when a quiz file is picked", () => {
    it("compares the two quizzes and changes nothing until confirmed", async () => {
      const { onChange, pick } = setup();

      pick(FILE_DRAFT);
      const dialog = await screen.findByRole("dialog", {
        name: "Zastąpić treść quizu?",
      });

      expect(
        within(dialog)
          .getAllByRole("paragraph")
          .map((each) => each.textContent),
      ).toEqual([
        "Teraz",
        "Jakie miasto chcesz?",
        "1 pytanie, 2 orientacje",
        "Z pliku quiz.json",
        "Miasto z pliku",
        "0 pytań, 0 orientacji",
      ]);

      fireEvent.click(within(dialog).getByRole("button", { name: "Anuluj" }));

      fireEvent.transitionEnd(dialog.parentElement as HTMLElement);

      expect(screen.queryByRole("dialog")).toBeNull();
      expect(onChange).not.toHaveBeenCalled();
    });

    it("replaces the content once confirmed, and swaps it back and again", async () => {
      const { onChange, pick, slide } = setup();
      const title = () => onChange.mock.lastCall?.[0].copies[0].value;

      pick(FILE_DRAFT);
      await screen.findByRole("dialog");
      slide();

      await waitFor(() =>
        expect(screen.getByRole("status")).toHaveTextContent(
          "Quiz ma teraz treść z pliku quiz.json.",
        ),
      );
      expect(title()).toBe("Miasto z pliku");
      expect(onChange.mock.lastCall?.[0].id).toBe(DRAFT_ID);

      fireEvent.click(screen.getByRole("button", { name: "Cofnij" }));
      expect(title()).toBe("Jakie miasto chcesz?");
      expect(screen.getByRole("status")).toHaveTextContent(
        "Wróciła poprzednia treść.",
      );

      fireEvent.click(screen.getByRole("button", { name: "Ponów" }));
      expect(title()).toBe("Miasto z pliku");
    });
  });

  describe("given a file of another quiz of the API", () => {
    it("says that only this draft changes", async () => {
      const { pick } = setup();

      pick({
        ...FILE_DRAFT,
        copies: [],
        source: {
          kind: "api",
          ref: "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b",
          importedAt: "2026-12-01T12:00:00.000Z",
        },
      });

      expect(
        await screen.findByText(
          "Zmieni się tylko ten szkic, nie quiz, z którego pochodzi plik.",
        ),
      ).toBeVisible();
      expect(screen.getByText("Bez tytułu")).toBeVisible();
    });
  });

  describe("given a file that is not a quiz", () => {
    it("says so without a dialog, until put away", async () => {
      const { onChange, input, pick } = setup();

      pick("nie JSON");

      expect(await screen.findByRole("alert")).toBeVisible();
      expect(screen.queryByRole("dialog")).toBeNull();
      expect(onChange).not.toHaveBeenCalled();
      expect(input.value).toBe("");

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));
      expect(screen.queryByRole("alert")).toBeNull();
    });
  });

  describe("when the browser does not store the file's images", () => {
    it("says so and keeps the content", async () => {
      const { onChange, pick, slide } = setup({
        ...createMemoryDraftStore(),
        putAsset: vi.fn().mockRejectedValue(new Error("full")),
      });

      pick({ ...FILE_DRAFT, ...EMBEDDED });
      await screen.findByRole("dialog");
      slide();

      expect(await screen.findByRole("alert")).toBeVisible();
      expect(onChange).not.toHaveBeenCalled();
      expect(screen.getByRole("status")).toBeEmptyDOMElement();
    });
  });
});
