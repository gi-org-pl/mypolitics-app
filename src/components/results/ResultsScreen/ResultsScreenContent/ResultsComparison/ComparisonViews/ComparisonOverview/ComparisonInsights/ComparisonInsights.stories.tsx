import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  groupComparison,
  identityFriendComparison,
  identityOrientationComparison,
  identityTaker,
  moduleTaker,
} from "../../../ResultsComparison.fixtures";
import { ComparisonInsights } from "./ComparisonInsights";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/ComparisonOverview/ComparisonInsights",
  component: ComparisonInsights,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    ...identityTaker,
    comparison: identityFriendComparison,
    onShowQuestions: fn(),
  },
} satisfies Meta<typeof ComparisonInsights>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Friend: Story = {};

export const FriendNarrow: Story = {
  globals: { viewport: { value: "iphone5" } },
};

export const Orientation: Story = {
  args: { comparison: identityOrientationComparison },
};

export const Group: Story = {
  args: { ...moduleTaker, comparison: groupComparison },
};
