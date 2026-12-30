import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";

import { OrientationScene } from "./OrientationScene";

const meta = {
  title: "HowItWorks/OrientationScene",
  component: OrientationScene,
  args: { orientations: createHolidayExample().quiz.orientations },
  parameters: {
    layout: "padded",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof OrientationScene>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
