import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { EditorDraftProvider } from "@/components/editor/EditorDraftProvider/EditorDraftProvider";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { useExportDraft } from "./useExportDraft";

vi.mock("@/utils/file/downloadTextFile", () => ({
  downloadTextFile: vi.fn(),
}));

vi.mock("@/utils/analytics/sendFileDownloaded", () => ({
  sendFileDownloaded: vi.fn(),
}));

const { downloadTextFile } = await import("@/utils/file/downloadTextFile");

describe("useExportDraft", () => {
  describe("when the draft is exported", () => {
    it("saves the draft in memory as a json file", async () => {
      const draft = createTestDraft();
      const { result } = renderHook(() => useExportDraft(), {
        wrapper: ({ children }: { children: ReactNode }) => (
          <EditorDraftProvider store={createMemoryDraftStore()} draft={draft}>
            {children}
          </EditorDraftProvider>
        ),
      });

      await act(() => result.current());

      expect(downloadTextFile).toHaveBeenCalledTimes(1);
      const [fileName, content] = vi.mocked(downloadTextFile).mock.calls[0];
      expect(fileName).toMatch(/\.json$/);
      expect(JSON.parse(content).id).toBe(draft.id);
      expect(sendFileDownloaded).toHaveBeenCalledExactlyOnceWith("quiz-draft");
    });
  });
});
