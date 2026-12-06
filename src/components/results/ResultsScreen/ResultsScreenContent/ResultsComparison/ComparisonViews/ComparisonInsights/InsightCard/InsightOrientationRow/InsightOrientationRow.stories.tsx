import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  groupDiffer,
  pairAgree,
  people,
} from "../../ComparisonInsights.fixtures";
import { InsightOrientationRow } from "./InsightOrientationRow";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/InsightCard/InsightOrientationRow",
  component: InsightOrientationRow,
  args: {
    insight: pairAgree.orientations[0],
    people: people.slice(0, 2),
  },
} satisfies Meta<typeof InsightOrientationRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Pair: Story = {};

export const Group: Story = {
  args: { insight: groupDiffer.orientations[0], people },
};
