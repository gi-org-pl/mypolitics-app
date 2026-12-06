import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { groupComparison, moduleTaker } from "../ResultsComparison.fixtures";
import type { ComparingState, OpenedPair } from "../ResultsComparison.types";
import { openPair } from "../utils/pair/openPair";
import { ComparisonPair } from "./ComparisonPair";

const pairOf = (first: number, second: number): OpenedPair =>
  (openPair(groupComparison, first, second, moduleTaker) as ComparingState)
    .pair as OpenedPair;

const meta = {
  title: "Results/ResultsComparison/ComparisonPair",
  component: ComparisonPair,
  args: {
    pair: pairOf(1, 2),
    onBack: fn(),
    onViewChange: fn(),
    onShowQuestions: fn(),
    onQuestionFilterChange: fn(),
  },
} satisfies Meta<typeof ComparisonPair>;

export default meta;

type Story = StoryObj<typeof meta>;

// Two friends of a group: nobody is "you".
export const TwoFriends: Story = {};

export const TakerAndFriend: Story = {
  args: { pair: pairOf(0, 2) },
};
