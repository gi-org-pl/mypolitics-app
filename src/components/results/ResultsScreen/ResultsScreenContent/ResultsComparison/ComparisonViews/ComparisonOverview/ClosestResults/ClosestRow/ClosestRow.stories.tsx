import type { Meta, StoryObj } from "@storybook/react-vite";

import { namedGroup, unnamedGroup } from "../ClosestResults.fixtures";
import { ClosestRow } from "./ClosestRow";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/ComparisonOverview/ClosestResults/ClosestRow",
  component: ClosestRow,
  args: { group: namedGroup },
} satisfies Meta<typeof ClosestRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Named: Story = {};

export const NoMatch: Story = {
  args: { group: unnamedGroup },
};
