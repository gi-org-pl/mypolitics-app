import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { describeEntry } from "./describeEntry";

describe("describeEntry()", () => {
  it.each([
    ["Zielona\nLewica", 64.6, "Zielona Lewica 65%"],
    ["Zielona Lewica", undefined, "Zielona Lewica"],
    [undefined, 64, "64%"],
  ])("says %j at %s as %j", (name, value, text) => {
    expect(
      describeEntry({
        orientation: { ...createOrientation("id"), name },
        value,
      }),
    ).toBe(text);
  });
});
