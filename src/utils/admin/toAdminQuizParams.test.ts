import { describe, expect, it } from "vitest";

import { toAdminQuizParams } from "./toAdminQuizParams";

describe("toAdminQuizParams()", () => {
  it("is empty for the defaults", () => {
    expect(toAdminQuizParams("in-review", "").toString()).toBe("");
  });

  it("names another filter and a search", () => {
    expect(toAdminQuizParams("approved", "klimat").toString()).toBe(
      "status=approved&q=klimat",
    );
  });
});
