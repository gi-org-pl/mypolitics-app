import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { useDraftImport } from "./useDraftImport";

const FILE = new File(["{}"], "quiz.json", { type: "application/json" });

describe("useDraftImport()", () => {
  describe("when the file becomes a draft", () => {
    it("reads it and reports no problem", async () => {
      const importFile = vi
        .fn()
        .mockResolvedValue({ ok: true, draft: createTestDraft() });
      const { result } = renderHook(() => useDraftImport(importFile));

      await act(() => result.current.pick(FILE));

      expect(importFile).toHaveBeenCalledWith(FILE);
      expect(result.current.problem).toBeUndefined();
      expect(result.current.isImporting).toBe(false);
    });
  });

  describe("while the file is read", () => {
    it("says so", async () => {
      let finish: () => void = () => undefined;
      const importFile = vi.fn(
        () =>
          new Promise<{ ok: true; draft: ReturnType<typeof createTestDraft> }>(
            (resolve) => {
              finish = () => resolve({ ok: true, draft: createTestDraft() });
            },
          ),
      );
      const { result } = renderHook(() => useDraftImport(importFile));

      let picking: Promise<void> = Promise.resolve();
      act(() => {
        picking = result.current.pick(FILE);
      });
      expect(result.current.isImporting).toBe(true);

      await act(async () => {
        finish();
        await picking;
      });
      expect(result.current.isImporting).toBe(false);
    });
  });

  describe.each([
    ["not-json", "not-a-quiz"],
    ["not-a-draft", "not-a-quiz"],
    ["migration-failed", "not-a-quiz"],
    ["newer-version", "newer-version"],
    ["storage", "storage"],
  ] as const)("when the import answers %s", (error, problem) => {
    it(`reports ${problem}`, async () => {
      const importFile = vi.fn().mockResolvedValue({ ok: false, error });
      const { result } = renderHook(() => useDraftImport(importFile));

      await act(() => result.current.pick(FILE));

      expect(result.current.problem).toBe(problem);
    });
  });

  describe("when the import throws", () => {
    it("reports that the browser did not store it, until dismissed", async () => {
      const importFile = vi.fn().mockRejectedValue(new Error("quota"));
      const { result } = renderHook(() => useDraftImport(importFile));

      await act(() => result.current.pick(FILE));
      expect(result.current.problem).toBe("storage");

      act(() => result.current.dismiss());
      expect(result.current.problem).toBeUndefined();
    });
  });
});
