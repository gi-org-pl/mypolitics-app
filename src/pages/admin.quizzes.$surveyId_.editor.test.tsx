import { fireEvent, screen } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { ACCOUNT } from "@/services/auth/utils/account/readAccount.fixtures";
import type { AdminOutletContext, QuizContentState } from "@/types/admin";
import type { Account } from "@/types/auth";
import { useQuizContent } from "@/utils/admin/quizzes/quiz-content/useQuizContent";
import { useOpenInEditor } from "@/utils/admin/quizzes/useOpenInEditor";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import AdminQuizEditorRoute, { meta } from "./admin.quizzes.$surveyId_.editor";

vi.mock("@/utils/admin/quizzes/quiz-content/useQuizContent");
vi.mock("@/utils/admin/quizzes/useOpenInEditor");

// Fictional moderators signed in with Google.
const ADMIN: Account = {
  ...ACCOUNT,
  signedInWith: "google",
  roles: ["CREATOR", "REVIEWER", "ADMIN"],
};
const REVIEWER: Account = { ...ADMIN, roles: ["CREATOR", "REVIEWER"] };

const renderPage = (account: Account = ADMIN) => {
  const context: AdminOutletContext = { onRefusal: vi.fn(), account };

  renderWithI18n(
    <GlossaryProvider sampleQuizHref="/">
      <RouterProvider
        router={createMemoryRouter(
          [
            {
              element: <Outlet context={context} />,
              children: [
                {
                  path: "/admin/quizzes/:surveyId/editor",
                  element: <AdminQuizEditorRoute />,
                },
              ],
            },
          ],
          { initialEntries: ["/admin/quizzes/s1/editor?tab=questions"] },
        )}
      />
    </GlossaryProvider>,
  );
};

const editButton = () => screen.queryByRole("button", { name: "Edytuj" });

describe("the /admin/quizzes/:surveyId/editor page", () => {
  const open = vi.fn(async () => {});
  const retry = vi.fn();
  const answer = (content: QuizContentState) =>
    vi.mocked(useQuizContent).mockReturnValue({ content, retry });

  beforeEach(() => {
    vi.stubEnv("VITE_EDITOR", "true");
    vi.mocked(useOpenInEditor).mockReturnValue({
      open,
      isOpening: false,
      isFailed: false,
    });
    answer({ kind: "ready", draft: createTestDraft() });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("given a quiz and an admin", () => {
    it("shows its questions with the way back to its review, and opens it for editing", () => {
      renderPage();

      expect(useQuizContent).toHaveBeenCalledWith("s1");
      expect(
        screen.getByRole("textbox", { name: "Treść pytania" }),
      ).toHaveAttribute("readonly");
      expect(screen.getByRole("link", { name: "Moderacja" })).toHaveAttribute(
        "href",
        "/admin/quizzes/s1",
      );

      fireEvent.click(screen.getByRole("button", { name: "Edytuj" }));

      expect(useOpenInEditor).toHaveBeenCalledWith("s1");
      expect(open).toHaveBeenCalledTimes(1);
    });

    it("has no way to edit it in a build without the editor", () => {
      vi.stubEnv("VITE_EDITOR", "");
      renderPage();

      expect(
        screen.getByRole("textbox", { name: "Treść pytania" }),
      ).toBeInTheDocument();
      expect(editButton()).not.toBeInTheDocument();
    });
  });

  describe("given a reviewer who is not an admin", () => {
    it("lets them read the quiz, not edit it", () => {
      renderPage(REVIEWER);

      expect(
        screen.getByRole("textbox", { name: "Treść pytania" }),
      ).toBeInTheDocument();
      expect(editButton()).not.toBeInTheDocument();
    });
  });

  describe("while the quiz is read", () => {
    it("shows the outline of the view", () => {
      answer({ kind: "loading" });
      renderPage();

      expect(screen.getByRole("status")).toBeInTheDocument();
      expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    });
  });

  describe("given no such quiz", () => {
    it("says so", () => {
      answer({ kind: "not-found" });
      renderPage();

      expect(
        screen.getByRole("heading", { name: "Nie ma takiego quizu" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a quiz that could not be read", () => {
    it("reads it again on a press", () => {
      answer({ kind: "failed" });
      renderPage();
      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(retry).toHaveBeenCalledTimes(1);
    });
  });

  describe("the meta", () => {
    it.each([{ surveyId: "s1" }, {}])("is never indexed", (params) => {
      expect(meta({ matches: [], params } as never)).toContainEqual(
        expect.objectContaining({ name: "robots" }),
      );
    });
  });
});
