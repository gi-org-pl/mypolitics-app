import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { toFriends } from "../ComparisonSummary.fixtures";
import { SummaryFriends } from "./SummaryFriends";

const meta = {
  title: "Results/ResultsComparison/ComparisonSummary/SummaryFriends",
  component: SummaryFriends,
  args: {
    friends: toFriends(3),
    onRename: fn(),
    onRemove: fn(),
  },
} satisfies Meta<typeof SummaryFriends>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ThreeFriends: Story = {};

export const FiveFriends: Story = {
  args: { friends: toFriends(5) },
};

export const GivenNames: Story = {
  args: {
    friends: toFriends(3).map((friend, index) => ({
      ...friend,
      name: ["Ola", "Kuba", "Kolega z pracy, który zawsze się nie zgadza"][
        index
      ],
    })),
  },
};
