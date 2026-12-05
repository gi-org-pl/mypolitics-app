import { describe, expect, it } from "vitest";

import { getAnswerShortcut } from "./getAnswerShortcut";

describe("getAnswerShortcut()", () => {
  it("numbers the first nine answers from 1", () => {
    expect(getAnswerShortcut(0)).toBe(1);
    expect(getAnswerShortcut(8)).toBe(9);
  });

  it("gives the tenth answer and later ones none", () => {
    expect(getAnswerShortcut(9)).toBeUndefined();
    expect(getAnswerShortcut(-1)).toBeUndefined();
  });
});
