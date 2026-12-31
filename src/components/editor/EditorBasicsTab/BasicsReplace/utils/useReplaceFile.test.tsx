import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";

import { useReplaceFile } from "./useReplaceFile";

const render = () =>
  renderHook(useReplaceFile, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <EditorDraftScene draft={createTestDraft()}>{children}</EditorDraftScene>
    ),
  }).result;

const toFile = (content: BlobPart) => new File([content], "quiz.json");

describe("useReplaceFile()", () => {
  describe("when no file is chosen", () => {
    it("asks nothing, and has nothing to confirm", async () => {
      const result = render();

      await act(() => result.current.pick([]));
      await act(() => result.current.confirm());

      expect(result.current).toMatchObject({
        isAsking: false,
        picked: undefined,
        problem: undefined,
      });
    });
  });

  describe.each([
    ["text that is not a quiz", "{}", "not-a-quiz"],
    ["bytes that are not text", new Uint8Array([0xff, 0xfe]), "not-a-quiz"],
    [
      "a quiz of a newer editor",
      JSON.stringify({ ...createTestDraft(), schemaVersion: 9 }),
      "newer-version",
    ],
  ])("given %s", (_name, content, problem) => {
    it(`refuses it as ${problem}`, async () => {
      const result = render();

      await act(() => result.current.pick([toFile(content)]));

      expect(result.current).toMatchObject({ isAsking: false, problem });
    });
  });

  describe("given a quiz after a refused file", () => {
    it("forgets the refusal and asks, with the draft as it is now", async () => {
      const result = render();

      await act(() => result.current.pick([toFile("{}")]));
      await act(() =>
        result.current.pick([toFile(JSON.stringify(createTestDraft()))]),
      );

      expect(result.current).toMatchObject({
        isAsking: true,
        problem: undefined,
        picked: { fileName: "quiz.json", current: createTestDraft() },
      });
    });
  });
});
