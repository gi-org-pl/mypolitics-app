import { describe, expect, it } from "vitest";

import { getEmojiFontFaces } from "./getEmojiFontFaces";

describe("getEmojiFontFaces()", () => {
  it("gives every subset its .woff file and the characters it draws", () => {
    const faces = getEmojiFontFaces();

    expect(faces.length).toBeGreaterThan(1);
    expect(faces.every(({ url }) => url.includes(".woff"))).toBe(true);
    expect(new Set(faces.map(({ url }) => url)).size).toBe(faces.length);
    expect(faces.every(({ unicodeRange }) => /^U\+/i.test(unicodeRange))).toBe(
      true,
    );
  });
});
