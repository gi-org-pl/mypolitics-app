import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  findCompared,
  friendPeople,
  friendQuestions,
  groupPeople,
  groupQuestions,
  orientationPeople,
  orientationQuestions,
} from "../../ComparisonQuestions.fixtures";
import { QuestionRow } from "./QuestionRow";

const narrow = { viewport: { value: "iphone5" } };

const prices = findCompared(orientationQuestions, "prices");

const meta = {
  title: "Results/ResultsComparison/QuestionRow",
  component: QuestionRow,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    compared: findCompared(friendQuestions, "democracy"),
    people: friendPeople,
  },
} satisfies Meta<typeof QuestionRow>;

export default meta;

type Story = StoryObj<typeof meta>;

// An agree-or-disagree question: everyone on the four stops of the scale.
export const ScaleAgree: Story = {};

export const ScaleDisagree: Story = {
  args: { compared: findCompared(friendQuestions, "vaccines") },
};

export const ScaleDisagreeNarrow: Story = {
  args: ScaleDisagree.args,
  globals: narrow,
};

// A one-of-many question: a chip per answer with who chose it.
export const ChipsDisagree: Story = {
  args: { compared: findCompared(friendQuestions, "future") },
};

export const ChipsDisagreeNarrow: Story = {
  args: ChipsDisagree.args,
  globals: narrow,
};

export const ChipsAgree: Story = {
  args: { compared: findCompared(friendQuestions, "housing") },
};

// A question the friend did not answer: no tint, no mark.
export const Neither: Story = {
  args: { compared: findCompared(friendQuestions, "rents") },
};

// A group of three on the scale and on chips.
export const GroupScale: Story = {
  args: {
    compared: findCompared(groupQuestions, "democracy"),
    people: groupPeople,
  },
};

export const GroupScaleNarrow: Story = {
  args: GroupScale.args,
  globals: narrow,
};

export const GroupChips: Story = {
  args: {
    compared: findCompared(groupQuestions, "future"),
    people: groupPeople,
  },
};

export const GroupChipsNarrow: Story = {
  args: GroupChips.args,
  globals: narrow,
};

// An orientation with several answers: a band over them on the scale.
export const OrientationSeveralAnswers: Story = {
  args: {
    compared: findCompared(orientationQuestions, "democracy"),
    people: orientationPeople,
  },
};

// Long texts everywhere: the question and the answers are written in full.
export const LongTextsNarrow: Story = {
  args: {
    compared: {
      ...prices,
      question: {
        ...prices.question,
        text: "Co najszybciej i najtrwalej obniży ceny mieszkań w największych miastach wojewódzkich i ich najbliższych okolicach?",
        possibleAnswers: prices.question.possibleAnswers.map((answer) => ({
          ...answer,
          text: `${answer.text}, niezależnie od koniunktury i od zapowiedzi kolejnych rządów`,
        })),
      },
      answers: prices.answers.map((list) =>
        list.map((answer) => ({
          ...answer,
          text: `${answer.text}, niezależnie od koniunktury i od zapowiedzi kolejnych rządów`,
        })),
      ),
    },
    people: orientationPeople,
  },
  globals: narrow,
};
