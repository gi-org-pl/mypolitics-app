import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ActionMenuSheetHead } from "./ActionMenuSheetHead";

describe("<ActionMenuSheetHead />", () => {
  describe("given a title", () => {
    it("shows it for the eye only", () => {
      const { container } = render(
        <ActionMenuSheetHead title="Szkoła marzeń" />,
      );

      expect(screen.getByText("Szkoła marzeń")).toBeInTheDocument();
      expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    });
  });
});
