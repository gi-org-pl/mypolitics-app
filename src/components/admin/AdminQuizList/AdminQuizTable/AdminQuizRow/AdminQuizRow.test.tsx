import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import type { AdminQuizEntry } from "@/types/admin-quizzes";
import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";
import { groupAdminQuizzes } from "@/utils/admin/quiz-list/quiz-project/groupAdminQuizzes";
import { renderInRoutes } from "@/utils/vitest/renderInRoutes";

import { AdminQuizRow } from "./AdminQuizRow";

const LIVE = createAdminQuiz({
  id: "live",
  title: "Podatki",
  status: "PUBLISHED",
  createdAt: "2026-11-02T10:00:00.000Z",
});
const NEXT = createAdminQuiz({
  id: "next",
  title: "Podatki 2027",
  previousVersionId: "live",
  createdAt: "2026-12-02T10:00:00.000Z",
});

const renderRow = (
  quizzes: AdminQuizEntry[],
  isStatusShown = true,
  senders?: ReadonlyMap<string, string>,
) => {
  const [project] = groupAdminQuizzes(quizzes);

  renderInRoutes(
    <ul>
      <AdminQuizRow
        row={{ project, front: quizzes[0] }}
        isStatusShown={isStatusShown}
        senders={senders}
      />
    </ul>,
    [PATHS.adminQuiz(quizzes[0].id)],
  );
};

describe("AdminQuizRow", () => {
  it("opens the quiz by its title and shows when it came", () => {
    renderRow([LIVE]);

    expect(screen.getByRole("link", { name: "Podatki" })).toHaveAttribute(
      "href",
      PATHS.adminQuiz("live"),
    );
    expect(screen.getByText("02.11.2026")).toBeInTheDocument();
  });

  describe("given one version", () => {
    it("has no switch of versions", () => {
      renderRow([LIVE]);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given more versions", () => {
    it("opens and closes them under the row", () => {
      renderRow([LIVE, NEXT]);
      const button = screen.getByRole("button", { name: "Wersje: 2" });

      expect(screen.getAllByRole("link")).toHaveLength(1);

      fireEvent.click(button);

      expect(screen.getAllByRole("link")).toHaveLength(3);
      expect(button).toHaveAttribute("aria-expanded", "true");

      fireEvent.click(button);

      expect(screen.getAllByRole("link")).toHaveLength(1);
    });
  });

  describe("given a sender whose name is known", () => {
    it("names who sent the quiz", () => {
      renderRow(
        [createAdminQuiz({ ownerAccountId: "account-1" })],
        true,
        new Map([["account-1", "Alicja Nowak"]]),
      );

      expect(screen.getByText("Alicja Nowak")).toBeInTheDocument();
    });

    it("keeps the date first, so it has its place without a sender too", () => {
      renderRow(
        [createAdminQuiz({ ownerAccountId: "account-1" })],
        true,
        new Map([["account-1", "Alicja Nowak"]]),
      );

      expect(screen.getByText("01.12.2026").nextElementSibling).toBe(
        screen.getByTitle("Wysłane przez: Alicja Nowak"),
      );
    });
  });

  describe("given no names of senders", () => {
    it("names nobody", () => {
      renderRow([createAdminQuiz({ ownerAccountId: "account-1" })]);

      expect(screen.queryByTitle(/Wysłane przez/)).not.toBeInTheDocument();
    });
  });
});
