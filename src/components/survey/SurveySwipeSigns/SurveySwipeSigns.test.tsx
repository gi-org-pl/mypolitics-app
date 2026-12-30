import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SurveySwipeSigns } from "./SurveySwipeSigns";
import { SIGNS } from "./SurveySwipeSigns.constants";

describe("<SurveySwipeSigns />", () => {
  it("has the icon of the answer of each side, with no name", () => {
    const { container } = render(<SurveySwipeSigns />);
    const icons = [...container.querySelectorAll("img")];

    expect(icons.map((icon) => icon.getAttribute("src"))).toEqual([
      SIGNS.right.icon,
      SIGNS.left.icon,
      SIGNS.up.icon,
      SIGNS.down.icon,
    ]);
    expect(icons.every((icon) => icon.alt === "")).toBe(true);
  });
});
