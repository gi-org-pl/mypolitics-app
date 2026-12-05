import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PLACEHOLDER_ORIENTATIONS } from "@/constants/illustration";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HorizontalBarIllustrationRow } from "./HorizontalBarIllustrationRow";

describe("<HorizontalBarIllustrationRow />", () => {
  it("is a list item hidden from assistive technology, with the bar at its value and no number", () => {
    renderWithI18n(
      <ol>
        <HorizontalBarIllustrationRow
          orientation={PLACEHOLDER_ORIENTATIONS.green}
          value={85}
        />
      </ol>,
    );

    const row = screen.getByTestId("horizontal-bar-illustration-row");

    expect(row.tagName).toBe("LI");
    expect(row).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
      width: "85%",
    });
    expect(row).not.toHaveTextContent(/./);
    expect(screen.queryByTestId("universal-axis-marker")).toBeNull();
  });
});
