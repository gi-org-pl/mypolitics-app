import type { Meta, StoryObj } from "@storybook/react-vite";

import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";

import {
  NOTHING_MOVED,
  RESULT_CONTRIBUTIONS,
} from "../ContributionsDialog.fixtures";
import { ContributionsMap } from "./ContributionsMap";

const meta = {
  title: "Results/NolanChart/ContributionsDialog/ContributionsMap",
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
