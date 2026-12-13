import { describe, expect, it } from "vitest";

import { PARTY_ASSETS } from "./libraryAssets.fixtures";
import { suggestLibraryAssets } from "./suggestLibraryAssets";

const idsFor = (name: string) =>
  suggestLibraryAssets(PARTY_ASSETS, name).map(({ id }) => id);

describe("suggestLibraryAssets()", () => {
  it("suggests an asset whose whole name is in the orientation's name", () => {
    expect(idsFor("Polska 2050 Szymona Hołowni")).toEqual([
      "party-polska-2050",
    ]);
  });

  it("suggests an asset every word of whose id is a word of the name", () => {
    expect(idsFor("PiS")).toEqual(["party-pis"]);
    expect(idsFor("Razem")).toEqual(["party-razem"]);
  });

  it("does not suggest an asset only part of whose id is in the name", () => {
    expect(idsFor("Lewica")).toEqual([]);
  });

  it("suggests nothing for an empty name", () => {
    expect(idsFor("  ")).toEqual([]);
  });

  it("suggests at most six", () => {
    const many = Array.from({ length: 8 }, (_, index) => ({
      ...PARTY_ASSETS[0],
      id: `party-ko-${index}`,
    }));

    expect(suggestLibraryAssets(many, "Koalicja Obywatelska")).toHaveLength(6);
  });
});
