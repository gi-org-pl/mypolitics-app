import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MyQuizMenuSheetHead } from "./MyQuizMenuSheetHead";

describe("<MyQuizMenuSheetHead />", () => {
  describe("given a quiz's title", () => {
    it("shows it for the eye only", () => {
      const { container } = render(
        <MyQuizMenuSheetHead title="Szkoła marzeń" />,
      );

      expect(screen.getByText("Szkoła marzeń")).toBeInTheDocument();
      expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    });
  });
});
