import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import {
  liberal,
  linkedFriends,
  linkedTaker,
  oneFriend,
  toFriends,
} from "../ComparisonSummary.fixtures";
import { SummaryNames } from "./SummaryNames";

const meta = {
  title: "Results/ResultsComparison/ComparisonSummary/SummaryNames",
  component: SummaryNames,
  args: {
    others: oneFriend,
    onRename: fn(),
  },
} satisfies Meta<typeof SummaryNames>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OneFriend: Story = {};

export const OneFriendNotRenamed: Story = {
  args: { onRename: undefined },
};

export const Group: Story = {
  args: { others: toFriends(3) },
};

export const GroupOfSix: Story = {
  args: { others: toFriends(5) },
};

export const OpenedFromLink: Story = {
  args: { taker: linkedTaker, others: linkedFriends.slice(0, 1) },
};

export const OpenedFromLinkGroup: Story = {
  args: { taker: linkedTaker, others: linkedFriends },
};

export const Orientation: Story = {
  args: { others: liberal },
};

export const LongName: Story = {
  args: {
    others: [
      {
        ...oneFriend[0],
        name: "Znajomy o wyjątkowo długiej nazwie, która nie mieści się w jednym wierszu",
      },
    ],
  },
};
