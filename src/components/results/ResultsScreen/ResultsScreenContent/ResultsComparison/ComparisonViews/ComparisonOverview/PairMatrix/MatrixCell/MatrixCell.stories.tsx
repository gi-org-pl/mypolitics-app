import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AgreementLevel } from "@/types/comparison";

import { MatrixCell } from "./MatrixCell";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/ComparisonOverview/PairMatrix/MatrixCell",
  component: MatrixCell,
  decorators: [
    (Story) => (
      <table>
        <tbody>
          <tr>
            <Story />
          </tr>
        </tbody>
      </table>
    ),
  ],
  args: {
    cell: {
      first: 0,
      second: 1,
      score: 68,
      level: AgreementLevel.StrongAgreement,
    },
    firstName: "Ty",
    secondName: "Znajomy A",
    onOpen: fn(),
  },
} satisfies Meta<typeof MatrixCell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const StrongAgreement: Story = {};

export const Even: Story = {
  args: {
    cell: { first: 0, second: 1, score: 49, level: AgreementLevel.Even },
  },
};

export const StrongDifference: Story = {
  args: {
    cell: {
      first: 0,
      second: 1,
      score: 33,
      level: AgreementLevel.StrongDifference,
    },
  },
};

export const NoScore: Story = {
  args: { cell: { first: 0, second: 1 } },
};

export const NotAControl: Story = {
  args: { onOpen: undefined },
};
