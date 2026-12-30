import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";
import { renderInRoutes } from "@/utils/vitest/renderInRoutes";

import { AdminQuizVersions } from "./AdminQuizVersions";

describe("<AdminQuizVersions />", () => {
  describe("given versions from the newest", () => {
    it("numbers them from the oldest, marks the live one and names another title", () => {
      renderInRoutes(
        <AdminQuizVersions
          id="versions"
          versions={[
            createAdminQuiz({ id: "next", title: "Podatki 2027" }),
            createAdminQuiz({
              id: "live",
              title: "Podatki",
              status: "PUBLISHED",
            }),
          ]}
          liveId="live"
          title="Podatki"
        />,
        ["/quiz"],
      );
      const [next, live] = screen.getAllByRole("listitem");

      expect(next).toHaveTextContent(/^Wersja 2Podatki 2027/);
      expect(next).not.toHaveTextContent("Aktualna");
      expect(live).toHaveTextContent(/^Wersja 1Aktualna/);
      expect(live).not.toHaveTextContent("Podatki");
    });
  });
});
