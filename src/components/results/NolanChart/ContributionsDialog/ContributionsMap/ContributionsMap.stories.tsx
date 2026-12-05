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
  decorators: [
    (Story) => (
      <div className="w-[312px]">
        <Story />
      </div>
    ),
  ],
  args: {
    zoomWindow: RESULT_CONTRIBUTIONS.window,
    arrows: RESULT_CONTRIBUTIONS.arrows,
    position: RESULT_CONTRIBUTIONS.position,
    quadrants: DEFAULT_COMPASS_QUADRANTS,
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
