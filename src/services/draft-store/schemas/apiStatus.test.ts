import { describe, expect, it } from "vitest";

import { apiStatusSchema } from "./apiStatus";

describe("apiStatusSchema", () => {
  it("reads the version of the status answer", () => {
    expect(apiStatusSchema.parse({ status: "OK", version: "4.72.0" })).toEqual({
      version: "4.72.0",
    });
  });

  it("refuses an answer without a version", () => {
    expect(apiStatusSchema.safeParse({ status: "OK" }).success).toBe(false);
  });
});
