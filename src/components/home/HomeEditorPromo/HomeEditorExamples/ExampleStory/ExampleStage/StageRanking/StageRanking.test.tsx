import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StageRanking } from "./StageRanking";

const renderRanking = (hasResults: boolean) =>
  renderWithI18n(
    <StageRanking
      stage={{ kind: "ranking", values: { a: 86, b: 58 } }}
      orientations={[
        createOrientation("a", "Organizator"),
        createOrientation("b", "Ekspert"),
      ]}
      hasResults={hasResults}
    />,
  );

describe("<StageRanking />", () => {
  it("draws a row for every orientation, with no value before the results", () => {
    renderRanking(false);

    expect(screen.getByText("Organizator")).toBeInTheDocument();
    expect(screen.getByText("Ekspert")).toBeInTheDocument();
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });

  it("shows the values with the results", () => {
    renderRanking(true);

    expect(screen.getByText("86%")).toBeInTheDocument();
    expect(screen.getByText("58%")).toBeInTheDocument();
  });
});
