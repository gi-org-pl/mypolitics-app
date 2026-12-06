import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { ClosestResults } from "./ClosestResults";
import { group, pair, withUnnamed } from "./ClosestResults.fixtures";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/ComparisonOverview/ClosestResults",
  component: ClosestResults,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: { people: pair },
} satisfies Meta<typeof ClosestResults>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Pair: Story = {};

// Six people on three results.
export const GroupOfSix: Story = {
  args: { people: group },
};

export const GroupOfSixNarrow: Story = {
  args: { people: group },
  globals: { viewport: { value: "iphone5" } },
};

// A friend whose header names no result.
export const NoMatch: Story = {
  args: { people: withUnnamed },
};
