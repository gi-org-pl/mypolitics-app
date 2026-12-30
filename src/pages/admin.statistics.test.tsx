import { fireEvent, screen } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { AdminOutletContext } from "@/types/admin";
import type { AdminQuizProjectsOutcome } from "@/types/admin-quizzes";
import type { DailySolvesOutcome } from "@/types/admin-statistics";
import { ADMIN_QUIZ_PROJECTS } from "@/utils/admin/quiz-list/adminQuizzes.fixtures";
import { useAdminQuizProjects } from "@/utils/admin/quiz-list/useAdminQuizProjects";
import { createDailySolves } from "@/utils/admin/statistics/statistics.fixtures";
import { useDailySolves } from "@/utils/admin/statistics/useDailySolves";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import AdminStatisticsRoute, { meta } from "./admin.statistics";

vi.mock("@/utils/admin/quiz-list/useAdminQuizProjects");
vi.mock("@/utils/admin/statistics/useDailySolves");

const LISTED: AdminQuizProjectsOutcome = {
  kind: "listed",
  projects: ADMIN_QUIZ_PROJECTS,
  hasCards: true,
};
const READ: DailySolvesOutcome = {
  kind: "read",
  report: createDailySolves(ADMIN_QUIZ_PROJECTS),
};

const answer = (
  solves: DailySolvesOutcome,
  quizzes: AdminQuizProjectsOutcome,
) => {
  const retries = { solves: vi.fn(), quizzes: vi.fn() };

  vi.mocked(useDailySolves).mockReturnValue({
    outcome: solves,
    retry: retries.solves,
  });
  vi.mocked(useAdminQuizProjects).mockReturnValue({
    outcome: quizzes,
    retry: retries.quizzes,
  });

  return retries;
};

const renderAt = (address: string) => {
  const onRefusal = vi.fn();
  const context: AdminOutletContext = { onRefusal };
  const router = createMemoryRouter(
    [
      {
        element: <Outlet context={context} />,
        children: [
          { path: "/admin/statistics", element: <AdminStatisticsRoute /> },
        ],
      },
    ],
    { initialEntries: [address] },
  );
  renderWithI18n(<RouterProvider router={router} />);

  return { router, onRefusal };
};

describe("the /admin/statistics page", () => {
  beforeEach(() => {
    answer(READ, LISTED);
  });

  it("shows the statistics of the type in the address", () => {
    renderAt("/admin/statistics?type=official");

    expect(screen.getByRole("button", { pressed: true })).toHaveTextContent(
      "Oficjalne",
    );
    expect(screen.getByText("Najczęściej rozwiązywane")).toBeInTheDocument();
  });

  it("keeps a chosen type in the address", () => {
    const { router } = renderAt("/admin/statistics");

    fireEvent.click(screen.getByRole("button", { name: "Społecznościowe" }));

    expect(router.state.location.search).toBe("?type=community");
  });

  it("reads both the solves and the quizzes again", () => {
    const retries = answer({ kind: "failed" }, LISTED);
    renderAt("/admin/statistics");

    fireEvent.click(screen.getByRole("button", { name: /ponownie/i }));

    expect(retries.solves).toHaveBeenCalled();
    expect(retries.quizzes).toHaveBeenCalled();
  });

  it("hands a refusal to the guard of the panel", () => {
    answer(READ, { kind: "forbidden" });
    const { onRefusal } = renderAt("/admin/statistics");

    expect(onRefusal).toHaveBeenCalledWith("forbidden");
  });
});

describe("meta()", () => {
  it("names the panel and keeps it out of search engines", () => {
    const tags = meta({ matches: [] } as unknown as Parameters<typeof meta>[0]);

    expect(tags).toContainEqual({ title: "Moderacja | myPolitics" });
    expect(tags).toContainEqual({ name: "robots", content: "noindex" });
  });
});
