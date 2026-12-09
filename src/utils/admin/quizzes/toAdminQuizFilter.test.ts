import { describe, expect, it } from "vitest";

import { toAdminQuizFilter } from "./toAdminQuizFilter";

describe("toAdminQuizFilter()", () => {
  it.each([
    "in-review",
    "approved",
    "draft",
    "closed",
    "all",
  ])("keeps %s", (value) => {
    expect(toAdminQuizFilter(value)).toBe(value);
  });

  it.each([null, "", "removed"])("is in-review for %j", (value) => {
    expect(toAdminQuizFilter(value)).toBe("in-review");
  });
});
