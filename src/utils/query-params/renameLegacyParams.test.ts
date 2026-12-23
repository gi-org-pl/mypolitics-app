import { describe, expect, it } from "vitest";

import { renameLegacyParams } from "./renameLegacyParams";

describe("renameLegacyParams()", () => {
  it("gives the keys of earlier versions their current names", () => {
    expect(
      renameLegacyParams(
        new URLSearchParams(
          "q=a&kategoria=social&wynik=party&temat=history&dlugosc=short&ref=x",
        ),
      )?.toString(),
    ).toBe("q=a&category=social&result=party&topic=history&length=short&ref=x");
  });

  it("lets the current key win over the old one", () => {
    expect(
      renameLegacyParams(
        new URLSearchParams("temat=history&topic=world"),
      )?.toString(),
    ).toBe("topic=world");
  });

  it("returns nothing for a query without an old key", () => {
    expect(
      renameLegacyParams(new URLSearchParams("q=a&topic=x")),
    ).toBeUndefined();
  });

  describe("given a key every object inherits", () => {
    const keys = ["constructor", "toString", "__proto__"];

    it.each(keys)("returns nothing for %s alone", (key) => {
      expect(
        renameLegacyParams(new URLSearchParams([[key, "1"]])),
      ).toBeUndefined();
    });

    it.each(keys)("keeps %s beside an old key", (key) => {
      expect(
        renameLegacyParams(
          new URLSearchParams([
            [key, "1"],
            ["temat", "history"],
          ]),
        )?.toString(),
      ).toBe(`${key}=1&topic=history`);
    });
  });
});
