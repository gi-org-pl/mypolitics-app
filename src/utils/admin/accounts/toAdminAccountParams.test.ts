import { describe, expect, it } from "vitest";

import { toAdminAccountParams } from "./toAdminAccountParams";

describe("toAdminAccountParams()", () => {
  describe("given every filter", () => {
    it("writes each of them", () => {
      expect(
        toAdminAccountParams({
          search: "nowak",
          status: "SUSPENDED",
          role: "REVIEWER",
          page: 2,
        }).toString(),
      ).toBe("q=nowak&status=suspended&role=reviewer&page=2");
    });
  });

  describe("given the first page of every account", () => {
    it("writes nothing", () => {
      expect(toAdminAccountParams({ search: "", page: 1 }).toString()).toBe("");
    });
  });
});
