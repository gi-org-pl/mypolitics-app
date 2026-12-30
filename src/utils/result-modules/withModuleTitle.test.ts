import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { getModuleTypeName } from "./getModuleTypeName";
import { findModule } from "./resolvedModules.fixtures";
import { withModuleTitle } from "./withModuleTitle";

describe("withModuleTitle", () => {
  describe("given a module of a type that takes a title", () => {
    it("keeps the title its author wrote", () => {
      const module = findModule("multi_axis");

      expect(module.title).toBe("Ideologie");
      expect(withModuleTitle(module, i18n)).toBe(module);
    });

    it.each(["archetype", "horizontal_bar", "multi_axis", "traits"] as const)(
      "titles %s with the name of its type when it has none",
      (type) => {
        const module = { ...findModule(type), title: undefined };

        expect(withModuleTitle(module, i18n).title).toBe(
          getModuleTypeName(type, i18n),
        );
        expect(withModuleTitle({ ...module, title: "  " }, i18n).title).toBe(
          getModuleTypeName(type, i18n),
        );
      },
    );
  });

  describe("given a module headed by its axis or compass", () => {
    it.each(["single_axis", "double_axis", "nolan_chart"] as const)(
      "leaves %s without a title",
      (type) => {
        const module = { ...findModule(type), title: undefined };

        expect(withModuleTitle(module, i18n)).toBe(module);
      },
    );

    it("does not draw a stored title of a double axis", () => {
      const module = { ...findModule("double_axis"), title: "Stored" };

      expect(withModuleTitle(module, i18n)).toBe(module);
    });
  });
});
