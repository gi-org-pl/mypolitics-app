import { fireEvent, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useAdminSurveys } from "@/utils/admin/quizzes/useAdminSurveys";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import AdminQuizzesRoute, { meta } from "./admin.quizzes._index";

vi.mock("@/utils/admin/quizzes/useAdminSurveys");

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
    vi.mocked(useAdminSurveys).mockReturnValue({
      outcome: {
        kind: "listed",
        surveys: [
          { id: "a", title: "Quiz o klimacie", status: "READY_FOR_REVIEW" },
          { id: "b", title: "Quiz o podatkach", status: "PUBLISHED" },
        ],
      },
      retry: vi.fn(),
    });
  });

  describe("given no query", () => {
    it("lists what waits for a review", () => {
      renderAt("/admin/quizzes");

      expect(screen.getAllByRole("link")).toHaveLength(1);
      expect(screen.getByRole("link")).toHaveTextContent("Quiz o klimacie");
    });
  });

  describe("given a filter and a search in the address", () => {
    it("lists by them", () => {
      renderAt("/admin/quizzes?status=all&q=podatk");

      expect(screen.getByRole("link")).toHaveTextContent("Quiz o podatkach");
      expect(
        screen.getByRole("searchbox", { name: "Szukaj quizu" }),
      ).toHaveValue("podatk");
    });
  });

  describe("when a filter is chosen", () => {
    it("puts it in the address", () => {
      const router = renderAt("/admin/quizzes?q=quiz");

      fireEvent.mouseDown(screen.getByRole("tab", { name: "Opublikowane" }));
      fireEvent.click(screen.getByRole("tab", { name: "Opublikowane" }));

      expect(router.state.location.search).toBe("?status=approved&q=quiz");
    });
  });

  describe("when a search is typed", () => {
    it("replaces the address with it", () => {
      const router = renderAt("/admin/quizzes");

      fireEvent.change(
        screen.getByRole("searchbox", { name: "Szukaj quizu" }),
        {
          target: { value: "klimat" },
        },
      );

      expect(router.state.location.search).toBe("?q=klimat");
      expect(router.state.historyAction).toBe("REPLACE");
    });
  });

  it("is not indexed", () => {
    expect(
      meta({ matches: [] } as unknown as Parameters<typeof meta>[0]),
    ).toContainEqual({ name: "robots", content: "noindex" });
  });
});
