import { describe, expect, it } from "vitest";

import { toAdminQuizFilters } from "./toAdminQuizFilters";

const read = (query: string) => toAdminQuizFilters(new URLSearchParams(query));

describe("toAdminQuizFilters()", () => {
  describe("given a filter of the panel", () => {
    it.each([
      "in-review",
      "approved",
      "draft",
      "closed",
      "all",
    ])("keeps %s", (value) => {
      expect(read(`status=${value}`).filter).toBe(value);
    });
  });

  describe("given no filter or one the panel does not have", () => {
    it.each([
      "",
      "status=",
      "status=removed",
    ])("is in-review for %j", (query) => {
      expect(read(query).filter).toBe("in-review");
    });
  });

  describe("given a topic", () => {
    it("keeps a tag of the dictionary and drops any other text", () => {
      expect(read("temat=history").tag).toBe("history");
      expect(read("temat=Historia").tag).toBeUndefined();
    });
  });

  describe("given a search and a page", () => {
    it("reads both", () => {
      expect(read("status=draft&q=gmina&page=3")).toEqual({
        filter: "draft",
        search: "gmina",
        page: 3,
      });
    });
  });

  describe("given no page or one that is not a whole number from 1", () => {
    it.each([
      "",
      "page=0",
      "page=-2",
      "page=1.5",
      "page=abc",
    ])("is the first page for %j", (query) => {
      expect(read(query)).toEqual({
        filter: "in-review",
        search: "",
        page: 1,
      });
    });
  });
});
