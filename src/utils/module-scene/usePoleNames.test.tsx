import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { usePoleNames } from "./usePoleNames";

const getNames = (start: string, end: string) =>
  renderHookWithI18n(() =>
    usePoleNames()({
      start: { orientation: createOrientation("start", start) },
      end: { orientation: createOrientation("end", end) },
    }),
  ).result.current;

describe("usePoleNames()", () => {
  describe("given two names", () => {
    it("returns them, each on one line", () => {
      expect(getNames("Ruch\npieszy", "Ruch samochodowy")).toEqual({
        start: "Ruch pieszy",
        end: "Ruch samochodowy",
      });
    });
  });

  describe("given sides without a name", () => {
    it("calls them by their places", () => {
      expect(getNames("", " ")).toEqual({
        start: "Lewa strona",
        end: "Prawa strona",
      });
    });
  });
});
