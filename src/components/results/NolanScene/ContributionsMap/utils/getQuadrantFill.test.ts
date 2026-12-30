import { describe, expect, it } from "vitest";

import { QUADRANT_FALLBACK_FILL } from "../ContributionsMap.constants";
import { getQuadrantFill } from "./getQuadrantFill";

describe("getQuadrantFill()", () => {
  it("returns the colour the record sets for the quadrant", () => {
    expect(getQuadrantFill({ topLeft: { color: "#ff0000" } }, "topLeft")).toBe(
      "#ff0000",
    );
  });

  it("returns the neutral grey for a quadrant with no colour", () => {
    expect(
      getQuadrantFill({ topLeft: { color: "#ff0000" } }, "bottomRight"),
    ).toBe(QUADRANT_FALLBACK_FILL);
    expect(getQuadrantFill(undefined, "topLeft")).toBe(QUADRANT_FALLBACK_FILL);
  });

  it("returns the neutral grey for a colour that does not pass the check", () => {
    expect(
      getQuadrantFill({ topLeft: { color: "url(javascript:x)" } }, "topLeft"),
    ).toBe(QUADRANT_FALLBACK_FILL);
  });
});
