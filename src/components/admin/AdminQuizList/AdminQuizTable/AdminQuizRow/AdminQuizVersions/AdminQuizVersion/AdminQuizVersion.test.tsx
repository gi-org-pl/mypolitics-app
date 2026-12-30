import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";
import { renderInRoutes } from "@/utils/vitest/renderInRoutes";

import { AdminQuizVersion } from "./AdminQuizVersion";

describe("<AdminQuizVersion />", () => {
  it("opens the version by its number and shows its address, status and date", () => {
    renderInRoutes(
      <AdminQuizVersion
        version={createAdminQuiz({ id: "v3", slugs: ["podatki"] })}
        number={3}
        isLive={false}
      />,
      ["/quiz"],
    );

    expect(screen.getByRole("link", { name: "Wersja 3" })).toHaveAttribute(
      "href",
      PATHS.adminQuiz("v3"),
    );
    expect(screen.getByText("podatki")).toBeInTheDocument();
    expect(screen.getByText("Czeka na sprawdzenie")).toBeInTheDocument();
    expect(screen.getByText("01.12.2026")).toBeInTheDocument();
    expect(screen.queryByText("Aktualna")).not.toBeInTheDocument();
  });

  describe("given a version without an address", () => {
    it("does not mark the lack, which its own view shows", () => {
      renderInRoutes(
        <AdminQuizVersion
          version={createAdminQuiz({ slugs: [] })}
          number={1}
          isLive
          otherTitle="Podatki 2027"
        />,
        ["/quiz"],
      );

      expect(screen.queryByText("Brak adresu")).not.toBeInTheDocument();
      expect(screen.getByText("Aktualna")).toBeInTheDocument();
      expect(screen.getByText("Podatki 2027")).toBeInTheDocument();
    });
  });
});
