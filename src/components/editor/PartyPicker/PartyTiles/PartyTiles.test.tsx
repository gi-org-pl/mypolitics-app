import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PARTY_ASSETS } from "@/utils/asset-library/libraryAssets.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PartyTiles } from "./PartyTiles";

describe("<PartyTiles />", () => {
  it("draws a tile for each party, the chosen one found by the id in its address", () => {
    renderWithI18n(
      <PartyTiles
        parties={PARTY_ASSETS.slice(0, 2)}
        value="https://assets.mypolitics.pl/assets/library/party-pis.00000000.svg"
        usedParties={["party-ko"]}
        onChoose={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Prawo i Sprawiedliwość" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", {
        name: "Koalicja Obywatelska (ma ją inna orientacja)",
      }),
    ).toHaveAttribute("aria-pressed", "false");
  });

  it("chooses none without a value", () => {
    renderWithI18n(
      <PartyTiles parties={PARTY_ASSETS} usedParties={[]} onChoose={vi.fn()} />,
    );

    expect(
      screen
        .getAllByRole("button")
        .filter((tile) => tile.getAttribute("aria-pressed") === "true"),
    ).toEqual([]);
  });
});
