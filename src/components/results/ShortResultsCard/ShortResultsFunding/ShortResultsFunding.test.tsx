import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FUNDING_MARKS } from "@/constants/funding";
import { NODE_IMAGE_WIDTH } from "@/constants/node-image";

import {
  CARD_WIDTH,
  FUNDING_SIGNS_HEIGHT,
  FUNDING_SIGNS_HEIGHT_CLASS_NAME,
} from "../ShortResultsCard.constants";
import { ShortResultsFunding } from "./ShortResultsFunding";

const getSets = () => [
  ...screen.getByTestId("short-results-funding").querySelectorAll("img"),
];

describe("<ShortResultsFunding />", () => {
  it("draws the short set of each programme, in its own proportions", () => {
    render(
      <ShortResultsFunding funding={[FUNDING_MARKS.fm, FUNDING_MARKS.proo]} />,
    );

    expect(getSets().map((image) => image.getAttribute("src"))).toEqual([
      FUNDING_MARKS.fm.shortSet,
      FUNDING_MARKS.proo.shortSet,
    ]);

    for (const image of getSets()) {
      expect(image).toHaveClass("w-auto", FUNDING_SIGNS_HEIGHT_CLASS_NAME);
    }
  });

  it("stands on a white field", () => {
    render(<ShortResultsFunding funding={[FUNDING_MARKS.fm]} />);

    expect(
      screen.getByTestId("short-results-funding").parentElement,
    ).toHaveClass("bg-white");
  });

  it("is as tall in the saved picture as the guidelines want", () => {
    expect(
      (FUNDING_SIGNS_HEIGHT * NODE_IMAGE_WIDTH) / CARD_WIDTH,
    ).toBeGreaterThanOrEqual(70);
  });
});
