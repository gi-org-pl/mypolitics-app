import { SWIPE_GLOW_LAYERS } from "@/constants/survey-swipe-glow";
import type { SwipeGlow } from "@/types/survey-swipe-glow";

import { getSwipeNoise } from "./getSwipeNoise";

// How far the colour comes at its most, against the size of the screen: along
// its width, and along the height, which has more room.
const REACH_SHARE = { sideways: 0.92, upright: 0.52 };

// How wide the colour comes to the finger, against the length of the side.
const WIDTH_SHARE = { sideways: 0.24, upright: 0.4 };

// How large the noise is, against the shorter side of the screen.
const NOISE_SHARE = 0.44;

// The least and the most of the way that is left of the colour of a side: away
// from the finger, and at it.
const BULGE = { least: 0.4, more: 0.8 };

// How much farther the colour comes on the side a slanted way heads to, and
// how much less on the other. Its own side stays the strongest.
const TILT = 0.85;

// How uneven the edges are.
const EDGE_NOISE = 0.5;

// The noise of the edges is drawn out on the way in: it bends an edge without
// making it steep.
const INWARD_NOISE = 0.45;

const LEAST_ALPHA = 0.002;

const ease = (share: number) => share * share * (3 - 2 * share);

// Paints the colour spilt from the sides of the screen, on pixels as
// `ImageData` has them. From its side the colour comes the farthest where the
// finger is, and leans to where the finger is heading. Noise bends it, and
// moves the edge of each layer on its own, so nothing in it is straight.
export const paintSwipeGlow = (
  { data, width, height }: Pick<ImageData, "data" | "width" | "height">,
  glows: readonly SwipeGlow[],
) => {
  const noiseSize = Math.min(width, height) * NOISE_SHARE;
  const sides = glows.map((glow) => {
    const { direction } = glow;
    const isSideways = direction === "left" || direction === "right";
    const kind = isSideways ? "sideways" : "upright";
    const length = isSideways ? height : width;

    return {
      ...glow,
      isSideways,
      isFromEnd: direction === "right" || direction === "down",
      layers: SWIPE_GLOW_LAYERS[direction],
      most: (isSideways ? width : height) * REACH_SHARE[kind] * glow.reach,
      middle: length * glow.place,
      spread: length * WIDTH_SHARE[kind] * glow.width,
    };
  });

  for (let index = 0; index < width * height; index += 1) {
    const column = (index % width) + 0.5;
    const row = Math.floor(index / width) + 0.5;
    const noiseX = column / noiseSize;
    const noiseY = row / noiseSize;
    let red = 0;
    let green = 0;
    let blue = 0;
    let alpha = 0;

    for (const side of sides) {
      const { drift, most, isSideways, isFromEnd } = side;
      const along = isSideways ? column : row;
      const across = isSideways ? row : column;
      const depth = isFromEnd ? (isSideways ? width : height) - along : along;

      if (depth > most * 3) continue;

      const bend = getSwipeNoise(noiseX + drift * 0.3, noiseY - drift * 0.2);
      const sway = getSwipeNoise(
        noiseX * 1.3 + 20 - drift * 0.2,
        noiseY * 1.3 + 7 + drift * 0.25,
      );
      const off = (across - side.middle + sway * noiseSize * 0.4) / side.spread;
      const turn = Math.tanh((across - side.middle) / side.spread);
      const bulge =
        (BULGE.least + BULGE.more * Math.exp(-off * off)) *
        (1 + TILT * side.tilt * turn);
      const bentDepth = depth + bend * noiseSize * 0.2 * side.reach;

      for (const { color, density, reach, seed } of side.layers) {
        const edge = getSwipeNoise(
          noiseX * (isSideways ? INWARD_NOISE : 1) + seed + bend * 0.6,
          noiseY * (isSideways ? 1 : INWARD_NOISE) + seed * 2 - drift * 0.15,
        );
        const share =
          1 - bentDepth / (most * reach * bulge * (1 + EDGE_NOISE * edge));

        if (share <= 0) continue;

        const cover = density * side.density * ease(Math.min(share, 1));

        red += (color[0] - red) * cover;
        green += (color[1] - green) * cover;
        blue += (color[2] - blue) * cover;
        alpha += (1 - alpha) * cover;
      }
    }

    const pixel = index * 4;

    if (alpha < LEAST_ALPHA) {
      data[pixel + 3] = 0;
      continue;
    }

    data[pixel] = red / alpha;
    data[pixel + 1] = green / alpha;
    data[pixel + 2] = blue / alpha;
    data[pixel + 3] = alpha * 255;
  }
};
