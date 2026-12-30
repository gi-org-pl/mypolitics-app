import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { toReviewedVersions } from "@/utils/admin/quizzes/reviewedQuizzes.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizVersions } from "./AdminQuizVersions";

const isPhone = vi.hoisted(() => ({ current: false }));

vi.mock("@/utils/dom/useMediaQuery", () => ({
  useMediaQuery: () => isPhone.current,
}));

const setup = (count: number, surveyId = "waiting-2") =>
  renderWithI18n(
    <MemoryRouter>
      <AdminQuizVersions
        surveyId={surveyId}
        versions={toReviewedVersions(count)}
      />
    </MemoryRouter>,
  );

describe("<AdminQuizVersions />", () => {
  beforeEach(() => {
    isPhone.current = false;
  });

  describe("given a quiz with three versions", () => {
    it("tells which one this is and lists all, the live one named", () => {
      setup(3);
      fireEvent.click(screen.getByRole("button", { name: "Wersja 3 z 3" }));

      const items = screen.getAllByRole("menuitem");

      expect(items).toHaveLength(3);
      expect(items[0]).toHaveAttribute("aria-current", "page");
      expect(items[1]).toHaveTextContent("Aktualna");
      expect(items[1]).toHaveAttribute("href", "/admin/quizzes/version-2");
      expect(items[2]).not.toHaveTextContent("Aktualna");
    });

    it("opens them as a sheet on a phone", () => {
      isPhone.current = true;
      setup(3);
      fireEvent.click(screen.getByRole("button", { name: "Wersja 3 z 3" }));

      expect(screen.getByRole("menu", { name: "Wersje quizu" })).toHaveClass(
        "fixed",
      );
    });
  });

  describe("given one version, or a list this one is not on", () => {
    it.each([
      [1, "waiting-2"],
      [3, "another"],
    ])("has no switch (%i, %s)", (count, surveyId) => {
      setup(count, surveyId);

      expect(screen.queryByRole("button")).toBeNull();
    });
  });
});
