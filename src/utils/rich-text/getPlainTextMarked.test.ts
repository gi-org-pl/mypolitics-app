import { describe, expect, it } from "vitest";

import { getPlainTextMarked } from "./getPlainTextMarked";

const getTokenTypes = (markdown: string) =>
  getPlainTextMarked()
    .lexer(markdown)
    .map(({ type }) => type)
    .filter((type) => type !== "space");

describe("getPlainTextMarked()", () => {
  describe("given a bulleted list", () => {
    it("reads it as a list", () => {
      expect(getTokenTypes("- a\n- b")).toEqual(["list"]);
    });
  });

  describe("given blocks a quiz text cannot have", () => {
    it("reads each as a paragraph", () => {
      expect(
        getTokenTypes("# a\n\n1. b\n\n---\n\n+ c\n\n    d\n\n> e"),
      ).toEqual(Array.from({ length: 6 }, () => "paragraph"));
    });
  });
});
