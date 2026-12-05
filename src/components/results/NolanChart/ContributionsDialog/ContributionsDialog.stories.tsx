import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";

import { ContributionsDialog } from "./ContributionsDialog";
import {
  NOTHING_MOVED,
  RESULT_CONTRIBUTIONS,
} from "./ContributionsDialog.fixtures";

const meta = {
  title: "Results/NolanChart/ContributionsDialog",
  component: ContributionsDialog,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    contributions: RESULT_CONTRIBUTIONS,
    horizontalName: "gospodarczo",
    verticalName: "światopoglądowo",
    quadrants: DEFAULT_COMPASS_QUADRANTS,
    isOpen: true,
    onClose: fn(),
  },
} satisfies Meta<typeof ContributionsDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

// A real result of the identity quiz near the centre.
export const Result: Story = {};

export const ResultOnAPhone: Story = {
  globals: { viewport: { value: "iphone12" } },
};

// A result whose compass questions were all skipped.
export const NothingMoved: Story = {
  args: { contributions: NOTHING_MOVED },
};
