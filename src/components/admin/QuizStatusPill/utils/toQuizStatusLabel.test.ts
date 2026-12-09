import { describe, expect, it } from "vitest";

import { toQuizStatusLabel } from "./toQuizStatusLabel";

describe("toQuizStatusLabel()", () => {
  it.each([
    ["DRAFT", undefined, "draft"],
    ["BACK_FOR_FIXES", undefined, "returned"],
    ["READY_FOR_REVIEW", undefined, "in-review"],
    ["PUBLISHED", undefined, "published"],
    ["PUBLISHED", true, "published"],
    ["PUBLISHED", false, "link-only"],
    ["NEWER_VERSION_PUBLISHED", false, "replaced"],
    ["REJECTED", undefined, "rejected"],
    ["REMOVED", undefined, "removed"],
  ] as const)("reads %s, public %s, as %s", (status, isPublic, label) => {
    expect(toQuizStatusLabel(status, isPublic)).toBe(label);
  });
});
