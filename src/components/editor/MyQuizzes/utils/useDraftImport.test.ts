import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { useDraftImport } from "./useDraftImport";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const FILE = new File(["{}"], "quiz.json", { type: "application/json" });

describe("useDraftImport()", () => {
  describe("when the file becomes a draft", () => {
    it("reads it and reports no problem", async () => {
      const importFile = vi
        .fn()
        .mockResolvedValue({ ok: true, draft: createTestDraft() });
      const { result } = renderHook(() => useDraftImport(importFile));

      await act(() => result.current.pick([FILE]));

      expect(importFile).toHaveBeenCalledWith(FILE);
      expect(result.current.failures).toEqual([]);
      expect(result.current.isImporting).toBe(false);
      expect(sendPosthogEvent).toHaveBeenLastCalledWith(
        "editor_draft_created",
        { way: "import" },
      );
    });
  });

  describe("when several files are picked", () => {
    it("reads them one after another and tells every failure at the end", async () => {
      const names = ["a.json", "notes.json", "b.json", "list.json", "new.json"];
      let reading = 0;
      let mostAtOnce = 0;
      const importFile = vi.fn(async (file: File) => {
        reading += 1;
        mostAtOnce = Math.max(mostAtOnce, reading);
        await Promise.resolve();
        reading -= 1;

        if (file.name === "new.json")
          return { ok: false as const, error: "newer-version" as const };

        return ["notes.json", "list.json"].includes(file.name)
          ? { ok: false as const, error: "not-a-draft" as const }
          : { ok: true as const, draft: createTestDraft() };
      });
      const { result } = renderHook(() => useDraftImport(importFile));

      await act(() =>
        result.current.pick(names.map((name) => new File(["{}"], name))),
      );

      expect(importFile.mock.calls.map(([file]) => file.name)).toEqual(names);
      expect(mostAtOnce).toBe(1);
      expect(result.current.isBatch).toBe(true);
      expect(result.current.failures).toEqual([
        { problem: "not-a-quiz", fileNames: ["notes.json", "list.json"] },
        { problem: "newer-version", fileNames: ["new.json"] },
      ]);

      act(() => result.current.dismiss(result.current.failures[0]));
      expect(result.current.failures).toEqual([
        { problem: "newer-version", fileNames: ["new.json"] },
      ]);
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
        picking = result.current.pick([FILE]);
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

      await act(() => result.current.pick([FILE]));

      expect(result.current.failures).toEqual([
        { problem, fileNames: ["quiz.json"] },
      ]);
      expect(result.current.isBatch).toBe(false);
      expect(sendPosthogEvent).toHaveBeenLastCalledWith("editor_failed", {
        action: "import",
        reason: problem,
      });
    });
  });

  describe("when the import throws", () => {
    it("reports that the browser did not store it, until dismissed", async () => {
      const importFile = vi.fn().mockRejectedValue(new Error("quota"));
      const { result } = renderHook(() => useDraftImport(importFile));

      await act(() => result.current.pick([FILE]));
      expect(result.current.failures).toEqual([
        { problem: "storage", fileNames: ["quiz.json"] },
      ]);

      act(() => result.current.dismiss(result.current.failures[0]));
      expect(result.current.failures).toEqual([]);
    });
  });
});
