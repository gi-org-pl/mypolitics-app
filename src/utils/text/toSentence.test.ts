import { describe, expect, it } from "vitest";

import { toSentence } from "./toSentence";

describe("toSentence()", () => {
  it.each([
    ["Badamy sąsiedztwo", "Badamy sąsiedztwo."],
    [' Badanie "Sąsiedztwo" ', 'Badanie "Sąsiedztwo".'],
  ])("closes %j with a full stop", (text, sentence) => {
    expect(toSentence(text)).toBe(sentence);
  });

  it.each([
    "Badamy sąsiedztwo.",
    "Kto tu mieszka?",
    "Badamy sąsiedztwo…",
    "Pytamy: „Kto tu mieszka?”",
  ])("leaves %j as it is", (text) => {
    expect(toSentence(text)).toBe(text);
  });

  it.each([undefined, null, " "])("has nothing to say for %j", (text) => {
    expect(toSentence(text)).toBeUndefined();
  });
});
