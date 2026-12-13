import { describe, expect, it } from "vitest";

import { toAdminQuizParams } from "./toAdminQuizParams";

describe("toAdminQuizParams()", () => {
  it("keeps a topic after the filter", () => {
    expect(
      toAdminQuizParams({
        filter: "all",
        tag: "politics",
        search: "",
        page: 1,
      }).toString(),
    ).toBe("status=all&topic=politics");
  });

  it("is empty for the defaults", () => {
    expect(
      toAdminQuizParams({
        filter: "in-review",
        search: "",
        page: 1,
      }).toString(),
    ).toBe("");
  });

  it("names another filter, a search and a later page", () => {
    expect(
      toAdminQuizParams({
        filter: "approved",
        search: "klimat",
        page: 2,
      }).toString(),
    ).toBe("status=approved&q=klimat&page=2");
  });
});
