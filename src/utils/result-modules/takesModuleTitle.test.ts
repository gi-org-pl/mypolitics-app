import { describe, expect, it } from "vitest";

import { takesModuleTitle } from "./takesModuleTitle";

describe("takesModuleTitle", () => {
  describe("given a type whose keys hold a title", () => {
    it.each(["archetype", "multi_axis", "horizontal_bar", "traits"] as const)(
      "is true for %s",
      (type) => {
        expect(takesModuleTitle(type)).toBe(true);
      },
    );
  });

  describe("given a type headed by its axis or compass", () => {
    it.each(["single_axis", "double_axis", "nolan_chart", "header"] as const)(
      "is false for %s",
      (type) => {
        expect(takesModuleTitle(type)).toBe(false);
      },
    );
  });
});
