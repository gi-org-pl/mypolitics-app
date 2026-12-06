import { describe, expect, it } from "vitest";

import { getMissingKind } from "./getMissingKind";

describe("getMissingKind()", () => {
  it("names the compass's two axes for a compass", () => {
    expect(getMissingKind("nolan_chart")).toBe("compass");
  });

  it("names axes for a type that points at axes", () => {
    expect(getMissingKind("double_axis")).toBe("axes");
    expect(getMissingKind("multi_axis")).toBe("axes");
  });

  it("names orientations for the others, and for an unknown type", () => {
    expect(getMissingKind("horizontal_bar")).toBe("orientations");
    expect(getMissingKind("header")).toBe("orientations");
    expect(getMissingKind("unknown")).toBe("orientations");
  });
});
