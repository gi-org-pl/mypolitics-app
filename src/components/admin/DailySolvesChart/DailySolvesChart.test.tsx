import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { DailySolvesChart } from "./DailySolvesChart";

const SOLVES = { to: "2026-12-30T10:00:00.000Z", counts: [1, 0, 5, 2] };

describe("<DailySolvesChart />", () => {
  it("shows the sum of its days", () => {
    renderWithI18n(<DailySolvesChart solves={SOLVES} />);

    expect(
      screen.getByRole("region", { name: "Dzień po dniu" }),
    ).toHaveTextContent("4 dni 8");
  });

  it("shows the day that is pointed at in its place, then the sum again", () => {
    renderWithI18n(<DailySolvesChart solves={SOLVES} />);
    const chart = screen.getByRole("region", { name: "Dzień po dniu" });
    const days = screen.getByRole("slider", { name: "Dzień" });

    fireEvent.change(days, { target: { value: "2" } });

    expect(chart).toHaveTextContent("29 gru 5");

    fireEvent.focus(days);
    fireEvent.blur(days);

    expect(chart).toHaveTextContent("4 dni 8");
  });
});
