import type { Meta, StoryObj } from "@storybook/react-vite";

import { RESULT_CONTRIBUTIONS } from "../ContributionsDialog.fixtures";
import { TopAnswerCard } from "./TopAnswerCard";

const [LEFT, RIGHT, LONG_ANSWER] = RESULT_CONTRIBUTIONS.horizontal.answers;
const [UP, LONG_THESIS] = RESULT_CONTRIBUTIONS.vertical.answers;

const meta = {
  title: "Results/NolanChart/ContributionsDialog/TopAnswerCard",
  component: TopAnswerCard,
  decorators: [
    (Story) => (
      <div className="w-[312px]">
        <Story />
      </div>
    ),
  ],
  args: { answer: LEFT, axis: "horizontal" },
} satisfies Meta<typeof TopAnswerCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Left: Story = {};

export const Right: Story = { args: { answer: RIGHT } };

export const LongAnswer: Story = { args: { answer: LONG_ANSWER } };

export const Up: Story = { args: { answer: UP, axis: "vertical" } };

export const LongThesis: Story = {
  args: { answer: LONG_THESIS, axis: "vertical" },
};
