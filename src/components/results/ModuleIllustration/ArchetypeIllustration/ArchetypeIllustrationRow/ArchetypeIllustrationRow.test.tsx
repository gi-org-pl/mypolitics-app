import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PLACEHOLDER_ORIENTATIONS } from "@/constants/illustration";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ArchetypeIllustrationRow } from "./ArchetypeIllustrationRow";

describe("<ArchetypeIllustrationRow />", () => {
  it("is a list item with the bar at its value and no number", () => {
    renderWithI18n(
      <ol>
        <ArchetypeIllustrationRow
          entry={{ orientation: PLACEHOLDER_ORIENTATIONS.orange, value: 55 }}
        />
      </ol>,
    );

    const row = screen.getByTestId("archetype-illustration-row");

    expect(row.tagName).toBe("LI");
    expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
      width: "55%",
    });
    expect(row).not.toHaveTextContent(/./);
  });
});
