import { describe, expect, it } from "vitest";

import { FONT_PRELOAD_LINKS } from "./fonts";

describe("FONT_PRELOAD_LINKS", () => {
  it("preloads two WOFF2 files, the variable Roboto and Poppins bold", () => {
    expect(FONT_PRELOAD_LINKS).toHaveLength(2);
    expect(FONT_PRELOAD_LINKS[0].href).toMatch(/roboto-latin-wght-normal/);
    expect(FONT_PRELOAD_LINKS[1].href).toMatch(/poppins-latin-700-normal/);
  });

  it("asks for each as a font, across origins, as browsers require", () => {
    for (const link of FONT_PRELOAD_LINKS) {
      expect(link).toMatchObject({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      });
    }
  });
});
