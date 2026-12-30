import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MatchScene } from "./MatchScene";

describe("<MatchScene />", () => {
  it("names the character with the highest percent", () => {
    const { result } = createHolidayExample({
      trail: "strongly-disagree",
      plan: "strongly-disagree",
      water: "strongly-agree",
    });

    renderWithI18n(<MatchScene result={result} isOwn />);

    expect(
      screen.getByRole("heading", { level: 3, name: "Plażowicz" }),
    ).toBeInTheDocument();
  });
});
