import { describe, expect, it } from "vitest";

import { createResultModule } from "@/utils/vitest/results/createResultModule";

import { addCompareLabel } from "./addCompareLabel";

const header = createResultModule("header", "header", {
  copies: { "label.link": "Program" },
});
const ranking = createResultModule("ranking", "horizontal_bar", {
  copies: { title: "Kandydaci" },
});

describe("addCompareLabel()", () => {
  describe("given a name of the comparison", () => {
    it("adds it to the copies of the header, and to no other module", () => {
      expect(addCompareLabel([header, ranking], "Z kandydatem")).toEqual([
        {
          ...header,
          copies: { "label.link": "Program", "label.compare": "Z kandydatem" },
        },
        ranking,
      ]);
    });

    it("keeps the name a header holds of its own", () => {
      const named = createResultModule("header", "header", {
        copies: { "label.compare": "Z prezydentem" },
      });

      expect(addCompareLabel([named], "Z kandydatem")).toEqual([named]);
    });

    it("leaves modules without a header as they are", () => {
      expect(addCompareLabel([ranking], "Z kandydatem")).toEqual([ranking]);
    });

    it("leaves the modules it was given as they are", () => {
      addCompareLabel([header], "Z kandydatem");

      expect(header.copies).toEqual({ "label.link": "Program" });
    });
  });

  describe("given no name", () => {
    it("returns the modules as they are", () => {
      const modules = [header, ranking];

      expect(addCompareLabel(modules)).toBe(modules);
    });
  });
});
