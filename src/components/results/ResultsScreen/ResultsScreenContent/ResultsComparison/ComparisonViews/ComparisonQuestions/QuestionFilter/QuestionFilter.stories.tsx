import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { DifferenceFilter } from "@/types/comparison";

import { QuestionFilter } from "./QuestionFilter";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/ComparisonQuestions/QuestionFilter",
  component: QuestionFilter,
  args: {
    filter: DifferenceFilter.Difference,
    counts: {
      [DifferenceFilter.Difference]: 58,
      [DifferenceFilter.Agreement]: 44,
      [DifferenceFilter.All]: 102,
    },
    onChange: fn(),
  },
} satisfies Meta<typeof QuestionFilter>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Differences: Story = {};

export const All: Story = {
  args: { filter: DifferenceFilter.All },
};
