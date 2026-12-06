import type { Meta, StoryObj } from "@storybook/react-vite";

import { Agreement } from "@/types/comparison";

import { AgreementSplit } from "./AgreementSplit";

const meta = {
  title: "Results/ResultsComparison/ComparisonSummary/AgreementSplit",
  component: AgreementSplit,
  args: {
    agreements: {
      [Agreement.Agree]: 24,
      [Agreement.Disagree]: 12,
      [Agreement.Neither]: 6,
    },
  },
} satisfies Meta<typeof AgreementSplit>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Split: Story = {};

// Both ends of the bar: everything the same, everything different.
export const AllTheSame: Story = {
  args: {
    agreements: {
      [Agreement.Agree]: 42,
      [Agreement.Disagree]: 0,
      [Agreement.Neither]: 0,
    },
  },
};

export const AllDifferent: Story = {
  args: {
    agreements: {
      [Agreement.Agree]: 0,
      [Agreement.Disagree]: 42,
      [Agreement.Neither]: 0,
    },
  },
};

export const OneOfEach: Story = {
  args: {
    agreements: {
      [Agreement.Agree]: 1,
      [Agreement.Disagree]: 1,
      [Agreement.Neither]: 1,
    },
  },
};
