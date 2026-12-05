import type { Meta, StoryObj } from "@storybook/react-vite";

import { people } from "../AnswerScale.fixtures";
import { ScaleChip } from "./ScaleChip";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/ComparisonQuestions/AnswerScale/ScaleChip",
  component: ScaleChip,
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
  ],
  args: { text: "Obniżyć podatki", people: people.slice(0, 2) },
} satisfies Meta<typeof ScaleChip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TwoPeople: Story = {};

export const OnePerson: Story = {
  args: { people: people.slice(1, 2) },
};
