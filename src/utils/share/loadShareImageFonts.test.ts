import { describe, expect, it } from "vitest";

import { loadShareImageFonts } from "./loadShareImageFonts";

describe("loadShareImageFonts()", () => {
  it("loads Poppins regular and bold, each with the Polish letters", async () => {
    const fonts = await loadShareImageFonts();

    expect(
      fonts.map(({ name, weight, style }) => `${name} ${weight} ${style}`),
    ).toEqual([
      "Poppins 400 normal",
      "Poppins Latin Ext 400 normal",
      "Poppins 700 normal",
      "Poppins Latin Ext 700 normal",
    ]);
    for (const { data } of fonts) {
      expect((data as Buffer).byteLength).toBeGreaterThan(1000);
    }
  });
});
