import { describe, expect, it } from "vitest";

import { readQuizImageAddress } from "./readQuizImageAddress";

describe("readQuizImageAddress()", () => {
  it.each(["", "   "])("takes %j as nothing", (text) => {
    expect(readQuizImageAddress(text)).toEqual({ kind: "empty" });
  });

  it.each([
    "http://example.com/logo.png",
    "example.com/logo.png",
    "/logo.png",
    "data:image/png;base64,AAAA",
    "local:abc",
  ])("refuses %j, which is not an https address", (text) => {
    expect(readQuizImageAddress(text)).toEqual({ kind: "not-https" });
  });

  it("takes an https address without the spaces around it", () => {
    expect(readQuizImageAddress("  https://example.com/logo.png ")).toEqual({
      kind: "https",
      address: "https://example.com/logo.png",
    });
  });
});
