import type { Meta, StoryObj } from "@storybook/react-vite";

import { SurveyAnswerShortcut } from "./SurveyAnswerShortcut";

const meta = {
  title: "Survey/SurveyAnswerShortcut",
  component: SurveyAnswerShortcut,
  args: { digit: 1 },
} satisfies Meta<typeof SurveyAnswerShortcut>;

export default meta;

type Story = StoryObj<typeof meta>;

export const One: Story = {};

export const Nine: Story = { args: { digit: 9 } };
