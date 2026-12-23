import { describe, expect, it } from "vitest";

import { toHeading } from "./toHeading";

describe("toHeading()", () => {
  it("capitalises the first letter, Polish ones too", () => {
    expect(toHeading("gospodarczo")).toBe("Gospodarczo");
    expect(toHeading("światopoglądowo")).toBe("Światopoglądowo");
  });

  it("keeps an empty name empty", () => {
    expect(toHeading("")).toBe("");
  });
});
