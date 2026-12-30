import { describe, expect, it } from "vitest";

import { splitLastWord } from "./splitLastWord";

describe("splitLastWord()", () => {
  it.each([
    ["Quiz Prezydencki 2025", ["Quiz Prezydencki ", "2025"]],
    ["Filozoficzny", ["", "Filozoficzny"]],
    ["", ["", ""]],
  ])("splits %j", (text, parts) => {
    expect(splitLastWord(text)).toEqual(parts);
  });
});
