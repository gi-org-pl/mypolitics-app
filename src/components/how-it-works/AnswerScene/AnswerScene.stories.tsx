import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { AnswerScene } from "./AnswerScene";

const meta = {
  title: "HowItWorks/AnswerScene",
  component: AnswerScene,
  args: {
    ...createHolidayExample({}),
    onAnswer: fn(),
    onRestart: fn(),
  },
  parameters: {
    layout: "padded",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof AnswerScene>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Answered: Story = {
  args: createHolidayExample(),
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
