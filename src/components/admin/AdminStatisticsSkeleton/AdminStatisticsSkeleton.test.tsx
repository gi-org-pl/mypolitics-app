import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminStatisticsSkeleton } from "./AdminStatisticsSkeleton";

describe("<AdminStatisticsSkeleton />", () => {
  it("says that the statistics are read", () => {
    renderWithI18n(<AdminStatisticsSkeleton />);

    expect(
      screen.getByRole("status", { name: "Wczytujemy statystyki" }),
    ).toBeInTheDocument();
  });
});
