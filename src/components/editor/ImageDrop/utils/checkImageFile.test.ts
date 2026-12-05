import { describe, expect, it } from "vitest";

import { checkImageFile } from "./checkImageFile";

const RULES = { types: ["image/png"], maxBytes: 5, width: 2, height: 2 };
const png = (content = "png") =>
  new File([content], "a.png", { type: "image/png" });
const sized = (width: number, height: number) => async () => ({
  width,
  height,
});

describe("checkImageFile()", () => {
  describe("given a file that keeps every rule", () => {
    it("accepts it with its size", async () => {
      expect(await checkImageFile(png(), RULES, sized(2, 2))).toEqual({
        ok: true,
        size: { width: 2, height: 2 },
      });
    });
  });

  describe("given a wrong type, too many bytes, other dimensions, or no image", () => {
    it("names the first rule it breaks", async () => {
      expect(
        await checkImageFile(
          new File(["a"], "a.gif", { type: "image/gif" }),
          RULES,
          sized(2, 2),
        ),
      ).toEqual({ ok: false, error: { code: "type" } });
      expect(await checkImageFile(png("123456"), RULES, sized(2, 2))).toEqual({
        ok: false,
        error: { code: "size", bytes: 6 },
      });
      expect(await checkImageFile(png(), RULES, sized(3, 2))).toEqual({
        ok: false,
        error: { code: "dimensions", width: 3, height: 2 },
      });
      expect(
        await checkImageFile(png(), RULES, async () => {
          throw new Error("x");
        }),
      ).toEqual({ ok: false, error: { code: "unreadable" } });
    });
  });

  describe("given no byte limit", () => {
    it("checks the rest", async () => {
      expect(
        (
          await checkImageFile(
            png("123456"),
            { ...RULES, maxBytes: undefined },
            sized(2, 2),
          )
        ).ok,
      ).toBe(true);
    });
  });
});
