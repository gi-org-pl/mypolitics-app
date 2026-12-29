import { describe, expect, it } from "vitest";

import { RESULT_ARROWS } from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { getCategoryNames } from "./getCategoryNames";

describe("getCategoryNames()", () => {
  it("lists the names of the categories of that kind, in quiz order", () => {
    expect(getCategoryNames(RESULT_ARROWS, "minor")).toBe(
      "Ustrój, Polityka zagraniczna",
    );
    expect(getCategoryNames(RESULT_ARROWS, "none")).toBe("Ekologia");
  });

  it("returns an empty list when no category is of that kind", () => {
    expect(getCategoryNames([], "arrow")).toBe("");
  });
});
