import { describe, expect, it } from "vitest";

import type { ResultModule } from "@/types/results";

import { toDraftModule } from "./toDraftModule";

const module: ResultModule = {
  id: "00000000-0000-4000-8000-000000000101",
  type: "horizontal_bar",
  position: 4,
  column: "end",
  orientationIds: ["a"],
  axisIds: [],
  values: { title: "Partie", visibleRows: 3, selection: "all" },
};

describe("toDraftModule()", () => {
  describe("given a module in two languages", () => {
    it("keeps a text that differs per language, and other values once", () => {
      const draft = toDraftModule(
        {
          pl: module,
          en: { ...module, values: { ...module.values, title: "Parties" } },
        },
        "pl",
        0,
      );

      expect(draft.values).toEqual([
        { key: "title", value: { pl: "Partie", en: "Parties" } },
        { key: "visibleRows", value: 3 },
        { key: "selection", value: "all" },
      ]);
      expect([draft.position, draft.column]).toEqual([0, "end"]);
    });
  });

  describe("given a language that has no text for a key", () => {
    it("leaves that language out of the text", () => {
      const { title: _title, ...rest } = module.values;
      const draft = toDraftModule(
        { pl: module, en: { ...module, values: rest } },
        "pl",
        0,
      );

      expect(draft.values[0]).toEqual({
        key: "title",
        value: { pl: "Partie" },
      });
    });
  });
  describe("given a text only in a language other than the default", () => {
    it("keeps it in that language", () => {
      const { title: _title, ...rest } = module.values;
      const draft = toDraftModule(
        {
          pl: { ...module, values: rest },
          en: { ...module, values: { ...rest, title: "Parties" } },
        },
        "pl",
        0,
      );

      expect(draft.values).toContainEqual({
        key: "title",
        value: { en: "Parties" },
      });
    });
  });
});
