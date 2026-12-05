import type { Meta, StoryObj } from "@storybook/react-vite";

import { SurveyAnswerShortcut } from "./SurveyAnswerShortcut";

const meta = {
  title: "Survey/SurveyAnswerShortcut",
  component: SurveyAnswerShortcut,
  args: { label: 1 },
} satisfies Meta<typeof SurveyAnswerShortcut>;

export default meta;

type Story = StoryObj<typeof meta>;

export const One: Story = {};

export const Nine: Story = { args: { label: 9 } };

export const Word: Story = { args: { label: "Spacja" } };
