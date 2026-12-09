import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { toPeople, toRows } from "../PairMatrix.fixtures";
import { MatrixRow } from "./MatrixRow";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/ComparisonOverview/PairMatrix/MatrixRow",
  component: MatrixRow,
  decorators: [
    (Story) => (
      <table>
        <tbody>
          <Story />
        </tbody>
      </table>
    ),
  ],
  args: {
    people: toPeople(4),
    cells: toRows(4)[2],
    columnCount: 3,
    onPairOpen: fn(),
  },
} satisfies Meta<typeof MatrixRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const LastRow: Story = {};

export const FirstRow: Story = {
  args: { cells: toRows(4)[0] },
};
