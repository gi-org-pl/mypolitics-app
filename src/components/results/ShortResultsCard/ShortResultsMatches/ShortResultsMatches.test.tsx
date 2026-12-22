import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ShortResultsMatches } from "./ShortResultsMatches";

const greens = createOrientation("greens", "Partia\nOgrodników");
const union = createOrientation("union", "Unia Miast");

const getMatches = () => [
  ...screen.getByTestId("short-results-matches").children,
];

describe("<ShortResultsMatches />", () => {
  it("draws the name of each over the bar of its value", () => {
    renderWithI18n(
      <ShortResultsMatches
        matches={[
          { orientation: greens, value: 78 },
          { orientation: union, value: 61 },
        ]}
        zoom={1}
        isStacked={false}
      />,
    );

    const [first, second] = getMatches();

    expect(first).toHaveTextContent("Partia Ogrodników");
    expect(first).toHaveTextContent("78%");
    expect(second).toHaveTextContent("Unia Miast");
    expect(second).toHaveTextContent("61%");
  });

  it("draws one without a value as its mark and its name", () => {
    renderWithI18n(
      <ShortResultsMatches
        matches={[{ orientation: greens }]}
        zoom={1}
        isStacked={false}
      />,
    );

    const [match] = getMatches();

    expect(match.textContent).toBe("Partia Ogrodników");
    expect(match.children).toHaveLength(2);
  });
});
