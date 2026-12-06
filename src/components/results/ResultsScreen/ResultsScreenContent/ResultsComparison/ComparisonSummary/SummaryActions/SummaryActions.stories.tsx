import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { SummaryActions } from "./SummaryActions";

const meta = {
  title: "Results/ResultsComparison/ComparisonSummary/SummaryActions",
  component: SummaryActions,
  args: {
    onSaveLink: fn(),
    onEnd: fn(),
  },
} satisfies Meta<typeof SummaryActions>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Actions: Story = {};

export const LinkCopied: Story = {
  args: { isLinkCopied: true },
};

export const NoLink: Story = {
  args: { onSaveLink: undefined },
};
