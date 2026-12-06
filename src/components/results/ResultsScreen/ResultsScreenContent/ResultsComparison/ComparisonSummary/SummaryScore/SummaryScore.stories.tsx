import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComparisonMode } from "@/types/comparison";

import { SummaryScore } from "./SummaryScore";

const meta = {
  title: "Results/ResultsComparison/ComparisonSummary/SummaryScore",
  component: SummaryScore,
  args: {
    mode: ComparisonMode.Friend,
    score: 68,
    counts: { answered: 102, total: 102 },
  },
} satisfies Meta<typeof SummaryScore>;

export default meta;

type Story = StoryObj<typeof meta>;

export const People: Story = {};

export const Orientation: Story = {
  args: {
    mode: ComparisonMode.Orientation,
    score: 60,
    counts: { answered: 42, total: 102 },
  },
};

export const NoScore: Story = {
  args: { score: undefined },
};
