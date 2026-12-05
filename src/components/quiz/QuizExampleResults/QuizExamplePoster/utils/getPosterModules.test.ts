import { describe, expect, it } from "vitest";

import type { ResolvedModule } from "@/types/results";

import { getPosterModules } from "./getPosterModules";

const module = (id: string, type: ResolvedModule["type"]) =>
  ({ id, type, position: 0, column: "start" }) as ResolvedModule;

const IDENTITY_MODULES = [
  module("ideologies", "multi_axis"),
  module("identity", "archetype"),
  module("compass", "nolan_chart"),
  module("parties", "horizontal_bar"),
];

describe("getPosterModules()", () => {
  describe("given the modules of a result, unfolded", () => {
    it("returns the three leading ones, in order", () => {
      expect(
        getPosterModules(IDENTITY_MODULES, false).map(({ id }) => id),
      ).toEqual(["ideologies", "identity", "compass"]);
    });
  });

  describe("given the modules of a result, folded on a phone", () => {
    it("returns only the short ones among the leading ones", () => {
      expect(
        getPosterModules(IDENTITY_MODULES, true).map(({ id }) => id),
      ).toEqual(["identity", "compass"]);
    });

    it("returns the first one when none is short", () => {
      expect(
        getPosterModules(
          [module("ranking", "horizontal_bar"), module("axes", "multi_axis")],
          true,
        ).map(({ id }) => id),
      ).toEqual(["ranking"]);
    });
  });
});
