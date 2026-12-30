import { describe, expect, it } from "vitest";

import { SWIPE_DIRECTIONS } from "@/constants/survey-swipe";
import {
  SWIPE_GLOW_CARD_COVER,
  SWIPE_GLOW_LAYERS,
} from "@/constants/survey-swipe-glow";
import type { RgbColor, SwipeGlow } from "@/types/survey-swipe-glow";

import { limitSwipeGlow } from "./limitSwipeGlow";
import { paintSwipeGlow } from "./paintSwipeGlow";

const WIDTH = 39;
const HEIGHT = 84;

const PAGE: RgbColor = [255, 255, 255];
const PAGE_TEXT: RgbColor = [50, 76, 82];
const CARD: RgbColor = [236, 240, 242];
const CARD_TEXT: RgbColor = [50, 76, 82];

const paint = (glow: Partial<SwipeGlow>) => {
  const image = {
    data: new Uint8ClampedArray(WIDTH * HEIGHT * 4),
    width: WIDTH,
    height: HEIGHT,
  };

  paintSwipeGlow(image, [
    {
      direction: "right",
      density: 1,
      reach: 1,
      place: 0.5,
      width: 1,
      drift: 0,
      ...glow,
    },
  ]);

  return image;
};

const getAlpha = (
  { data }: ReturnType<typeof paint>,
  column: number,
  row: number,
) => data[(row * WIDTH + column) * 4 + 3];

const getLuminance = (color: RgbColor) => {
  const [red, green, blue] = color.map((value) =>
    value / 255 <= 0.040_45
      ? value / 255 / 12.92
      : ((value / 255 + 0.055) / 1.055) ** 2.4,
  );

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const getContrast = (text: RgbColor, ground: RgbColor) =>
  (getLuminance(ground) + 0.05) / (getLuminance(text) + 0.05);

const mix = (color: RgbColor, over: RgbColor, share: number) =>
  color.map(
    (value, index) => over[index] + (value - over[index]) * share,
  ) as unknown as RgbColor;

// The densest the colour of a side can be: all its layers over one another.
const getDensest = (direction: SwipeGlow["direction"]) => {
  const { data } = paint({ direction, reach: 50 });

  return {
    color: [data[0], data[1], data[2]] as const,
    cover: data[3],
    data,
  };
};

describe("paintSwipeGlow()", () => {
  it.each([
    ["right", [38, 42], [0, 42]],
    ["left", [0, 42], [38, 42]],
    ["up", [19, 0], [19, 83]],
    ["down", [19, 83], [19, 0]],
  ] as const)("spills %s from its own side", (direction, near, far) => {
    const image = paint({ direction, reach: 0.4 });

    expect(getAlpha(image, near[0], near[1])).toBeGreaterThan(150);
    expect(getAlpha(image, far[0], far[1])).toBe(0);
  });

  it("comes the farthest where the finger is", () => {
    const getReach = (row: number, place: number) => {
      const image = paint({ place, reach: 0.5 });

      return Array.from({ length: WIDTH }, (_, column) =>
        getAlpha(image, column, row),
      ).filter((alpha) => alpha > 20).length;
    };

    expect(getReach(17, 0.2)).toBeGreaterThan(getReach(17, 0.8));
    expect(getReach(67, 0.8)).toBeGreaterThan(getReach(67, 0.2));
  });

  it("paints nothing when it has no density", () => {
    expect(paint({ density: 0 }).data.every((value) => value === 0)).toBe(true);
  });

  it.each(SWIPE_DIRECTIONS)(
    "leaves the text of the page and of the card readable: %s",
    (direction) => {
      const { color, cover, data } = getDensest(direction);
      const page = mix(color, PAGE, cover / 255);
      const text = PAGE_TEXT.map(
        (value, index) => (value * page[index]) / 255,
      ) as unknown as RgbColor;

      expect(cover / 255).toBeCloseTo(
        1 -
          SWIPE_GLOW_LAYERS[direction].reduce(
            (rest, { density }) => rest * (1 - density),
            1,
          ),
        1,
      );
      expect(getContrast(text, page)).toBeGreaterThanOrEqual(4.5);

      limitSwipeGlow({ data }, SWIPE_GLOW_CARD_COVER);

      expect(
        getContrast(CARD_TEXT, mix(color, CARD, data[3] / 255)),
      ).toBeGreaterThanOrEqual(4.5);
    },
  );
});
