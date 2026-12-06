import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { getModuleTypeName } from "@/utils/result-modules/getModuleTypeName";

import { getModuleSettingsName } from "./getModuleSettingsName";

describe("getModuleSettingsName()", () => {
  describe("given a module with a title in the language", () => {
    it("returns the trimmed title", () => {
      const module = {
        type: "header",
        values: [{ key: "title", value: { pl: "  Wynik  " } }],
      };

      expect(getModuleSettingsName(module, "pl", i18n)).toBe("Wynik");
    });
  });

  describe("given a module with no title in the language", () => {
    it("returns the name of its type", () => {
      expect(
        getModuleSettingsName({ type: "traits", values: [] }, "pl", i18n),
      ).toBe(getModuleTypeName("traits", i18n));
    });
  });

  describe("given a title of spaces only", () => {
    it("returns the name of its type", () => {
      const module = {
        type: "traits",
        values: [{ key: "title", value: { pl: "   " } }],
      };

      expect(getModuleSettingsName(module, "pl", i18n)).toBe(
        getModuleTypeName("traits", i18n),
      );
    });
  });
});
