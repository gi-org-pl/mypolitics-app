import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { PercentScene } from "./PercentScene";

const meta = {
  title: "HowItWorks/PercentScene",
  component: PercentScene,
  args: { result: createHolidayExample().result, isOwn: false },
  parameters: {
    layout: "padded",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof PercentScene>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const OwnAnswers: Story = {
  args: {
    result: createHolidayExample({
      trail: "strongly-disagree",
      plan: "strongly-disagree",
      water: "strongly-agree",
    }).result,
    isOwn: true,
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
