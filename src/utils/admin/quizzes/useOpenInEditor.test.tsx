import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { importSurveyFromApi } from "@/services/draft-store/utils/api-import/importSurveyFromApi";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { useOpenInEditor } from "./useOpenInEditor";

vi.mock("@/services/draft-store/utils/api-import/importSurveyFromApi", () => ({
  importSurveyFromApi: vi.fn(),
}));

const SURVEY_ID = "5a0e7c1b-3d2f-4e6a-9b8c-0000000000f1";

const render = (store = createMemoryDraftStore()) => {
  let path = "";
  const Probe = () => {
    path = useLocation().pathname;

    return null;
  };
  const wrapper = ({ children }: { children: ReactNode }) => (
    <MemoryRouter initialEntries={[`/admin/quizzes/${SURVEY_ID}`]}>
      {children}
      <Routes>
        <Route path="*" element={<Probe />} />
      </Routes>
    </MemoryRouter>
  );
  const hook = renderHook(() => useOpenInEditor(SURVEY_ID, () => store), {
    wrapper,
  });

  return { hook, path: () => path };
};

describe("useOpenInEditor()", () => {
  describe("given a quiz this browser has no draft of", () => {
    it("reads it into a draft and opens the editor on it", async () => {
      const draft = { ...createTestDraft(), id: SURVEY_ID };
      vi.mocked(importSurveyFromApi).mockResolvedValue({ ok: true, draft });
      const { hook, path } = render();

      await act(() => hook.result.current.open());

      expect(path()).toBe(`/editor/${SURVEY_ID}`);
      expect(hook.result.current).toMatchObject({
        isOpening: false,
        isFailed: false,
      });
    });
  });

  describe("given a quiz this browser has a draft of", () => {
    it("opens that draft without reading the quiz again", async () => {
      vi.mocked(importSurveyFromApi).mockClear();
      const store = createMemoryDraftStore();
      await store.create({ ...createTestDraft(), id: SURVEY_ID });
      const { hook, path } = render(store);

      await act(() => hook.result.current.open());

      expect(path()).toBe(`/editor/${SURVEY_ID}`);
      expect(importSurveyFromApi).not.toHaveBeenCalled();
    });
  });

  describe("given a draft stored meanwhile by another tab", () => {
    it("opens it", async () => {
      vi.mocked(importSurveyFromApi).mockResolvedValue({
        ok: false,
        error: "conflict",
      });
      const { hook, path } = render();

      await act(() => hook.result.current.open());

      expect(path()).toBe(`/editor/${SURVEY_ID}`);
    });
  });

  describe.each([
    [
      "cannot be read",
      () => Promise.resolve({ ok: false as const, error: "failed" as const }),
    ],
    ["throws", () => Promise.reject(new Error("network"))],
  ])("given a quiz that %s", (_, outcome) => {
    it("stays on the panel and says it failed", async () => {
      vi.mocked(importSurveyFromApi).mockImplementation(outcome);
      const { hook, path } = render();

      await act(() => hook.result.current.open());

      expect(path()).toBe(`/admin/quizzes/${SURVEY_ID}`);
      expect(hook.result.current.isFailed).toBe(true);
    });
  });
});
