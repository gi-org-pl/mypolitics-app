import type { Meta, StoryObj } from "@storybook/react-vite";

import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";

import {
  AT_THE_BOTTOM_LEFT,
  AT_THE_TOP_RIGHT,
  NOTHING_MOVED,
  RESULT_ARROWS,
  RESULT_CONTRIBUTIONS,
  RESULT_REGION,
  RESULT_WITH_REGION,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { ContributionsMap } from "./ContributionsMap";

const meta = {
  title: "Results/ContributionsScene/ContributionsMap",
  component: ContributionsMap,
  args: {
    zoomWindow: RESULT_CONTRIBUTIONS.window,
    arrows: RESULT_CONTRIBUTIONS.arrows,
    position: RESULT_CONTRIBUTIONS.position,
    quadrants: DEFAULT_COMPASS_QUADRANTS,
    description:
      "1. Światopogląd: lekko w prawo i wyraźnie w dół. 2. Gospodarka: wyraźnie w lewo i lekko w dół.",
  },
} satisfies Meta<typeof ContributionsMap>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Result: Story = {};

export const WithRegion: Story = {
  args: { zoomWindow: RESULT_WITH_REGION.window, region: RESULT_REGION },
};

export const OnTheWay: Story = {
  args: {
    hiddenIds: [RESULT_ARROWS[2].categoryId],
    dot: RESULT_ARROWS[2].from,
  },
};

export const OneLeftOut: Story = {
  args: {
    hiddenIds: [RESULT_ARROWS[2].categoryId],
    position: { x: 0.0294, y: -0.1497 },
    ownPlace: RESULT_CONTRIBUTIONS.position,
  },
};

export const NothingMoved: Story = {
  args: {
    zoomWindow: NOTHING_MOVED.window,
    arrows: NOTHING_MOVED.arrows,
    position: NOTHING_MOVED.position,
  },
};

export const NoQuadrantColours: Story = {
  args: { quadrants: undefined },
};

export const ResultAtTheTopRightCorner: Story = {
  args: {
    zoomWindow: AT_THE_TOP_RIGHT.window,
    arrows: AT_THE_TOP_RIGHT.arrows,
    position: AT_THE_TOP_RIGHT.position,
    description: "1. Gospodarka: wyraźnie w prawo i wyraźnie w górę.",
  },
};

export const ResultAtTheBottomLeftCorner: Story = {
  args: {
    zoomWindow: AT_THE_BOTTOM_LEFT.window,
    arrows: AT_THE_BOTTOM_LEFT.arrows,
    position: AT_THE_BOTTOM_LEFT.position,
    description: "1. Gospodarka: wyraźnie w lewo i wyraźnie w dół.",
  },
};
