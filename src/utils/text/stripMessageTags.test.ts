import { describe, expect, it } from "vitest";

import { stripMessageTags } from "./stripMessageTags";

describe("stripMessageTags()", () => {
  it("drops the numbered tags and keeps their text", () => {
    expect(stripMessageTags("<0>Stoik czy pragmatyk?</0> Odkryj nurt.")).toBe(
      "Stoik czy pragmatyk? Odkryj nurt.",
    );
  });

  it("leaves a message without tags as it is", () => {
    expect(stripMessageTags("a < b, b > c")).toBe("a < b, b > c");
  });
});
