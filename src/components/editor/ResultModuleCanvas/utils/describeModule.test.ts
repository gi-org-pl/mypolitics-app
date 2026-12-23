import { setupI18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { ResultModule, ResultModuleType } from "@/types/results";

import { describeModule } from "./describeModule";

const i18n = setupI18n({ locale: "pl", messages: { pl: {} } });

const module = (
  type: string,
  copies: Record<string, string> = {},
): ResultModule => ({
  id: "m1",
  type: type as ResultModuleType,
  position: 1,
  column: "start",
  orientationIds: [],
  axisIds: [],
  config: {},
  copies,
});

describe("describeModule()", () => {
  describe("given a ranking with a title", () => {
    it("names it by its title, with the type's name and a title field", () => {
      expect(
        describeModule(module("horizontal_bar", { title: " Komitety " }), i18n),
      ).toEqual({
        typeName: "Ranking",
        name: "Komitety",
        hasTitleField: true,
        notice: "Brakuje: wybierz orientacje",
        emptyText: "Brak orientacji",
      });
    });
  });

  describe("given a type without a title", () => {
    it("names it by its type, with no title field", () => {
      const description = describeModule(module("nolan_chart"), i18n);

      expect(description.name).toBe(description.typeName);
      expect(description.hasTitleField).toBe(false);
      expect(description.notice).toBe("Brakuje: wybierz oś poziomą i pionową");
    });
  });

  describe("given a type with no glossary entry", () => {
    it("names it by the type's key", () => {
      expect(describeModule(module("unknown"), i18n).typeName).toBe("unknown");
    });

    it.each(["unknown", "constructor"])("has no title field for %s", (type) => {
      expect(describeModule(module(type), i18n).hasTitleField).toBe(false);
    });
  });
});
