import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SolveCountTiles } from "./SolveCountTiles";

const LATELY = { month: 12_340, week: 310, day: 0 };

const readTiles = () =>
  screen
    .getAllByRole("term")
    .map((term, index) => [
      term.textContent,
      screen.getAllByRole("definition")[index].textContent?.replace(/\s/g, " "),
    ]);

describe("<SolveCountTiles />", () => {
  it("shows the solves ever and lately, zero as a number too", () => {
    renderWithI18n(<SolveCountTiles counts={{ total: 34_857, ...LATELY }} />);

    expect(readTiles()).toEqual([
      ["Rozwiązania", "34 857"],
      ["30 dni", "12 340"],
      ["7 dni", "310"],
      ["24 h", "0"],
    ]);
  });

  it("leaves out a total that is not known", () => {
    renderWithI18n(<SolveCountTiles counts={LATELY} />);

    expect(readTiles().map(([label]) => label)).toEqual([
      "30 dni",
      "7 dni",
      "24 h",
    ]);
  });
});
