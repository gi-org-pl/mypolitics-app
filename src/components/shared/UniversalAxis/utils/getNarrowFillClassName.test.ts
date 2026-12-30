import { getNarrowFillClassName } from "./getNarrowFillClassName";

describe("getNarrowFillClassName()", () => {
  describe("given no room outside the fill", () => {
    it("hides the number", () => {
      expect(getNarrowFillClassName("start", false, "#59b6a6")).toBe(
        "@max-[2.5rem]:hidden",
      );
    });
  });

  describe("given room outside the fill", () => {
    it.each([
      ["start", "@max-[2.5rem]:left-full"],
      ["end", "@max-[2.5rem]:right-full"],
    ] as const)(
      "puts the number of the %s side beside its fill",
      (side, className) => {
        expect(
          getNarrowFillClassName(side, true, "#59b6a6").split(" "),
        ).toEqual(
          expect.arrayContaining(["@max-[2.5rem]:absolute", className]),
        );
      },
    );

    it.each([
      ["#59b6a6", "@max-[2.5rem]:text-(--axis-color)"],
      ["#fff176", "@max-[2.5rem]:text-gi-primary"],
      [undefined, "@max-[2.5rem]:text-gi-dark-gray"],
    ])(
      "colours the number of a %s fill to be read on the track",
      (color, className) => {
        expect(
          getNarrowFillClassName("start", true, color).split(" "),
        ).toContain(className);
      },
    );
  });
});
