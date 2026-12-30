import { describe, expect, it } from "vitest";

import { renameLegacyQuizParams } from "./renameLegacyQuizParams";

describe("renameLegacyQuizParams", () => {
  it.each([
    ["kategoria=electoral&wynik=party", "result=party&topic=elections"],
    ["category=electoral", "topic=elections"],
    ["category=electoral&topic=history", "topic=history"],
    ["category=social&q=lata", "q=lata"],
    ["category=all", ""],
    ["finder=history.ideology.short", "topic=history"],
    ["finder=any.any.long&sort=newest", "sort=newest&length=long"],
    ["finder=any.any.any", ""],
    ["finder=history.any.any&length=long", "length=long"],
    ["temat=world", "topic=world"],
  ])(
    "GIVEN the earlier address %s WHEN it is read THEN it is written as %s",
    (search, expected) => {
      expect(
        renameLegacyQuizParams(new URLSearchParams(search))?.toString(),
      ).toBe(expected);
    },
  );

  it("GIVEN an address with only the filters of today WHEN it is read THEN there is nothing to rewrite", () => {
    expect(
      renameLegacyQuizParams(
        new URLSearchParams("q=lata&topic=history&length=short"),
      ),
    ).toBeUndefined();
  });

  it("GIVEN an earlier address WHEN it is read THEN the query passed in is left as it was", () => {
    const params = new URLSearchParams("finder=history.any.any");

    renameLegacyQuizParams(params);

    expect(params.toString()).toBe("finder=history.any.any");
  });
});
