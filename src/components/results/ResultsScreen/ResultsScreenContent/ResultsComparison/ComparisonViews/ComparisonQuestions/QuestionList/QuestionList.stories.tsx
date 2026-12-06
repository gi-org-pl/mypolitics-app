import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  friendPeople,
  friendQuestions,
  groupPeople,
  groupQuestions,
  orientationPeople,
  orientationQuestions,
} from "../ComparisonQuestions.fixtures";
import { QuestionList } from "./QuestionList";

const narrow = { viewport: { value: "iphone5" } };

const meta = {
  title: "Results/ResultsComparison/QuestionList",
  component: QuestionList,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    questions: friendQuestions,
    people: friendPeople,
  },
} satisfies Meta<typeof QuestionList>;

export default meta;

type Story = StoryObj<typeof meta>;

// A friend: every question with both answers, on the scale or as chips.
export const Friend: Story = {};

export const FriendNarrow: Story = {
  globals: narrow,
};

// A group of three, measured against the first friend.
export const Group: Story = {
  args: { questions: groupQuestions, people: groupPeople },
};

export const GroupNarrow: Story = {
  args: Group.args,
  globals: narrow,
};

// An orientation, with several answers to some questions.
export const Orientation: Story = {
  args: { questions: orientationQuestions, people: orientationPeople },
};

export const Empty: Story = {
  args: { questions: [] },
};
