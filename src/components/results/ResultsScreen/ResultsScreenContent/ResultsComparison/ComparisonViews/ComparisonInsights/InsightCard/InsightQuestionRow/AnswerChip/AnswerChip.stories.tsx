import type { Meta, StoryObj } from "@storybook/react-vite";

import { people } from "../../../ComparisonInsights.fixtures";
import { AnswerChip } from "./AnswerChip";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/InsightCard/InsightQuestionRow/AnswerChip",
  component: AnswerChip,
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
  ],
  args: {
    text: "Zdecydowanie za",
    people: people.slice(0, 2),
  },
} satisfies Meta<typeof AnswerChip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TwoPeople: Story = {};

export const OnePerson: Story = {
  args: { people: people.slice(1, 2), text: "Zdecydowanie przeciw" },
};

export const LongAnswer: Story = {
  args: {
    text: "Raczej tak, ale tylko pod warunkiem, że zmiana obejmie wszystkich",
  },
};
