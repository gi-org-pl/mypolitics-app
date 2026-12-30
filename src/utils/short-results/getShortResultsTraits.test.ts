import { describe, expect, it } from "vitest";

import { SHORT_RESULTS_TRAITS_MAX } from "@/constants/short-results";
import type { ResolvedModule } from "@/types/results";
import { findModule } from "@/utils/result-modules/resolvedModules.fixtures";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { getShortResultsTraits } from "./getShortResultsTraits";

const createModule = (
  names: (string | undefined)[],
  earnedIds: string[] | undefined,
): ResolvedModule => ({
  type: "traits",
  id: "traits",
  position: 0,
  column: "start",
  traits: names.map((name, index) => ({
    ...createOrientation(`t${index}`),
    name,
  })),
  earnedIds,
});

const getIds = (modules: ResolvedModule[]) =>
  getShortResultsTraits(modules).map(({ id }) => id);

describe("getShortResultsTraits()", () => {
  it("gives the traits that are earned and have a name", () => {
    expect(
      getIds([createModule(["Spokój", "Odwaga", undefined], ["t1", "t2"])]),
    ).toEqual(["t1"]);
  });

  it("gives a trait of two modules once", () => {
    const module = createModule(["Odwaga"], ["t0"]);

    expect(getIds([module, module])).toEqual(["t0"]);
  });

  it("gives as many as the card holds", () => {
    const names = Array.from({ length: 9 }, (_, index) => `Cecha ${index}`);
    const earnedIds = names.map((_, index) => `t${index}`);

    expect(getIds([createModule(names, earnedIds)])).toHaveLength(
      SHORT_RESULTS_TRAITS_MAX,
    );
  });

  it("gives none when it is not known which are earned", () => {
    expect(getIds([createModule(["Odwaga"], undefined)])).toEqual([]);
  });

  it("gives none without a module of traits", () => {
    expect(getIds([findModule("archetype")])).toEqual([]);
  });
});
