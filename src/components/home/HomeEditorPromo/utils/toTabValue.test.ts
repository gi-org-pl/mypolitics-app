import { describe, expect, it } from "vitest";

import { toTabValue } from "./toTabValue";

describe("toTabValue()", () => {
  it("puts the name of the section before the example", () => {
    expect(toTabValue("commune")).toBe("home-editor-commune");
  });
});
