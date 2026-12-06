import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { PairMatrix } from "./PairMatrix";
import { toPeople, toRows } from "./PairMatrix.fixtures";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/ComparisonOverview/PairMatrix",
  component: PairMatrix,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    people: toPeople(4),
    rows: toRows(4),
    onPairOpen: fn(),
  },
} satisfies Meta<typeof PairMatrix>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ThreePeople: Story = {
  args: { people: toPeople(3), rows: toRows(3) },
};

export const FourPeople: Story = {};

export const SixPeople: Story = {
  args: { people: toPeople(6), rows: toRows(6) },
};

// Six people at the narrowest phone.
export const SixPeopleNarrow: Story = {
  args: { people: toPeople(6), rows: toRows(6) },
  globals: { viewport: { value: "iphone5" } },
};

export const NotControls: Story = {
  args: { onPairOpen: undefined },
};
