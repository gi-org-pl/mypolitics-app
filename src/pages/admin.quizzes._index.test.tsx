import { fireEvent, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { AdminQuizProjectsOutcome } from "@/types/admin-quizzes";
import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";
import { groupAdminQuizzes } from "@/utils/admin/quiz-list/quiz-project/groupAdminQuizzes";
import { useAdminQuizProjects } from "@/utils/admin/quiz-list/useAdminQuizProjects";
import { useAdminQuizSenders } from "@/utils/admin/quiz-list/useAdminQuizSenders";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import AdminQuizzesRoute, { meta } from "./admin.quizzes._index";

vi.mock("@/utils/admin/quiz-list/useAdminQuizProjects");
vi.mock("@/utils/admin/quiz-list/useAdminQuizSenders");

// The number of a quiz is its day, so the last one is the newest.
const createQuizzes = (count: number) =>
  Array.from({ length: count }, (_, index) =>
    createAdminQuiz({
      id: `quiz-${index + 1}`,
      title: `Quiz ${index + 1}`,
      ownerAccountId: "account-1",
      createdAt: `2026-12-${String(index + 1).padStart(2, "0")}T10:00:00.000Z`,
    }),
  );

const listed = (count: number, hasCards = true): AdminQuizProjectsOutcome => ({
  kind: "listed",
  projects: groupAdminQuizzes(createQuizzes(count)),
  hasCards,
});

const answer = (outcome?: AdminQuizProjectsOutcome) => {
  const retry = vi.fn();
  vi.mocked(useAdminQuizProjects).mockReturnValue({ outcome, retry });

  return retry;
};

const answerSenders = (names: [string, string][], isRefused = false) =>
  vi
    .mocked(useAdminQuizSenders)
    .mockReturnValue({ names: new Map(names), isRefused });

const renderAt = (address: string) => {
  const router = createMemoryRouter(
    [{ path: "/admin/quizzes", element: <AdminQuizzesRoute /> }],
    { initialEntries: [address] },
  );
  renderWithI18n(<RouterProvider router={router} />);

  return router;
};

describe("the /admin/quizzes page", () => {
  beforeEach(() => {
    answer(listed(3));
    answerSenders([]);
  });

  describe("given no query", () => {
    it("lists what waits from the newest", () => {
      renderAt("/admin/quizzes");

      expect(
        screen.getByRole("button", { name: "Do sprawdzenia 3" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(
        screen.getAllByRole("link").map(({ textContent }) => textContent),
      ).toEqual(["Quiz 3", "Quiz 2", "Quiz 1"]);
    });
  });

  describe("given a status, a search and an order in the address", () => {
    it("lists what they ask for", () => {
      answer(listed(12));
      renderAt("/admin/quizzes?status=all&q=quiz 1&sort=oldest");

      expect(
        screen.getAllByRole("link").map(({ textContent }) => textContent),
      ).toEqual(["Quiz 1", "Quiz 10", "Quiz 11", "Quiz 12"]);
      expect(
        screen.getByRole("searchbox", { name: "Tytuł lub adres" }),
      ).toHaveValue("quiz 1");
    });
  });

  describe("when a page is chosen", () => {
    it("puts it in the address and shows it", () => {
      answer(listed(21));
      const router = renderAt("/admin/quizzes");

      fireEvent.click(screen.getByRole("button", { name: "2" }));

      expect(router.state.location.search).toBe("?page=2");
      expect(screen.getAllByRole("link")).toHaveLength(1);
    });
  });

  describe("given account data the API gives", () => {
    it("names who sent the quizzes, to a reviewer without the cards too", () => {
      answer(listed(1, false));
      answerSenders([["account-1", "Alicja Nowak"]]);
      renderAt("/admin/quizzes");

      expect(useAdminQuizSenders).toHaveBeenCalledWith(["account-1"]);
      expect(screen.getByText("Alicja Nowak")).toBeInTheDocument();
    });
  });

  describe("given account data the API refuses", () => {
    it("leaves the senders out quietly", () => {
      answerSenders([], true);
      renderAt("/admin/quizzes");

      expect(screen.getAllByRole("link")).toHaveLength(3);
      expect(screen.queryByText("Wysłane przez")).not.toBeInTheDocument();
    });
  });

  describe("given quizzes that could not be read", () => {
    it("offers to read them again", () => {
      const retry = answer({ kind: "failed" });
      renderAt("/admin/quizzes");

      fireEvent.click(screen.getByRole("button", { name: /ponownie/ }));

      expect(retry).toHaveBeenCalledTimes(1);
    });
  });

  it("is not indexed", () => {
    expect(
      meta({ matches: [] } as unknown as Parameters<typeof meta>[0]),
    ).toContainEqual({ name: "robots", content: "noindex" });
  });
});
