import type { Meta, StoryObj } from "@storybook/react-vite";

import { RESULT_CONTRIBUTIONS } from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { TopAnswerCard } from "./TopAnswerCard";

const [LEFT, RIGHT, LONG_ANSWER] = RESULT_CONTRIBUTIONS.horizontal.answers;
const [UP, LONG_THESIS] = RESULT_CONTRIBUTIONS.vertical.answers;

const meta = {
  title: "Results/ContributionsScene/TopAnswers/TopAnswersGroup/TopAnswerCard",
  component: TopAnswerCard,
  args: {
    answer: LEFT,
    axis: "horizontal",
    arrow: RESULT_CONTRIBUTIONS.arrows[2],
  },
} satisfies Meta<typeof TopAnswerCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Left: Story = {};

export const Right: Story = { args: { answer: RIGHT } };

export const LongAnswer: Story = { args: { answer: LONG_ANSWER } };

export const WithoutCategory: Story = { args: { arrow: undefined } };

export const Up: Story = { args: { answer: UP, axis: "vertical" } };

export const LongThesis: Story = {
  args: { answer: LONG_THESIS, axis: "vertical" },
};
