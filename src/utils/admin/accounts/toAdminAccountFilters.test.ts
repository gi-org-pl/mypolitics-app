import { describe, expect, it } from "vitest";

import { toAdminAccountFilters } from "./toAdminAccountFilters";

const read = (search: string) =>
  toAdminAccountFilters(new URLSearchParams(search));

describe("toAdminAccountFilters()", () => {
  describe("given every filter in the address", () => {
    it("reads each of them", () => {
      expect(read("q=nowak&status=suspended&role=admin&page=3")).toEqual({
        search: "nowak",
        status: "SUSPENDED",
        role: "ADMIN",
        page: 3,
      });
    });
  });

  describe("given an empty address", () => {
    it("is the first page of every account", () => {
      expect(read("")).toEqual({
        search: "",
        status: undefined,
        role: undefined,
        page: 1,
      });
    });
  });

  describe("given values the list does not know", () => {
    it.each([
      "status=deleted&role=owner&page=0",
      "status=toString&role=constructor&page=-2",
      "page=2.5",
      "page=dwa",
    ])("ignores them (%s)", (search) => {
      expect(read(search)).toEqual({
        search: "",
        status: undefined,
        role: undefined,
        page: 1,
      });
    });
  });
});
