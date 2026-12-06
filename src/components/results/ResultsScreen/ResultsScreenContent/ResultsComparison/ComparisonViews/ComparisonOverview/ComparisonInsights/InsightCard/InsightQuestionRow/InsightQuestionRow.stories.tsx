import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  choiceDiffer,
  groupDiffer,
  pairAgree,
  people,
} from "../../ComparisonInsights.fixtures";
import { InsightQuestionRow } from "./InsightQuestionRow";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/ComparisonOverview/InsightCard/InsightQuestionRow",
  component: InsightQuestionRow,
  args: {
    insight: pairAgree.questions[0],
    people: people.slice(0, 2),
  },
} satisfies Meta<typeof InsightQuestionRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SameAnswer: Story = {};

export const SplitGroup: Story = {
  args: { insight: groupDiffer.questions[0], people },
};

export const NoScale: Story = {
  args: { insight: choiceDiffer, people },
};
