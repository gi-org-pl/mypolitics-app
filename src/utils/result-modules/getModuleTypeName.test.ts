import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { getModuleTypeName } from "./getModuleTypeName";

describe("getModuleTypeName", () => {
  describe("given a module type the glossary explains", () => {
    it("returns the glossary's term", () => {
      expect(getModuleTypeName("horizontal_bar", i18n)).toBe("Ranking");
      expect(getModuleTypeName("nolan_chart", i18n)).toBe("Kompas");
    });
  });

  describe("given a glossary without the type's entry", () => {
    it("returns the type itself", () => {
      expect(getModuleTypeName("traits", i18n, [])).toBe("traits");
    });
  });
});
