import { describe, expect, it } from "vitest";

import { readHeadingAnchors } from "./readHeadingAnchors";

describe("readHeadingAnchors()", () => {
  it("takes the anchors off the headings, in order", () => {
    expect(
      readHeadingAnchors(
        "## Prawa użytkownika {#user-rights}\n\ntekst\n\n### Cookies {#cookies-used}",
      ),
    ).toEqual({
      body: "## Prawa użytkownika\n\ntekst\n\n### Cookies",
      anchors: ["user-rights", "cookies-used"],
    });
  });

  it("rejects a heading without an anchor", () => {
    expect(() => readHeadingAnchors("## Prawa")).toThrow(/no anchor/);
  });

  it.each(["{#prawa-użytkownika}", "{#User-Rights}", "{#a_b}", "{#}"])(
    "rejects the anchor %s",
    (anchor) => {
      expect(() => readHeadingAnchors(`## Prawa ${anchor}`)).toThrow(
        /not English/,
      );
    },
  );

  it("rejects an anchor used twice", () => {
    expect(() => readHeadingAnchors("## A {#same}\n\n## B {#same}")).toThrow(
      /two headings/,
    );
  });
});
