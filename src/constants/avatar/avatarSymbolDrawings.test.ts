import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { AVATAR_SYMBOL_DRAWINGS } from "./avatarSymbolDrawings";
import { V8_SYMBOL_PREVIEWS } from "./avatarSymbolDrawings.fixtures";
import { AVATAR_SYMBOL_NAMES } from "./avatarSymbols";

const onItsOwn = (markup: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7 -7 14 14">${markup}</svg>`;

describe("AVATAR_SYMBOL_DRAWINGS", () => {
  it("draws every symbol of the library, and nothing else", () => {
    expect(Object.keys(AVATAR_SYMBOL_DRAWINGS).sort()).toEqual(
      Object.keys(AVATAR_SYMBOL_NAMES).sort(),
    );
  });

  it("draws each symbol as the V8 design has it", () => {
    for (const [symbol, sha256] of Object.entries(V8_SYMBOL_PREVIEWS)) {
      const drawn = createHash("sha256")
        .update(onItsOwn(AVATAR_SYMBOL_DRAWINGS[symbol]))
        .digest("hex");

      expect([symbol, drawn]).toEqual([symbol, sha256]);
    }
  });
});
