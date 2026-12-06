import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  friendComparison,
  groupComparison,
  identityFriendComparison,
  identityOrientationComparison,
  identityTaker,
  largeGroupComparison,
  linkedComparison,
  moduleTaker,
} from "../../ResultsComparison.fixtures";
import { ComparisonOverview } from "./ComparisonOverview";

const meta = {
  title: "Results/ResultsComparison/ComparisonViews/ComparisonOverview",
  component: ComparisonOverview,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    ...identityTaker,
    comparison: identityFriendComparison,
    onPairOpen: fn(),
    onShowQuestions: fn(),
  },
} satisfies Meta<typeof ComparisonOverview>;

export default meta;

type Story = StoryObj<typeof meta>;

// The identity quiz: the taker and one friend.
export const Pair: Story = {};

export const PairNarrow: Story = {
  globals: { viewport: { value: "iphone5" } },
};

// A quiz with one module of every type, compared with one friend.
export const EveryModuleType: Story = {
  args: { ...moduleTaker, comparison: friendComparison },
};

// The taker with two friends: the matrix joins the overview.
export const GroupOfThree: Story = {
  args: { ...moduleTaker, comparison: groupComparison },
};

// The taker with five friends, the most a comparison takes.
export const GroupOfSix: Story = {
  args: { ...moduleTaker, comparison: largeGroupComparison },
};

export const GroupOfSixNarrow: Story = {
  args: { ...moduleTaker, comparison: largeGroupComparison },
  globals: { viewport: { value: "iphone5" } },
};

// The identity quiz compared with an orientation placed by its answers.
export const Orientation: Story = {
  args: { comparison: identityOrientationComparison },
};

// A link opened by someone who is not in it: nobody is the viewer.
export const Linked: Story = {
  args: { ...moduleTaker, comparison: linkedComparison },
};
