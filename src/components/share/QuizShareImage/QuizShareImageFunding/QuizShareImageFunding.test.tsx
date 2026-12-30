import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizShareImageFunding } from "./QuizShareImageFunding";

const SET = "data:image/png;base64,Zm0=";
const OTHER_SET = "data:image/png;base64,cHJvbw==";

const getSets = (sets: string[]) => [
  ...render(
    <QuizShareImageFunding host="mypolitics.pl" sets={sets} />,
  ).container.querySelectorAll("img"),
];

describe("<QuizShareImageFunding />", () => {
  it("shows the address of the site and the signs on a white field", () => {
    const [set] = getSets([SET]);

    expect(set).toHaveAttribute("src", SET);
    expect(screen.getByText("mypolitics.pl").parentElement).toHaveStyle({
      backgroundColor: "#ffffff",
    });
  });

  it.each([
    ["one programme", [SET]],
    ["two programmes", [SET, OTHER_SET]],
  ])("draws the signs of %s as tall as the guidelines want", (_, sets) => {
    const images = getSets(sets);

    expect(images).toHaveLength(sets.length);
    for (const image of images) {
      expect(Number.parseInt(image.style.height, 10)).toBeGreaterThanOrEqual(
        70,
      );
      // The width follows from the file, so the signs keep their proportions.
      expect(image).not.toHaveAttribute("width");
      expect(image.style.width).toBe("");
    }
  });
});
