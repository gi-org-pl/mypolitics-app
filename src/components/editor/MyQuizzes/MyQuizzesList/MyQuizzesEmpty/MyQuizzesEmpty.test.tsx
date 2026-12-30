import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesEmpty } from "./MyQuizzesEmpty";

describe("<MyQuizzesEmpty />", () => {
  describe.each([
    ["card", "h-45"],
    ["row", "h-30"],
  ] as const)("given the %s layout", (layout, height) => {
    it("is the dashed way to a new quiz", () => {
      renderWithI18n(
        <MemoryRouter>
          <MyQuizzesEmpty layout={layout} />
        </MemoryRouter>,
      );

      const link = screen.getByRole("link", { name: "Nowy quiz" });

      expect(link).toHaveAttribute("href", "/editor/new");
      expect(link).toHaveClass("border-dashed", height);
    });

    it("has the mark of a new quiz", () => {
      renderWithI18n(
        <MemoryRouter>
          <MyQuizzesEmpty layout={layout} />
        </MemoryRouter>,
      );

      expect(
        screen
          .getByRole("link", { name: "Nowy quiz" })
          .querySelector("[data-start-create]"),
      ).toBeInTheDocument();
    });
  });
});
