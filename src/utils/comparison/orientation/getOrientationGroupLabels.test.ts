import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { createResultModule } from "@/utils/vitest/results/createResultModule";

import { getOrientationGroupLabels } from "./getOrientationGroupLabels";

const candidate = createOrientation("biejat", "Magdalena Biejat", {
  type: "party",
});
const identity = createOrientation("trybun", "Trybun ludowy", {
  type: "identity",
});
const ideology = createOrientation("liberal", "Liberał");

describe("getOrientationGroupLabels()", () => {
  describe("given rankings with titles", () => {
    it("names each type after the ranking that lists its first orientation", () => {
      expect(
        getOrientationGroupLabels(
          {
            resultModules: [
              createResultModule("header", "header", {
                orientationIds: ["biejat"],
                copies: { title: "Nagłówek" },
              }),
              createResultModule("candidates", "horizontal_bar", {
                orientationIds: ["biejat"],
                copies: { title: " Kandydaci " },
              }),
              createResultModule("president", "archetype", {
                orientationIds: ["trybun"],
                copies: { title: "Prezydent" },
              }),
            ],
          },
          [candidate, identity, ideology],
        ),
      ).toEqual({ party: "Kandydaci" });
    });
  });

  describe("given a ranking with no title", () => {
    it("leaves the type to its own name", () => {
      expect(
        getOrientationGroupLabels(
          {
            resultModules: [
              createResultModule("candidates", "horizontal_bar", {
                orientationIds: ["biejat"],
                copies: { title: "  " },
              }),
            ],
          },
          [candidate],
        ),
      ).toEqual({});
    });
  });
});
