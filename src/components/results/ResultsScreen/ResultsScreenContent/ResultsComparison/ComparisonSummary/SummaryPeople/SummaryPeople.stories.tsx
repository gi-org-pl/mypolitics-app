import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { PersonKind } from "@/types/comparison";

import { liberal, oneFriend, toFriends } from "../ComparisonSummary.fixtures";
import { SummaryPeople } from "./SummaryPeople";

const taker = { id: "taker", kind: PersonKind.Taker, name: "Ty" };

const meta = {
  title: "Results/ResultsComparison/ComparisonSummary/SummaryPeople",
  component: SummaryPeople,
  args: {
    people: [taker, ...oneFriend],
    size: "regular",
    onAdd: fn(),
  },
} satisfies Meta<typeof SummaryPeople>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Pair: Story = {};

export const GroupOfFour: Story = {
  args: { people: [taker, ...toFriends(3)], size: "small" },
};

export const GroupOfSix: Story = {
  args: { people: [taker, ...toFriends(5)], size: "small", onAdd: undefined },
};

export const Orientation: Story = {
  args: { people: [taker, ...liberal], onAdd: undefined },
};
