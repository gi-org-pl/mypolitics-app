import { describe, expect, it } from "vitest";
import { z } from "zod";

import {
  editorConfigEntrySchema,
  editorCopyEntrySchema,
  editorKeysResponseShape,
} from "./editorKeys";

describe("editorConfigEntrySchema", () => {
  it.each([["text"], [3], [true]])("takes the value %j", (value) => {
    expect(editorConfigEntrySchema.parse({ key: "k", value })).toEqual({
      key: "k",
      value,
    });
  });

  it.each([
    ["a blank key", { key: " ", value: 1 }],
    ["an object value", { key: "k", value: { pl: "x" } }],
  ])("refuses %s", (_case, pair) => {
    expect(editorConfigEntrySchema.safeParse(pair).success).toBe(false);
  });
});

describe("editorCopyEntrySchema", () => {
  it("takes a text in one language and refuses a translated object", () => {
    expect(
      editorCopyEntrySchema.safeParse({ key: "k", value: "x" }).success,
    ).toBe(true);
    expect(
      editorCopyEntrySchema.safeParse({ key: "k", value: { pl: "x" } }).success,
    ).toBe(false);
  });
});

describe("editorKeysResponseShape", () => {
  const schema = z.object(editorKeysResponseShape);

  it("leaves the lists out when they are missing or not lists", () => {
    expect(schema.parse({})).toEqual({});
    expect(schema.parse({ config: "x", copies: null })).toEqual({
      config: undefined,
      copies: undefined,
    });
  });
});
