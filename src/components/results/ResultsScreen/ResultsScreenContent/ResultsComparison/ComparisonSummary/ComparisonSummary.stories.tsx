import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { ComparisonMode } from "@/types/comparison";

import { ComparisonSummary } from "./ComparisonSummary";
import {
  coveredCounts,
  liberal,
  linkedFriends,
  linkedTaker,
  oneFriend,
  pairCounts,
  partialCounts,
  toFriends,
} from "./ComparisonSummary.fixtures";

const narrow = { viewport: { value: "iphone5" } };

const meta = {
  title: "Results/ResultsComparison/ComparisonSummary",
  component: ComparisonSummary,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    mode: ComparisonMode.Friend,
    others: oneFriend,
    score: 67,
    counts: pairCounts,
    onAdd: fn(),
    onRename: fn(),
    onRemove: fn(),
    onSaveLink: fn(),
    onEnd: fn(),
  },
} satisfies Meta<typeof ComparisonSummary>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OneFriend: Story = {};

export const OneFriendNarrow: Story = {
  globals: narrow,
};

export const GroupOfFour: Story = {
  args: { others: toFriends(3), score: 52 },
};

// Six people: no place for one more.
export const GroupOfSix: Story = {
  args: { others: toFriends(5), score: 49, onAdd: undefined },
};

export const GroupOfSixNarrow: Story = {
  args: { others: toFriends(5), score: 49, onAdd: undefined },
  globals: narrow,
};

// An orientation with answers to at least 80% of the quiz.
export const OrientationCovered: Story = {
  args: {
    mode: ComparisonMode.Orientation,
    others: liberal,
    score: 51,
    counts: coveredCounts,
    onAdd: undefined,
    onRename: undefined,
    onRemove: undefined,
    onSaveLink: undefined,
  },
};

// An orientation with answers to less than 80% of the quiz.
export const OrientationPartial: Story = {
  args: {
    mode: ComparisonMode.Orientation,
    others: liberal,
    score: 60,
    counts: partialCounts,
    onAdd: undefined,
    onRename: undefined,
    onRemove: undefined,
    onSaveLink: undefined,
  },
  globals: narrow,
};

export const LinkCopied: Story = {
  args: { isLinkCopied: true },
};

export const OpenedFromLink: Story = {
  args: { taker: linkedTaker, others: linkedFriends },
};

export const OpenedFromLinkPair: Story = {
  args: { taker: linkedTaker, others: linkedFriends.slice(0, 1) },
};

export const NoScore: Story = {
  args: { score: undefined },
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
  globals: narrow,
};
