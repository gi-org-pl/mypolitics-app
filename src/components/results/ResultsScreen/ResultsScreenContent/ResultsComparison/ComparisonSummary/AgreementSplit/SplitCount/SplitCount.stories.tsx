import type { Meta, StoryObj } from "@storybook/react-vite";

import { Agreement } from "@/types/comparison";

import { SplitCount } from "./SplitCount";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonSummary/AgreementSplit/SplitCount",
  component: SplitCount,
  args: { part: Agreement.Agree, count: 24, colorClassName: "bg-emerald-600" },
} satisfies Meta<typeof SplitCount>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Same: Story = {};

export const SameOne: Story = {
  args: { count: 1 },
};

export const Different: Story = {
  args: { part: Agreement.Disagree, count: 3, colorClassName: "bg-gi-red" },
};

export const NoAnswer: Story = {
  args: { part: Agreement.Neither, count: 6, colorClassName: "bg-gi-dark-ash" },
};
