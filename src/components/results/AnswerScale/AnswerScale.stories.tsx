import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AnswerScale } from "./AnswerScale";
import {
  agree,
  choiceQuestion,
  council,
  disagree,
  people,
  scaleQuestion,
  stronglyAgree,
  stronglyDisagree,
  taxes,
} from "./AnswerScale.fixtures";

const meta = {
  title: "Results/AnswerScale",
  component: AnswerScale,
  args: {
    question: scaleQuestion,
    answers: [[agree], [stronglyDisagree]],
    people: people.slice(0, 2),
  },
} satisfies Meta<typeof AnswerScale>;

export default meta;

type Story = StoryObj<typeof meta>;

export const FriendOnTheScale: Story = {};

export const SameAnswer: Story = {
  args: { answers: [[agree], [agree]] },
};

// An orientation with two answers: a band over them.
export const OrientationWithTwoAnswers: Story = {
  args: {
    answers: [[stronglyDisagree], [stronglyAgree, agree]],
    people: [
      people[0],
      {
        id: "liberal",
        kind: "orientation",
        name: "Liberał",
        color: "#e2b93b",
      },
    ],
  },
};

export const GroupOfSix: Story = {
  args: {
    answers: [
      [agree],
      [agree],
      [stronglyAgree],
      [disagree],
      [disagree],
      [stronglyDisagree],
    ],
    people,
  },
};

export const OneOfMany: Story = {
  args: {
    question: choiceQuestion,
    answers: [[council], [taxes]],
  },
};

// The stops as answers to press.
export const ToAnswerOn: Story = {
  args: { answers: [[]], people: people.slice(0, 1), onAnswer: fn() },
};
