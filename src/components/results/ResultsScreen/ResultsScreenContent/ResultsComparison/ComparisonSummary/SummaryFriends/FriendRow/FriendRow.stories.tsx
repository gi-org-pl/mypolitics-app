import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { toFriends } from "../../ComparisonSummary.fixtures";
import { FriendRow } from "./FriendRow";

const [friend] = toFriends(1);

const meta = {
  title: "Results/ResultsComparison/ComparisonSummary/SummaryFriends/FriendRow",
  component: FriendRow,
  args: {
    friend,
    onRename: fn(),
    onRemove: fn(),
  },
} satisfies Meta<typeof FriendRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultName: Story = {};

export const GivenName: Story = {
  args: { friend: { ...friend, name: "Ola" } },
};
