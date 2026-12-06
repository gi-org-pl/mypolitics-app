import { describe, expect, it } from "vitest";

import { toQuizStatusLabel } from "./toQuizStatusLabel";

describe("toQuizStatusLabel()", () => {
  it.each([
    ["DRAFT", {}, "draft"],
    ["DRAFT", { hasNote: true }, "returned"],
    ["IN_REVIEW", { hasNote: true }, "in-review"],
    ["APPROVED", {}, "published"],
    ["APPROVED", { isPublic: true }, "published"],
    ["APPROVED", { isPublic: false }, "link-only"],
  ] as const)("reads %s with %o as %s", (status, known, label) => {
    expect(toQuizStatusLabel(status, known)).toBe(label);
  });
});
