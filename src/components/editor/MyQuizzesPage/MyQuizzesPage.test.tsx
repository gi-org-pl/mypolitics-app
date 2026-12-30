import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { useMyQuizzesPage } from "@/utils/my-quizzes/useMyQuizzesPage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesPage } from "./MyQuizzesPage";

vi.mock("@/utils/my-quizzes/useMyQuizzesPage", () => ({
  useMyQuizzesPage: vi.fn(() => ({
    state: {
      isLoading: false,
      quizzes: [],
      account: "signed-out",
      retry: vi.fn(),
    },
    loadPreview: vi.fn(),
    copyToDevice: vi.fn(),
    startNewVersion: vi.fn(),
    operations: {
      duplicate: vi.fn(),
      exportFile: vi.fn(),
      remove: vi.fn(),
      withdrawDraft: vi.fn(),
      changeStatus: vi.fn(),
      deleteQuiz: vi.fn(),
      checkDraft: vi.fn(),
      sendDraft: vi.fn(),
      checkAccount: vi.fn(),
      importFile: vi.fn(),
    },
  })),
}));

describe("<MyQuizzesPage />", () => {
  describe("given a draft store", () => {
    it("shows the list the app gives for it", () => {
      const store = createMemoryDraftStore();

      renderWithI18n(
        <MemoryRouter>
          <MyQuizzesPage store={store} />
        </MemoryRouter>,
      );

      expect(useMyQuizzesPage).toHaveBeenCalledWith(store);
      expect(screen.getByRole("heading", { name: "Moje quizy" })).toBeVisible();
      expect(screen.getByRole("link", { name: "Zaloguj się" })).toBeVisible();
    });
  });
});
